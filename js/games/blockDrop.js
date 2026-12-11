import { launchConfetti, showToast } from '../celebration.js';
import { bindHoldButton, bindRepeatButton } from './touchInput.js';

// Kid-Friendly Rainbow Block Drop (Gentle Tetris for ages 3-6)
const COLS = 8;
const ROWS = 14;
const CELL = 40;

const PIECES = [
  { name: 'Star', color: '#ffd43b', shape: [[1]], magic: true },                 // Friendly 1x1 helper block!
  { name: 'Duo', color: '#ff5ca8', shape: [[1, 1]] },                            // Easy 2-block bar
  { name: 'Square', color: '#54c6ff', shape: [[1, 1], [1, 1]] },                 // Classic O
  { name: 'Line', color: '#1dd1a1', shape: [[1, 1, 1, 1]] },                     // Classic I
  { name: 'Tee', color: '#a855f7', shape: [[0, 1, 0], [1, 1, 1]] },              // Classic T
  { name: 'Corner', color: '#ff7f50', shape: [[1, 0], [1, 1]] },                 // Mini L
  { name: 'L', color: '#2ed573', shape: [[1, 0], [1, 0], [1, 1]] },              // Classic L
  { name: 'J', color: '#ff6bb5', shape: [[0, 1], [0, 1], [1, 1]] }               // Classic J
];

