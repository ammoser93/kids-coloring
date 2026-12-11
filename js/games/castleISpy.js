import { launchConfetti, showToast } from '../celebration.js';

// Castle I-Spy: Find 5 hidden magical treasures tucked inside a fairytale castle meadow!
const TREASURES = [
  { id: 'crown', emoji: '👑', name: 'Crown' },
  { id: 'gem', emoji: '💎', name: 'Gem' },
  { id: 'key', emoji: '🗝️', name: 'Magic Key' },
  { id: 'star', emoji: '⭐', name: 'Star' },
  { id: 'fairy', emoji: '🧚', name: 'Fairy' },
  { id: 'cupcake', emoji: '🧁', name: 'Cupcake' },
  { id: 'butterfly', emoji: '🦋', name: 'Butterfly' },
  { id: 'bow', emoji: '🎀', name: 'Ribbon' }
];

const W = 900;
const H = 560;

export function mountCastleISpy(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="ispy-layout">
      <div class="ispy-bar">
        <div class="ispy-targets"></div>
        <button type="button" class="mini-pill hint-btn">💡 Hint</button>
      </div>
      <div class="ispy-board-wrap">
        <canvas class="ispy-canvas" width="${W}" height="${H}" aria-label="Castle I-Spy scene"></canvas>
      </div>
    </div>
  `;

  const targetsEl = container.querySelector('.ispy-targets');
  const hintBtn = container.querySelector('.hint-btn');
  const canvas = container.querySelector('.ispy-canvas');
  const ctx = canvas.getContext('2d');

  let items = [];
  let flowers = [];
  let clouds = [];
  let roundsWon = 0;
  let hintTarget = null;
  let hintUntil = 0;
  let rafId = 0;

  function buildScene() {
    hintTarget = null;
    const shuffled = [...TREASURES].sort(() => Math.random() - 0.5).slice(0, 5);

    // Candidate cozy hiding spots across sky, castle towers, bushes, flowers & pond
    const spots = [
      { x: 115, y: 120 }, { x: 260, y: 245 }, { x: 450, y: 185 },
      { x: 645, y: 245 }, { x: 785, y: 135 }, { x: 135, y: 455 },
      { x: 310, y: 410 }, { x: 590, y: 425 }, { x: 765, y: 465 },
      { x: 450, y: 360 }, { x: 210, y: 365 }, { x: 695, y: 360 }
    ].sort(() => Math.random() - 0.5);

    items = shuffled.map((t, i) => ({
      ...t,
      x: spots[i].x + (Math.random() - 0.5) * 28,
      y: spots[i].y + (Math.random() - 0.5) * 20,
      found: false
    }));

    clouds = [
      { x: 130, y: 95, s: 1.0 },
      { x: 750, y: 105, s: 1.1 },
      { x: 310, y: 78, s: 0.8 }
    ];

    flowers = [];
    for (let i = 0; i < 24; i++) {
      flowers.push({
        x: 35 + Math.random() * (W - 70),
        y: 365 + Math.random() * 175,
        color: ['#ff5ca8', '#ffd43b', '#c79bff', '#ffffff', '#54c6ff'][i % 5]
      });
    }

    renderTargetsBar();
  }

  function renderTargetsBar() {
    targetsEl.innerHTML = '';
    items.forEach((it) => {
      const chip = document.createElement('span');
      chip.className = `ispy-chip${it.found ? ' found' : ''}`;
      chip.textContent = it.found ? `✅ ${it.emoji}` : it.emoji;
      chip.title = it.name;
      targetsEl.appendChild(chip);
    });
    const foundCount = items.filter((i) => i.found).length;
    onScoreChange(`🔍 ${foundCount} / ${items.length}`);
  }

  function drawScene(now) {
    // Sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#a8dcff');
    sky.addColorStop(0.58, '#f6e7ff');
    sky.addColorStop(1, '#fff2fa');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Rainbow arch
    const rCols = ['#ff6b9d', '#ffaf40', '#ffe047', '#5be38c', '#54c6ff', '#c79bff'];
    rCols.forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 14;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(450, 385, 315 - i * 14, Math.PI, 0);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Fluffy clouds
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (const c of clouds) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 28 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 28 * c.s, c.y - 10 * c.s, 32 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 56 * c.s, c.y, 24 * c.s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rolling hills
    ctx.fillStyle = '#7bed9f';
    ctx.beginPath();
    ctx.ellipse(220, 495, 340, 175, 0, 0, Math.PI * 2);
    ctx.ellipse(700, 505, 360, 185, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fairytale Castle silhouette in middle
    ctx.fillStyle = '#f5e6ff';
    ctx.strokeStyle = '#9b6dff';
    ctx.lineWidth = 4;
    // Side towers
    ctx.fillRect(265, 225, 86, 175);
    ctx.strokeRect(265, 225, 86, 175);
    ctx.fillRect(549, 225, 86, 175);
    ctx.strokeRect(549, 225, 86, 175);
    // Main castle wall
    ctx.fillRect(351, 255, 198, 145);
    ctx.strokeRect(351, 255, 198, 145);
    // Center tall tower
    ctx.fillRect(405, 150, 90, 115);
    ctx.strokeRect(405, 150, 90, 115);
    // Pink Roofs
    const drawRoof = (x, y, w, h) => {
      ctx.fillStyle = '#ff7cc3';
      ctx.beginPath();
      ctx.moveTo(x - 10, y);
      ctx.lineTo(x + w / 2, y - h);
      ctx.lineTo(x + w + 10, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    drawRoof(265, 225, 86, 70);
    drawRoof(549, 225, 86, 70);
    drawRoof(405, 150, 90, 75);

    // Castle Gate
    ctx.fillStyle = '#b57b52';
    ctx.beginPath();
    ctx.arc(450, 358, 36, Math.PI, 0);
    ctx.lineTo(486, 400);
    ctx.lineTo(414, 400);
    ctx.closePath();
    ctx.fill();

    // Sparkling Pond
    ctx.fillStyle = '#70d6ff';
    ctx.beginPath();
    ctx.ellipse(225, 485, 125, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Cute Trees & Bushes
    const drawTree = (tx, ty) => {
      ctx.fillStyle = '#a06a45';
      ctx.fillRect(tx - 12, ty, 24, 56);
      ctx.fillStyle = '#2ed573';
      ctx.beginPath();
      ctx.arc(tx, ty - 16, 42, 0, Math.PI * 2);
      ctx.arc(tx - 26, ty + 2, 30, 0, Math.PI * 2);
      ctx.arc(tx + 26, ty + 2, 30, 0, Math.PI * 2);
      ctx.fill();
    };
    drawTree(95, 360);
    drawTree(805, 365);

    // Scattered meadow flowers
    for (const f of flowers) {
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(f.x, f.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hidden Treasures!
    ctx.font = '34px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const it of items) {
      ctx.save();
      if (it.found) {
        ctx.beginPath();
        ctx.arc(it.x, it.y, 26, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(91, 227, 140, 0.35)';
        ctx.fill();
        ctx.strokeStyle = '#2ed573';
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }
      ctx.fillText(it.emoji, it.x, it.y + 1);

      if (hintTarget === it && now < hintUntil && !it.found) {
        const pulse = 26 + Math.sin(now * 0.012) * 8;
        ctx.beginPath();
        ctx.arc(it.x, it.y, pulse, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffd43b';
        ctx.lineWidth = 5;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function handleTap(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * W;
    const y = ((clientY - rect.top) / rect.height) * H;

    for (const it of items) {
      if (it.found) continue;
      if (Math.hypot(x - it.x, y - it.y) <= 44) {
        it.found = true;
        if (hintTarget === it) hintTarget = null;
        sound.playSparkle();
        renderTargetsBar();

        if (items.every((i) => i.found)) {
          roundsWon += 1;
          sound.playFanfare();
          launchConfetti();
          showToast(`🔍 You found all 5 treasures! (Scene ${roundsWon})`);
          setTimeout(buildScene, 1500);
        }
        return;
      }
    }
    sound.playPick(0);
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    handleTap(e.clientX, e.clientY);
  });

  hintBtn.addEventListener('click', () => {
    const remaining = items.filter((i) => !i.found);
    if (remaining.length === 0) return;
    hintTarget = remaining[0];
    hintUntil = performance.now() + 3000;
    sound.playPick(5);
  });

  function loop(now) {
    drawScene(now);
    rafId = requestAnimationFrame(loop);
  }

  buildScene();
  rafId = requestAnimationFrame(loop);

  return {
    restart() {
      sound.playSparkle();
      buildScene();
    },
    destroy() {
      cancelAnimationFrame(rafId);
    }
  };
}
