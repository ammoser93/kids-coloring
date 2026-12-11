import { launchConfetti } from '../celebration.js';

// Rainbow Bubble Pop (Full-stage dreamy interactive bubble canvas for ages 2-6)
const BUBBLE_COLORS = ['#ff6bb5', '#ffd43b', '#54c6ff', '#5be38c', '#c79bff', '#ff8c66'];
const BUBBLE_ICONS = ['🦄', '👑', '💖', '🦋', '🌈', '🌸', '🧁', '1', '2', '3', '4', '5'];

export function mountBubblePop(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="canvas-game-wrap">
      <canvas class="bubble-canvas" aria-label="Rainbow Bubble Pop"></canvas>
    </div>
  `;

  const wrap = container.querySelector('.canvas-game-wrap');
  const canvas = container.querySelector('.bubble-canvas');
  const ctx = canvas.getContext('2d');

  let width = 800;
  let height = 600;
  let bubbles = [];
  let pops = [];
  let score = 0;
  let rafId = 0;
  let lastSpawn = 0;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, Math.floor(rect.width));
    height = Math.max(240, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnBubble(randomY = false) {
    const golden = Math.random() < 0.16;
    const r = golden ? 42 : 34 + Math.random() * 20;
    bubbles.push({
      x: r + Math.random() * Math.max(20, width - r * 2),
      y: randomY ? Math.random() * height : height + r + 10,
      r,
      speed: (golden ? 1.55 : 0.9 + Math.random() * 0.9),
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.4 + Math.random() * 0.65,
      color: golden ? '#ffd43b' : BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)],
      icon: golden ? '⭐' : BUBBLE_ICONS[Math.floor(Math.random() * BUBBLE_ICONS.length)],
      golden
    });
  }

  function reset() {
    score = 0;
    bubbles = [];
    pops = [];
    onScoreChange('🫧 0');
    for (let i = 0; i < 8; i++) spawnBubble(true);
  }

  function popBubbleAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      if (Math.hypot(x - b.x, y - b.y) <= b.r + 14) {
        bubbles.splice(i, 1);
        const pts = b.golden ? 3 : 1;
        score += pts;
        onScoreChange(`🫧 ${score}`);

        if (b.golden) {
          sound.playSparkle();
        } else {
          sound.playFill(score);
        }

        if (score > 0 && score % 15 === 0) {
          sound.playFanfare();
          launchConfetti();
        }

        // Splash ring + sparkle droplets
        const sparks = [];
        for (let k = 0; k < 10; k++) {
          const a = (Math.PI * 2 * k) / 10 + Math.random() * 0.3;
          sparks.push({
            x: b.x,
            y: b.y,
            vx: Math.cos(a) * (2.5 + Math.random() * 3),
            vy: Math.sin(a) * (2.5 + Math.random() * 3),
            r: 4 + Math.random() * 4
          });
        }
        pops.push({ x: b.x, y: b.y, r: b.r, color: b.color, alpha: 1, sparks, label: b.golden ? '+3 ⭐' : '' });
        return;
      }
    }
  }

  function tick(now) {
    if (now - lastSpawn > 650 && bubbles.length < 13) {
      lastSpawn = now;
      spawnBubble(false);
    }

    // Soft magical sky backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#eef5ff');
    grad.addColorStop(0.55, '#fceeff');
    grad.addColorStop(1, '#fff6fb');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Update & draw floating bubbles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.y -= b.speed;
      b.driftPhase += 0.025;
      b.x += Math.sin(b.driftPhase) * b.driftAmp;

      if (b.y < -b.r - 20) {
        bubbles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      const rg = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.1, b.x, b.y, b.r);
      rg.addColorStop(0, '#ffffff');
      rg.addColorStop(0.55, b.color + '88');
      rg.addColorStop(1, b.color + 'dd');
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.lineWidth = b.golden ? 4 : 2.5;
      ctx.strokeStyle = b.golden ? '#fff299' : '#ffffff';
      ctx.stroke();

      // Glossy crescent reflection
      ctx.beginPath();
      ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fill();

      // Cute icon inside
      ctx.fillStyle = '#35234a';
      ctx.font = `800 ${Math.floor(b.r * 0.82)}px "Fredoka", "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.icon, b.x, b.y + 2);
      ctx.restore();
    }

    // Update & draw pop rings
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.r += 2.6;
      p.alpha -= 0.045;
      if (p.alpha <= 0) {
        pops.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = p.color;
      for (const s of p.sparks) {
        s.x += s.vx;
        s.y += s.vy;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * p.alpha, 0, Math.PI * 2);
        ctx.fill();
      }

      if (p.label) {
        ctx.fillStyle = '#ff5ca8';
        ctx.font = '900 22px "Fredoka", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.label, p.x, p.y - (1 - p.alpha) * 36);
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(tick);
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    popBubbleAt(e.clientX, e.clientY);
  });

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();
  reset();
  rafId = requestAnimationFrame(tick);

  return {
    restart() {
      sound.playSparkle();
      reset();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    }
  };
}