export function mountBlockDrop(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="blockdrop-layout">
      <div class="blockdrop-board-wrap">
        <canvas class="blockdrop-canvas" width="${COLS * CELL}" height="${ROWS * CELL}" aria-label="Rainbow Block Drop board"></canvas>
        <div class="game-overlay-card" hidden>
          <div class="overlay-emoji">🌈⭐</div>
          <h3>Awesome Building!</h3>
          <p class="overlay-stats"></p>
          <button type="button" class="pill-btn primary-btn replay-btn">Play Again!</button>
        </div>
      </div>

      <div class="blockdrop-side">
        <div class="blockdrop-info-row">
          <div class="next-box">
            <span class="mini-label">Next</span>
            <canvas class="next-canvas" width="108" height="72"></canvas>
          </div>
          <div class="speed-toggle">
            <button type="button" class="mini-pill active" data-speed="slow">🐢 Easy</button>
            <button type="button" class="mini-pill" data-speed="fast">🐇 Fast</button>
          </div>
        </div>

        <div class="blockdrop-controls">
          <button type="button" class="dpad-btn" data-act="left" aria-label="Move left">⬅️</button>
          <button type="button" class="dpad-btn rotate-btn" data-act="rotate" aria-label="Spin block">🔄</button>
          <button type="button" class="dpad-btn" data-act="right" aria-label="Move right">➡️</button>
          <button type="button" class="dpad-btn drop-btn" data-act="drop" aria-label="Drop down">⬇️</button>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('.blockdrop-canvas');
  const ctx = canvas.getContext('2d');
  const nextCanvas = container.querySelector('.next-canvas');
  const nextCtx = nextCanvas.getContext('2d');
  const overlay = container.querySelector('.game-overlay-card');
  const overlayStats = container.querySelector('.overlay-stats');
  const replayBtn = container.querySelector('.replay-btn');

  let board = [];
  let current = null;
  let nextPiece = null;
  let rowsCleared = 0;
  let score = 0;
  let dropIntervalMs = 880;
  let lastDropTime = 0;
  let rafId = 0;
  let finished = false;
  let flashRows = [];
  let flashUntil = 0;

  function randomPiece() {
    const tpl = PIECES[Math.floor(Math.random() * PIECES.length)];
    return {
      color: tpl.color,
      magic: Boolean(tpl.magic),
      shape: tpl.shape.map((row) => [...row]),
      x: 0,
      y: 0
    };
  }

  function resetBoard() {
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    rowsCleared = 0;
    score = 0;
    finished = false;
    flashRows = [];
    overlay.hidden = true;
    nextPiece = randomPiece();
    spawnPiece();
    onScoreChange(`⭐ ${score}`);
    lastDropTime = performance.now();
  }

  function spawnPiece() {
    current = nextPiece || randomPiece();
    nextPiece = randomPiece();
    current.x = Math.floor((COLS - current.shape[0].length) / 2);
    current.y = 0;
    drawNextPreview();

    if (collides(current.shape, current.x, current.y)) {
      finished = true;
      overlayStats.textContent = `You cleared ${rowsCleared} ${rowsCleared === 1 ? 'row' : 'rows'} & earned ${score} stars!`;
      overlay.hidden = false;
      sound.playFanfare();
      launchConfetti();
    }
  }

  function collides(shape, ox, oy) {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) continue;
        const nx = ox + c;
        const ny = oy + r;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
        if (ny >= 0 && board[ny][nx]) return true;
      }
    }
    return false;
  }

  function rotateShape(shape) {
    const rows = shape.length;
    const cols = shape[0].length;
    const rotated = Array.from({ length: cols }, () => Array(rows).fill(0));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        rotated[c][rows - 1 - r] = shape[r][c];
      }
    }
    return rotated;
  }

  function move(dx) {
    if (finished || !current) return;
    if (!collides(current.shape, current.x + dx, current.y)) {
      current.x += dx;
      sound.playPick(dx > 0 ? 3 : 1);
    }
  }

  function rotate() {
    if (finished || !current) return;
    const rotated = rotateShape(current.shape);
    // Gentle wall kicks so kids never feel stuck near the edge
    for (const kick of [0, -1, 1, -2, 2]) {
      if (!collides(rotated, current.x + kick, current.y)) {
        current.shape = rotated;
        current.x += kick;
        sound.playPick(4);
        return;
      }
    }
  }

  function stepDown(manual = false) {
    if (finished || !current) return;
    if (!collides(current.shape, current.x, current.y + 1)) {
      current.y += 1;
      if (manual) sound.playPick(0);
    } else {
      lockPiece();
    }
  }

  function hardDrop() {
    if (finished || !current) return;
    while (!collides(current.shape, current.x, current.y + 1)) {
      current.y += 1;
    }
    lockPiece();
  }

  function lockPiece() {
    for (let r = 0; r < current.shape.length; r++) {
      for (let c = 0; c < current.shape[r].length; c++) {
        if (!current.shape[r][c]) continue;
        const y = current.y + r;
        const x = current.x + c;
        if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
          board[y][x] = { color: current.color, magic: current.magic };
        }
      }
    }

    score += 1;
    sound.playFill(score);

    // Check full rows
    const full = [];
    for (let r = 0; r < ROWS; r++) {
      if (board[r].every((cell) => cell !== null)) {
        full.push(r);
      }
    }

    if (full.length > 0) {
      flashRows = full;
      flashUntil = performance.now() + 260;
      rowsCleared += full.length;
      score += full.length * 10;
      sound.playFanfare();
      if (full.length >= 2 || rowsCleared % 3 === 0) launchConfetti();
      showToast(`✨ Sparkle Row Clear! +${full.length * 10} ⭐`);

      // Remove cleared rows after quick sparkle flash
      setTimeout(() => {
        for (const r of full) {
          board.splice(r, 1);
          board.unshift(Array(COLS).fill(null));
        }
        flashRows = [];
      }, 220);
    }

    onScoreChange(`⭐ ${score}`);
    spawnPiece();
  }

  function drawRoundedBlock(g, px, py, size, color, magic = false, alpha = 1) {
    const pad = 2;
    const x = px + pad;
    const y = py + pad;
    const w = size - pad * 2;
    const h = size - pad * 2;
    const r = 8;

    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
    g.fill();

    // Glossy candy top shine
    g.fillStyle = 'rgba(255, 255, 255, 0.35)';
    g.fillRect(x + 5, y + 4, w - 10, 6);

    // Subtle crisp border
    g.strokeStyle = 'rgba(53, 35, 74, 0.18)';
    g.lineWidth = 2;
    g.stroke();

    if (magic) {
      g.fillStyle = '#ffffff';
      g.font = `${Math.floor(size * 0.52)}px sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('★', px + size / 2, py + size / 2 + 1);
    }
    g.restore();
  }

  function drawNextPreview() {
    nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);
    if (!nextPiece) return;
    const sz = 22;
    const w = nextPiece.shape[0].length * sz;
    const h = nextPiece.shape.length * sz;
    const ox = (nextCanvas.width - w) / 2;
    const oy = (nextCanvas.height - h) / 2;
    for (let r = 0; r < nextPiece.shape.length; r++) {
      for (let c = 0; c < nextPiece.shape[r].length; c++) {
        if (nextPiece.shape[r][c]) {
          drawRoundedBlock(nextCtx, ox + c * sz, oy + r * sz, sz, nextPiece.color, nextPiece.magic);
        }
      }
    }
  }

  function render(now) {
    // Soft grid background
    ctx.fillStyle = '#faf5ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(155, 109, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * CELL, 0);
      ctx.lineTo(c * CELL, canvas.height);
      ctx.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * CELL);
      ctx.lineTo(canvas.width, r * CELL);
      ctx.stroke();
    }

    // Placed blocks
    for (let r = 0; r < ROWS; r++) {
      const isFlashing = flashRows.includes(r) && now < flashUntil;
      for (let c = 0; c < COLS; c++) {
        const cell = board[r][c];
        if (!cell) continue;
        drawRoundedBlock(ctx, c * CELL, r * CELL, CELL, isFlashing ? '#fff59d' : cell.color, cell.magic);
      }
    }

    // Ghost landing shadow + active falling piece
    if (current && !finished) {
      let ghostY = current.y;
      while (!collides(current.shape, current.x, ghostY + 1)) {
        ghostY++;
      }

      for (let r = 0; r < current.shape.length; r++) {
        for (let c = 0; c < current.shape[r].length; c++) {
          if (!current.shape[r][c]) continue;
          drawRoundedBlock(ctx, (current.x + c) * CELL, (ghostY + r) * CELL, CELL, current.color, false, 0.22);
        }
      }

      for (let r = 0; r < current.shape.length; r++) {
        for (let c = 0; c < current.shape[r].length; c++) {
          if (!current.shape[r][c]) continue;
          drawRoundedBlock(ctx, (current.x + c) * CELL, (current.y + r) * CELL, CELL, current.color, current.magic, 1);
        }
      }
    }
  }

  function tick(now) {
    if (!finished && now - lastDropTime >= dropIntervalMs) {
      lastDropTime = now;
      stepDown(false);
    }
    render(now);
    rafId = requestAnimationFrame(tick);
  }

  // Controls wiring (supports holding Left/Right/Drop for smooth auto-repeat!)
  const unbinds = [];
  container.querySelectorAll('.dpad-btn').forEach((btn) => {
    const act = btn.dataset.act;
    if (act === 'rotate') {
      unbinds.push(bindHoldButton(btn, { onPress: () => rotate() }));
    } else if (act === 'left') {
      unbinds.push(bindRepeatButton(btn, () => move(-1), { initialDelay: 210, repeatMs: 95 }));
    } else if (act === 'right') {
      unbinds.push(bindRepeatButton(btn, () => move(1), { initialDelay: 210, repeatMs: 95 }));
    } else if (act === 'drop') {
      unbinds.push(bindRepeatButton(btn, () => stepDown(true), { initialDelay: 160, repeatMs: 75 }));
    }
  });

  container.querySelectorAll('.mini-pill[data-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dropIntervalMs = btn.dataset.speed === 'fast' ? 500 : 880;
      container.querySelectorAll('.mini-pill[data-speed]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
    });
  });

  // Gentle tap/swipe right on the board
  let touchStart = null;
  canvas.addEventListener('pointerdown', (e) => {
    touchStart = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!touchStart || finished) return;
    const dx = e.clientX - touchStart.x;
    const dy = e.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) < 16 && Math.abs(dy) < 16) {
      rotate();
    } else if (Math.abs(dx) > Math.abs(dy)) {
      move(dx > 0 ? 1 : -1);
    } else if (dy > 28) {
      stepDown(true);
    }
  });

  function onKeyDown(e) {
    if (finished) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); rotate(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); stepDown(true); }
    else if (e.key === ' ') { e.preventDefault(); hardDrop(); }
  }
  window.addEventListener('keydown', onKeyDown);

  replayBtn.addEventListener('click', () => {
    sound.playSparkle();
    resetBoard();
  });

  resetBoard();
  rafId = requestAnimationFrame(tick);

  return {
    restart() {
      sound.playSparkle();
      resetBoard();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      unbinds.forEach((fn) => fn());
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
