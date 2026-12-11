import { launchConfetti, showToast } from '../celebration.js';
import { bindRepeatButton } from './touchInput.js';

// Fairy Lily-Pad Hop (Gentle Kid Frogger across a sparkling fairytale pond!)
const COLS = 7;
const ROWS = 7; // Row 0 = Castle Garden (Goal), Rows 1-5 = Lily Pad Pond (Row 3 = safe island), Row 6 = Start Meadow
const CELL = 76;

export function mountLilyHop(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="snake-layout">
      <div class="snake-board-wrap">
        <canvas class="snake-canvas" width="${COLS * CELL}" height="${ROWS * CELL}" aria-label="Fairy Lily-Pad Hop"></canvas>
      </div>

      <div class="snake-side">
        <div class="sorter-hint">Hop across the lily pads to reach the Castle! 🏰</div>
        <div class="snake-dpad">
          <button type="button" class="dpad-btn up" data-hop="up" aria-label="Hop up">⬆️</button>
          <button type="button" class="dpad-btn left" data-hop="left" aria-label="Hop left">⬅️</button>
          <button type="button" class="dpad-btn right" data-hop="right" aria-label="Hop right">➡️</button>
          <button type="button" class="dpad-btn down" data-hop="down" aria-label="Hop down">⬇️</button>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('.snake-canvas');
  const ctx = canvas.getContext('2d');

  let crossings = 0;
  let rafId = 0;
  let player = { x: 3.5 * CELL, row: 6 };
  let splashMsg = 0;

  // 4 gentle moving water lanes (rows 1, 2, 4, 5) with wide friendly lily pads & rainbow logs
  const lanes = [
    { row: 1, speed: 1.05, pads: [{ x: 40, w: 155 }, { x: 300, w: 155 }] },
    { row: 2, speed: -0.95, pads: [{ x: 100, w: 165 }, { x: 360, w: 165 }] },
    { row: 4, speed: 0.9, pads: [{ x: 20, w: 170 }, { x: 290, w: 170 }] },
    { row: 5, speed: -0.85, pads: [{ x: 80, w: 175 }, { x: 345, w: 175 }] }
  ];

  function resetPos() {
    player = { x: 3.5 * CELL, row: 6 };
  }

  function hop(dir) {
    if (dir === 'up' && player.row > 0) player.row -= 1;
    else if (dir === 'down' && player.row < ROWS - 1) player.row += 1;
    else if (dir === 'left') player.x = Math.max(CELL * 0.5, player.x - CELL);
    else if (dir === 'right') player.x = Math.min((COLS - 0.5) * CELL, player.x + CELL);
    else return;

    sound.playPick(ROWS - player.row);

    if (player.row === 0) {
      crossings += 1;
      onScoreChange(`🏰 ${crossings}`);
      sound.playFanfare();
      launchConfetti();
      showToast(`🦄 Yay! Made it across! (${crossings} 🏰)`);
      resetPos();
    }
  }

  function update() {
    const W = COLS * CELL;
    for (const lane of lanes) {
      for (const pad of lane.pads) {
        pad.x += lane.speed;
        if (lane.speed > 0 && pad.x > W + 20) pad.x = -pad.w - 20;
        if (lane.speed < 0 && pad.x + pad.w < -20) pad.x = W + 20;
      }
    }

    // Check if unicorn is on a water row
    const lane = lanes.find((l) => l.row === player.row);
    if (lane) {
      const onPad = lane.pads.find((p) => player.x >= p.x - 16 && player.x <= p.x + p.w + 16);
      if (onPad) {
        player.x += lane.speed;
        if (player.x < 18 || player.x > W - 18) {
          // Gently hop back to nearest safe bank
          player.row = player.row <= 2 ? 3 : 6;
          player.x = 3.5 * CELL;
        }
      } else {
        // Gentle bubble splash back to nearest safe grass!
        sound.playGentleBoop();
        splashMsg = 26;
        player.row = player.row <= 2 ? 3 : 6;
        player.x = 3.5 * CELL;
      }
    }

    if (splashMsg > 0) splashMsg -= 1;
  }

  function draw() {
    const W = COLS * CELL;
    const H = ROWS * CELL;

    // Sparkling pond blue
    ctx.fillStyle = '#70d6ff';
    ctx.fillRect(0, 0, W, H);

    // Safe grassy banks: row 0 (Castle Garden), row 3 (Middle Flower Island), row 6 (Start Meadow)
    [0, 3, 6].forEach((r) => {
      ctx.fillStyle = r === 0 ? '#7bed9f' : '#5be38c';
      ctx.fillRect(0, r * CELL, W, CELL);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(0, r * CELL, W, 6);
    });

    // Goal castles & flowers on Row 0
    ctx.font = '44px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🌸', CELL * 1.5, CELL * 0.5);
    ctx.fillText('🏰', CELL * 3.5, CELL * 0.5);
    ctx.fillText('🌸', CELL * 5.5, CELL * 0.5);

    // Floating Lily Pads & Rainbow Bridges
    for (const lane of lanes) {
      const y = lane.row * CELL + 10;
      const h = CELL - 20;
      for (const p of lane.pads) {
        ctx.fillStyle = lane.row % 2 === 0 ? '#2ed573' : '#ff85c0';
        ctx.beginPath();
        ctx.roundRect(p.x, y, p.w, h, 26);
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Cute lily flower on center of pad
        ctx.font = '24px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
        ctx.fillText(lane.row % 2 === 0 ? '🪷' : '🌈', p.x + p.w / 2, y + h / 2 + 1);
      }
    }

    // Unicorn Player
    ctx.font = '48px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.fillText('🦄', player.x, (player.row + 0.5) * CELL + 2);

    if (splashMsg > 0) {
      ctx.font = '26px "Fredoka", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('💦 Splash! Try again!', W / 2, H / 2);
    }
  }

  function loop() {
    update();
    draw();
    rafId = requestAnimationFrame(loop);
  }

  const unbinds = [];
  container.querySelectorAll('[data-hop]').forEach((btn) => {
    unbinds.push(bindRepeatButton(btn, () => hop(btn.dataset.hop), { initialDelay: 250, repeatMs: 180 }));
  });

  // Swipe or tap on canvas to hop
  let tapStart = null;
  canvas.addEventListener('pointerdown', (e) => {
    tapStart = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!tapStart) return;
    const dx = e.clientX - tapStart.x;
    const dy = e.clientY - tapStart.y;
    tapStart = null;
    if (Math.hypot(dx, dy) < 16) hop('up');
    else if (Math.abs(dx) > Math.abs(dy)) hop(dx > 0 ? 'right' : 'left');
    else hop(dy > 0 ? 'down' : 'up');
  });

  function onKeyDown(e) {
    if (e.key === 'ArrowUp') { e.preventDefault(); hop('up'); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); hop('down'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); hop('left'); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); hop('right'); }
  }
  window.addEventListener('keydown', onKeyDown);

  onScoreChange('🏰 0');
  resetPos();
  rafId = requestAnimationFrame(loop);

  return {
    restart() {
      crossings = 0;
      onScoreChange('🏰 0');
      sound.playSparkle();
      resetPos();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      unbinds.forEach((fn) => fn());
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
