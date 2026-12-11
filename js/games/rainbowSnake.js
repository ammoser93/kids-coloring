import { launchConfetti, showToast } from '../celebration.js';
import { bindHoldButton } from './touchInput.js';

// Rainbow Snake (Cupcake Caterpillar with gentle wrap-around walls for ages 3-6!)
const GRID = 14;
const CELL = 36;
const TREATS = ['🧁', '⭐', '🍓', '💖', '🌸'];
const RAINBOW = ['#ff5ca8', '#ff7f50', '#ffd43b', '#2ed573', '#1dd1a1', '#54c6ff', '#9b6dff'];

export function mountRainbowSnake(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="snake-layout">
      <div class="snake-board-wrap">
        <canvas class="snake-canvas" width="${GRID * CELL}" height="${GRID * CELL}" aria-label="Rainbow Snake board"></canvas>
        <div class="game-overlay-card" hidden>
          <div class="overlay-emoji">🌈🧁</div>
          <h3>Yummy Rainbow Tail!</h3>
          <p class="overlay-stats"></p>
          <button type="button" class="pill-btn primary-btn replay-btn">Play Again!</button>
        </div>
      </div>

      <div class="snake-side">
        <div class="game-mode-pills">
          <button type="button" class="mini-pill active" data-speed="slow">🐢 Easy</button>
          <button type="button" class="mini-pill" data-speed="fast">🐇 Fast</button>
          <button type="button" class="mini-pill active" data-wrap="1">🌈 Soft Walls</button>
        </div>

        <div class="snake-dpad">
          <button type="button" class="dpad-btn up" data-dir="up" aria-label="Up">⬆️</button>
          <button type="button" class="dpad-btn left" data-dir="left" aria-label="Left">⬅️</button>
          <button type="button" class="dpad-btn right" data-dir="right" aria-label="Right">➡️</button>
          <button type="button" class="dpad-btn down" data-dir="down" aria-label="Down">⬇️</button>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('.snake-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = container.querySelector('.game-overlay-card');
  const overlayStats = container.querySelector('.overlay-stats');
  const replayBtn = container.querySelector('.replay-btn');
  const wrapBtn = container.querySelector('.mini-pill[data-wrap]');

  let snake = [];
  let dir = { x: 1, y: 0 };
  let queuedDir = { x: 1, y: 0 };
  let food = { x: 8, y: 7, emoji: '🧁' };
  let score = 0;
  let stepMs = 260;
  let wrapWalls = true;
  let lastStep = 0;
  let rafId = 0;
  let finished = false;

  function placeFood() {
    const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
    const free = [];
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (!occupied.has(`${x},${y}`)) free.push({ x, y });
      }
    }
    if (free.length === 0) return;
    const spot = free[Math.floor(Math.random() * free.length)];
    food = { x: spot.x, y: spot.y, emoji: TREATS[Math.floor(Math.random() * TREATS.length)] };
  }

  function reset() {
    snake = [
      { x: 5, y: 7 },
      { x: 4, y: 7 },
      { x: 3, y: 7 }
    ];
    dir = { x: 1, y: 0 };
    queuedDir = { x: 1, y: 0 };
    score = 0;
    finished = false;
    overlay.hidden = true;
    placeFood();
    onScoreChange('🧁 0');
    lastStep = performance.now();
  }

  function setDirection(name) {
    const map = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };
    const next = map[name];
    if (!next) return;
    // Prevent instant 180-degree reversal into neck
    if (next.x === -dir.x && next.y === -dir.y) return;
    queuedDir = next;
  }

  function finishGame() {
    finished = true;
    overlayStats.textContent = `You ate ${score} yummy ${score === 1 ? 'treat' : 'treats'}!`;
    overlay.hidden = false;
    sound.playSparkle();
    if (score >= 5) launchConfetti();
  }

  function step() {
    dir = queuedDir;
    let nx = snake[0].x + dir.x;
    let ny = snake[0].y + dir.y;

    if (wrapWalls) {
      nx = (nx + GRID) % GRID;
      ny = (ny + GRID) % GRID;
    } else if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
      finishGame();
      return;
    }

    const willEat = nx === food.x && ny === food.y;
    const checkBody = willEat ? snake : snake.slice(0, -1);
    if (checkBody.some((seg) => seg.x === nx && seg.y === ny)) {
      finishGame();
      return;
    }

    snake.unshift({ x: nx, y: ny });
    if (willEat) {
      score += 1;
      onScoreChange(`🧁 ${score}`);
      sound.playFill(score);
      if (score % 5 === 0) {
        sound.playFanfare();
        launchConfetti();
        showToast(`🌈 ${score} Treats! Super Rainbow Tail!`);
      }
      placeFood();
    } else {
      snake.pop();
    }
  }

  function draw() {
    // Soft pastel meadow checkerboard
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#f6fff8' : '#ecfaef';
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }

    // Yummy treat with soft glow
    ctx.save();
    ctx.font = `${Math.floor(CELL * 0.78)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(food.emoji, (food.x + 0.5) * CELL, (food.y + 0.5) * CELL + 2);
    ctx.restore();

    // Draw rainbow caterpillar body from tail to head
    for (let i = snake.length - 1; i >= 0; i--) {
      const seg = snake[i];
      const cx = (seg.x + 0.5) * CELL;
      const cy = (seg.y + 0.5) * CELL;
      const r = i === 0 ? CELL * 0.48 : CELL * 0.42;

      ctx.save();
      ctx.fillStyle = RAINBOW[i % RAINBOW.length];
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Cute eyes & smile on head
      if (i === 0) {
        ctx.fillStyle = '#2b2236';
        const ex = dir.x * 4;
        const ey = dir.y * 4;
        ctx.beginPath();
        ctx.arc(cx - 5 + ex, cy - 4 + ey, 3.2, 0, Math.PI * 2);
        ctx.arc(cx + 5 + ex, cy - 4 + ey, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx - 6 + ex, cy - 5 + ey, 1.2, 0, Math.PI * 2);
        ctx.arc(cx + 4 + ex, cy - 5 + ey, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function tick(now) {
    if (!finished && now - lastStep >= stepMs) {
      lastStep = now;
      step();
    }
    draw();
    rafId = requestAnimationFrame(tick);
  }

  const unbinds = [];
  container.querySelectorAll('.dpad-btn').forEach((btn) => {
    unbinds.push(bindHoldButton(btn, {
      onPress: () => setDirection(btn.dataset.dir)
    }));
  });

  container.querySelectorAll('.mini-pill[data-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stepMs = btn.dataset.speed === 'fast' ? 165 : 265;
      container.querySelectorAll('.mini-pill[data-speed]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
    });
  });

  wrapBtn.addEventListener('click', () => {
    wrapWalls = !wrapWalls;
    wrapBtn.classList.toggle('active', wrapWalls);
    wrapBtn.textContent = wrapWalls ? '🌈 Soft Walls' : '🧱 Solid Walls';
    sound.playPick(2);
  });

  // Swipe support directly on board
  let swipeStart = null;
  canvas.addEventListener('pointerdown', (e) => {
    swipeStart = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!swipeStart) return;
    const dx = e.clientX - swipeStart.x;
    const dy = e.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.hypot(dx, dy) < 18) return;
    if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 'right' : 'left');
    else setDirection(dy > 0 ? 'down' : 'up');
  });

  function onKeyDown(e) {
    if (e.key === 'ArrowUp') { e.preventDefault(); setDirection('up'); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setDirection('down'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); setDirection('left'); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); setDirection('right'); }
  }
  window.addEventListener('keydown', onKeyDown);

  replayBtn.addEventListener('click', () => {
    sound.playSparkle();
    reset();
  });

  reset();
  rafId = requestAnimationFrame(tick);

  return {
    restart() {
      sound.playSparkle();
      reset();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      unbinds.forEach((fn) => fn());
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
