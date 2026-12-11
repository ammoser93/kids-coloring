import { launchConfetti, showToast } from '../celebration.js';

// Flappy Unicorn & Bird: Full-bleed viewport-adaptive canvas!
// Fills 100% of available width & height cleanly in BOTH portrait and landscape with zero distortion!
const WORLD_H = 480;
const GROUND_H = 48;

const PIPE_COLORS = ['#ff6bb5', '#ffd43b', '#5be38c', '#54c6ff', '#b28dff'];

export function mountFlappyUnicorn(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="flappy-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-diff="easy">🌟 Easy</button>
        <button type="button" class="mini-pill" data-diff="big">🚀 Big Kid</button>
        <button type="button" class="mini-pill" data-flyer="1">🦄 Switch Flyer</button>
      </div>
      <div class="flappy-stage-wrap">
        <canvas class="flappy-canvas" aria-label="Flappy Unicorn game"></canvas>
        <div class="game-overlay-card" hidden>
          <div class="overlay-emoji">🌈⭐</div>
          <h3>Great Flying!</h3>
          <p class="overlay-stats"></p>
          <button type="button" class="pill-btn primary-btn replay-btn">Fly Again! 🦄</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('.flappy-stage-wrap');
  const canvas = container.querySelector('.flappy-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = container.querySelector('.game-overlay-card');
  const overlayStats = container.querySelector('.overlay-stats');
  const replayBtn = container.querySelector('.replay-btn');
  const flyerBtn = container.querySelector('[data-flyer]');

  const FLYERS = ['🦄', '🐦', '🦋', '🧚'];
  let flyerIdx = 0;
  let diff = 'easy';
  let best = 0;

  let viewW = 800;
  let scale = 1;
  let phase = 'ready'; // 'ready' | 'playing' | 'over'
  let score = 0;
  let bird = { x: 180, y: 210, vy: 0, r: 20 };
  let pipes = [];
  let sparkles = [];
  let clouds = [];
  let pipeSpacingPx = 310;
  let rafId = 0;

  function config() {
    if (diff === 'big') {
      return { gravity: 0.42, flap: -7.6, speed: 3.4, gap: 150, spacing: 300 };
    }
    return { gravity: 0.28, flap: -6.2, speed: 2.4, gap: 196, spacing: 330 };
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    scale = (rect.height * dpr) / WORLD_H;
    viewW = Math.max(300, (rect.width / rect.height) * WORLD_H);
    bird.x = Math.min(220, Math.max(96, viewW * 0.25));
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function reset() {
    phase = 'ready';
    score = 0;
    bird = {
      x: Math.min(220, Math.max(96, viewW * 0.25)),
      y: WORLD_H * 0.44,
      vy: 0,
      r: 20
    };
    pipes = [];
    sparkles = [];
    pipeSpacingPx = config().spacing;
    overlay.hidden = true;
    clouds = [];
    for (let x = 80; x < Math.max(900, viewW + 200); x += 260) {
      clouds.push({ x, y: 58 + Math.random() * 75, s: 0.85 + Math.random() * 0.35 });
    }
    onScoreChange(`⭐ 0 (Best ${best})`);
  }

  function spawnPipe(startX) {
    const cfg = config();
    const minTop = 58;
    const maxTop = WORLD_H - GROUND_H - cfg.gap - 58;
    const topH = minTop + Math.random() * Math.max(20, maxTop - minTop);
    const color = PIPE_COLORS[pipes.length % PIPE_COLORS.length];
    pipes.push({
      x: startX,
      w: 68,
      topH,
      gap: cfg.gap,
      color,
      passed: false,
      starCollected: false,
      starY: topH + cfg.gap / 2
    });
  }

  function flap() {
    if (phase === 'over') return;
    if (phase === 'ready') {
      phase = 'playing';
      // Pre-place first rainbow gate comfortably ahead so wide horizontal screens feel lively right away!
      spawnPipe(Math.max(bird.x + 340, viewW * 0.68));
    }
    const cfg = config();
    bird.vy = cfg.flap;
    sound.playPick(4);

    for (let i = 0; i < 6; i++) {
      sparkles.push({
        x: bird.x - 16,
        y: bird.y + (Math.random() - 0.5) * 16,
        vx: -1.5 - Math.random() * 2,
        vy: (Math.random() - 0.5) * 2.5,
        color: PIPE_COLORS[i % PIPE_COLORS.length],
        life: 1
      });
    }
  }

  function endRun() {
    phase = 'over';
    if (score > best) best = score;
    onScoreChange(`⭐ ${score} (Best ${best})`);
    overlayStats.textContent = `You earned ${score} ${score === 1 ? 'star' : 'stars'}! Best: ${best} ⭐`;
    overlay.hidden = false;
    sound.playGentleBoop();
    if (score >= 5) {
      sound.playFanfare();
      launchConfetti();
    }
  }

  function update(now) {
    const cfg = config();
    pipeSpacingPx = cfg.spacing;

    for (const c of clouds) {
      c.x -= 0.45;
      if (c.x < -90) c.x = viewW + 90;
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.045;
      if (s.life <= 0) sparkles.splice(i, 1);
    }

    if (phase === 'ready') {
      bird.y = WORLD_H * 0.44 + Math.sin(now * 0.005) * 12;
      return;
    }

    if (phase !== 'playing') return;

    bird.vy = Math.min(bird.vy + cfg.gravity, 9.5);
    bird.y += bird.vy;

    if (bird.y < bird.r + 4) {
      bird.y = bird.r + 4;
      bird.vy = 0;
    }

    if (bird.y + bird.r >= WORLD_H - GROUND_H) {
      bird.y = WORLD_H - GROUND_H - bird.r;
      endRun();
      return;
    }

    // Distance-based pipe spawning so horizontal & vertical screens always have identical fair spacing!
    const lastPipe = pipes[pipes.length - 1];
    if (!lastPipe || lastPipe.x <= viewW - pipeSpacingPx + 40) {
      const nextX = lastPipe ? Math.max(viewW + 40, lastPipe.x + pipeSpacingPx) : viewW + 40;
      spawnPipe(nextX);
    }

    for (let i = pipes.length - 1; i >= 0; i--) {
      const p = pipes[i];
      p.x -= cfg.speed;

      if (!p.starCollected && Math.hypot(bird.x - (p.x + p.w / 2), bird.y - p.starY) < 34) {
        p.starCollected = true;
        score += 1;
        onScoreChange(`⭐ ${score} (Best ${best})`);
        sound.playFill(score);
      }

      if (!p.passed && p.x + p.w < bird.x) {
        p.passed = true;
        score += 1;
        if (score > best) best = score;
        onScoreChange(`⭐ ${score} (Best ${best})`);
        sound.playSparkle();
        if (score % 10 === 0) {
          launchConfetti();
          showToast(`🦄 Super Flyer! ${score} ⭐`);
        }
      }

      const hitX = bird.x + bird.r - 5 > p.x && bird.x - bird.r + 5 < p.x + p.w;
      const hitTop = bird.y - bird.r + 5 < p.topH;
      const hitBottom = bird.y + bird.r - 5 > p.topH + p.gap;
      if (hitX && (hitTop || hitBottom)) {
        endRun();
        return;
      }

      if (p.x + p.w < -60) pipes.splice(i, 1);
    }
  }

  function draw() {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    const sky = ctx.createLinearGradient(0, 0, 0, WORLD_H);
    sky.addColorStop(0, '#a8deff');
    sky.addColorStop(0.6, '#f6e8ff');
    sky.addColorStop(1, '#ffeaf5');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW + 4, WORLD_H);

    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (const c of clouds) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 24 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 26 * c.s, c.y - 8 * c.s, 28 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 52 * c.s, c.y, 22 * c.s, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const p of pipes) {
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;

      ctx.beginPath();
      ctx.roundRect(p.x, -8, p.w, p.topH + 8, 14);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(p.x - 6, p.topH - 20, p.w + 12, 22, 10);
      ctx.fill();
      ctx.stroke();

      const botY = p.topH + p.gap;
      ctx.beginPath();
      ctx.roundRect(p.x, botY, p.w, WORLD_H - GROUND_H - botY + 10, 14);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(p.x - 6, botY, p.w + 12, 22, 10);
      ctx.fill();
      ctx.stroke();

      if (!p.starCollected) {
        ctx.font = '30px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⭐', p.x + p.w / 2, p.starY);
      }
    }

    ctx.fillStyle = '#5be38c';
    ctx.fillRect(0, WORLD_H - GROUND_H, viewW + 4, GROUND_H);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, WORLD_H - GROUND_H, viewW + 4, 5);

    for (const s of sparkles) {
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 6 * s.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(bird.x, bird.y);
    const tilt = Math.max(-0.45, Math.min(0.55, bird.vy * 0.055));
    ctx.rotate(tilt);
    ctx.font = '46px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(FLYERS[flyerIdx], 0, 2);
    ctx.restore();

    if (phase === 'ready') {
      const boxW = Math.min(310, viewW - 36);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.roundRect(viewW / 2 - boxW / 2, WORLD_H * 0.66, boxW, 56, 28);
      ctx.fill();
      ctx.fillStyle = '#ff4f9d';
      ctx.font = '800 22px "Fredoka", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Tap Anywhere to Fly! ✨', viewW / 2, WORLD_H * 0.66 + 29);
    }
  }

  function loop(now) {
    update(now);
    draw();
    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    flap();
  });

  function onKeyDown(e) {
    if (e.key === ' ' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (phase === 'over') {
        sound.playSparkle();
        reset();
      } else {
        flap();
      }
    }
  }
  window.addEventListener('keydown', onKeyDown);

  container.querySelectorAll('[data-diff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      diff = btn.dataset.diff;
      container.querySelectorAll('[data-diff]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
      reset();
    });
  });

  flyerBtn.addEventListener('click', () => {
    flyerIdx = (flyerIdx + 1) % FLYERS.length;
    flyerBtn.textContent = `${FLYERS[flyerIdx]} Switch Flyer`;
    sound.playSticker();
  });

  replayBtn.addEventListener('click', () => {
    sound.playSparkle();
    reset();
  });

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();
  reset();
  rafId = requestAnimationFrame(loop);

  return {
    restart() {
      sound.playSparkle();
      reset();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
