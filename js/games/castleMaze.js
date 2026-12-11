import { launchConfetti, showToast } from '../celebration.js';

// Castle Path Maze: Finger-trace a magical path from Unicorn to Princess Castle!
export function mountCastleMaze(container, { sound, onScoreChange }) {
  let gridSize = 5; // 5x5 Easy, 7x7 Big Kid
  let cells = [];
  let player = { r: 0, c: 0 };
  let trail = [];
  let solvedCount = 0;
  let won = false;
  let dragging = false;

  container.innerHTML = `
    <div class="maze-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-size="5">🌟 Easy (5×5)</button>
        <button type="button" class="mini-pill" data-size="7">🏰 Big Kid (7×7)</button>
      </div>
      <div class="maze-board-wrap">
        <canvas class="maze-canvas" width="600" height="600" aria-label="Castle Path Maze"></canvas>
      </div>
    </div>
  `;

  const canvas = container.querySelector('.maze-canvas');
  const ctx = canvas.getContext('2d');

  // Randomized DFS recursive backtracker guarantees a single clean solvable path
  function generateMaze(n) {
    const grid = Array.from({ length: n }, () =>
      Array.from({ length: n }, () => ({ top: true, right: true, bottom: true, left: true, visited: false }))
    );

    const dirs = [
      { dr: -1, dc: 0, wall: 'top', opp: 'bottom' },
      { dr: 0, dc: 1, wall: 'right', opp: 'left' },
      { dr: 1, dc: 0, wall: 'bottom', opp: 'top' },
      { dr: 0, dc: -1, wall: 'left', opp: 'right' }
    ];

    function carve(r, c) {
      grid[r][c].visited = true;
      const order = [...dirs].sort(() => Math.random() - 0.5);
      for (const d of order) {
        const nr = r + d.dr;
        const nc = c + d.dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && !grid[nr][nc].visited) {
          grid[r][c][d.wall] = false;
          grid[nr][nc][d.opp] = false;
          carve(nr, nc);
        }
      }
    }

    carve(0, 0);
    return grid;
  }

  function newMaze() {
    cells = generateMaze(gridSize);
    player = { r: 0, c: 0 };
    trail = [{ r: 0, c: 0 }];
    won = false;
    drawMaze();
  }

  function canMove(r0, c0, r1, c1) {
    if (r1 < 0 || r1 >= gridSize || c1 < 0 || c1 >= gridSize) return false;
    const dr = r1 - r0;
    const dc = c1 - c0;
    if (Math.abs(dr) + Math.abs(dc) !== 1) return false;
    const cell = cells[r0][c0];
    if (dr === -1) return !cell.top;
    if (dr === 1) return !cell.bottom;
    if (dc === -1) return !cell.left;
    if (dc === 1) return !cell.right;
    return false;
  }

  function tryStepTo(r, c) {
    if (won) return;
    if (!canMove(player.r, player.c, r, c)) return;

    player = { r, c };
    // Backtrack trail cleanly if kid steps back one cell
    if (trail.length >= 2) {
      const prev = trail[trail.length - 2];
      if (prev.r === r && prev.c === c) {
        trail.pop();
      } else {
        trail.push({ r, c });
      }
    } else {
      trail.push({ r, c });
    }

    sound.playPick(trail.length);
    drawMaze();

    if (r === gridSize - 1 && c === gridSize - 1) {
      won = true;
      solvedCount += 1;
      onScoreChange(`🏰 ${solvedCount}`);
      sound.playFanfare();
      launchConfetti();
      showToast('🦄 Yay! Made it to the Castle! 🎉');
      setTimeout(newMaze, 1700);
    }
  }

  function drawMaze() {
    const pad = 24;
    const size = canvas.width - pad * 2;
    const cellPx = size / gridSize;

    // Soft fairytale meadow floor
    ctx.fillStyle = '#fff9fe';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle tile checkerboard
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        if ((r + c) % 2 === 0) {
          ctx.fillStyle = '#f8f0ff';
          ctx.fillRect(pad + c * cellPx, pad + r * cellPx, cellPx, cellPx);
        }
      }
    }

    // Sparkling rainbow trail behind the unicorn
    if (trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#ff7cc3';
      ctx.lineWidth = Math.max(10, cellPx * 0.24);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      trail.forEach((pt, i) => {
        const x = pad + (pt.c + 0.5) * cellPx;
        const y = pad + (pt.r + 0.5) * cellPx;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Rounded purple fairytale hedge walls
    ctx.strokeStyle = '#6f42c1';
    ctx.lineWidth = Math.max(7, cellPx * 0.13);
    ctx.lineCap = 'round';

    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const x0 = pad + c * cellPx;
        const y0 = pad + r * cellPx;
        const x1 = x0 + cellPx;
        const y1 = y0 + cellPx;
        const cell = cells[r][c];

        ctx.beginPath();
        if (cell.top) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); }
        if (cell.right) { ctx.moveTo(x1, y0); ctx.lineTo(x1, y1); }
        if (cell.bottom) { ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); }
        if (cell.left) { ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); }
        ctx.stroke();
      }
    }

    // Goal Castle at bottom-right
    ctx.font = `${Math.floor(cellPx * 0.68)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🏰', pad + (gridSize - 0.5) * cellPx, pad + (gridSize - 0.5) * cellPx + 2);

    // Unicorn Player
    ctx.fillText('🦄', pad + (player.c + 0.5) * cellPx, pad + (player.r + 0.5) * cellPx + 2);
  }

  function clientToCell(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const pad = 24;
    const x = ((clientX - rect.left) / rect.width) * canvas.width - pad;
    const y = ((clientY - rect.top) / rect.height) * canvas.height - pad;
    const cellPx = (canvas.width - pad * 2) / gridSize;
    return {
      r: Math.floor(y / cellPx),
      c: Math.floor(x / cellPx)
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    const { r, c } = clientToCell(e.clientX, e.clientY);
    tryStepTo(r, c);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    e.preventDefault();
    const { r, c } = clientToCell(e.clientX, e.clientY);
    tryStepTo(r, c);
  });

  function stopDrag() { dragging = false; }
  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);

  function onKeyDown(e) {
    if (e.key === 'ArrowUp') { e.preventDefault(); tryStepTo(player.r - 1, player.c); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); tryStepTo(player.r + 1, player.c); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); tryStepTo(player.r, player.c - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); tryStepTo(player.r, player.c + 1); }
  }
  window.addEventListener('keydown', onKeyDown);

  container.querySelectorAll('.mini-pill[data-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gridSize = Number(btn.dataset.size);
      container.querySelectorAll('.mini-pill[data-size]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
      newMaze();
    });
  });

  onScoreChange('🏰 0');
  newMaze();

  return {
    restart() {
      sound.playSparkle();
      newMaze();
    },
    destroy() {
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
