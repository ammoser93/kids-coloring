import { launchConfetti, showToast } from '../celebration.js';

// Princess Jump: Randomized kid-friendly "Mini Mario" side-scrolling platformer!
const VIEW_W = 860;
const VIEW_H = 440;
const GROUND_Y = 376;
const GRAVITY = 0.62;
const JUMP_V = -12.6;
const MOVE_SPEED = 5.2;

export function mountPrincessJump(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="mario-layout">
      <div class="mario-stage-wrap">
        <canvas class="mario-canvas" width="${VIEW_W}" height="${VIEW_H}" aria-label="Princess Jump game"></canvas>
        <div class="game-overlay-card" hidden>
          <div class="overlay-emoji">🏰🎉</div>
          <h3>Castle Reached!</h3>
          <p class="overlay-stats"></p>
          <button type="button" class="pill-btn primary-btn replay-btn">Next Random Level! ➡️</button>
        </div>
      </div>

      <div class="mario-controls">
        <div class="mario-left-pad">
          <button type="button" class="dpad-btn mario-btn" data-hold="left" aria-label="Walk left">⬅️</button>
          <button type="button" class="dpad-btn mario-btn" data-hold="right" aria-label="Walk right">➡️</button>
        </div>
        <button type="button" class="dpad-btn jump-btn" data-jump="1" aria-label="Jump">⬆️ Jump</button>
      </div>
    </div>
  `;

  const canvas = container.querySelector('.mario-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = container.querySelector('.game-overlay-card');
  const overlayStats = container.querySelector('.overlay-stats');
  const replayBtn = container.querySelector('.replay-btn');

  const keys = { left: false, right: false };
  let levelNum = 1;
  let totalStars = 0;
  let worldWidth = 2800;
  let cameraX = 0;
  let won = false;
  let rafId = 0;

  let player = null;
  let platforms = [];
  let mushrooms = [];
  let stars = [];
  let slimes = [];
  let clouds = [];
  let particles = [];
  let goalX = 2520;

  function generateLevel() {
    won = false;
    overlay.hidden = true;
    cameraX = 0;
    worldWidth = 2400 + Math.min(levelNum, 5) * 260;
    goalX = worldWidth - 220;

    player = {
      x: 80,
      y: GROUND_Y - 52,
      w: 42,
      h: 50,
      vx: 0,
      vy: 0,
      onGround: false,
      jumpsLeft: 2, // Magical double-jump flutter so young kids always feel heroic!
      facing: 1,
      invuln: 0
    };

    platforms = [];
    mushrooms = [];
    stars = [];
    slimes = [];
    particles = [];

    // Fluffy background clouds
    clouds = [];
    for (let x = 80; x < worldWidth; x += 240 + Math.random() * 140) {
      clouds.push({ x, y: 50 + Math.random() * 100, s: 0.75 + Math.random() * 0.5 });
    }

    // Randomized friendly course segments (platforms, bouncy mushrooms, stars, cute slimes)
    let cursorX = 260;
    while (cursorX < goalX - 240) {
      const pattern = Math.floor(Math.random() * 4);

      if (pattern === 0) {
        // Staircase of pastel platforms with stars above
        const pw = 135;
        const p1y = GROUND_Y - 92;
        const p2y = GROUND_Y - 172;
        platforms.push({ x: cursorX, y: p1y, w: pw, h: 24, color: '#ff85c0' });
        platforms.push({ x: cursorX + 160, y: p2y, w: pw + 20, h: 24, color: '#b28dff' });
        stars.push({ x: cursorX + 68, y: p1y - 34, collected: false });
        stars.push({ x: cursorX + 210, y: p2y - 34, collected: false });
        stars.push({ x: cursorX + 265, y: p2y - 34, collected: false });
        cursorX += 370;
      } else if (pattern === 1) {
        // Bouncy pink mushroom trampoline up to a high rainbow cloud platform!
        const mx = cursorX + 30;
        mushrooms.push({ x: mx, y: GROUND_Y - 34, w: 56, h: 34, bounceAnim: 0 });
        platforms.push({ x: cursorX + 120, y: GROUND_Y - 190, w: 170, h: 24, color: '#54c6ff' });
        stars.push({ x: mx + 28, y: GROUND_Y - 120, collected: false });
        stars.push({ x: cursorX + 175, y: GROUND_Y - 228, collected: false });
        stars.push({ x: cursorX + 235, y: GROUND_Y - 228, collected: false });
        cursorX += 350;
      } else if (pattern === 2) {
        // Ground slime patrol + overhead reward platform
        slimes.push({
          x: cursorX + 90,
          y: GROUND_Y - 34,
          w: 40,
          h: 34,
          minX: cursorX + 10,
          maxX: cursorX + 210,
          vx: 1.4,
          squished: false
        });
        platforms.push({ x: cursorX + 40, y: GROUND_Y - 115, w: 160, h: 24, color: '#ffd43b' });
        stars.push({ x: cursorX + 90, y: GROUND_Y - 152, collected: false });
        stars.push({ x: cursorX + 150, y: GROUND_Y - 152, collected: false });
        cursorX += 310;
      } else {
        // Arch of collectible stars along a gentle hopping run
        for (let i = 0; i < 3; i++) {
          stars.push({ x: cursorX + i * 56, y: GROUND_Y - 64 - (i === 1 ? 38 : 0), collected: false });
        }
        platforms.push({ x: cursorX + 190, y: GROUND_Y - 105, w: 130, h: 24, color: '#5be38c' });
        stars.push({ x: cursorX + 255, y: GROUND_Y - 142, collected: false });
        cursorX += 360;
      }
    }

    onScoreChange(`⭐ ${totalStars} • Lv ${levelNum}`);
  }

  function spawnBurst(x, y, color) {
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * (2 + Math.random() * 2.5),
        vy: Math.sin(a) * (2 + Math.random() * 2.5) - 1,
        color,
        life: 1
      });
    }
  }

  function doJump() {
    if (won || !player) return;
    if (player.jumpsLeft > 0) {
      player.vy = player.jumpsLeft === 2 ? JUMP_V : JUMP_V * 0.88;
      player.onGround = false;
      player.jumpsLeft -= 1;
      sound.playPick(player.jumpsLeft === 1 ? 4 : 5);
      spawnBurst(player.x + player.w / 2, player.y + player.h, '#ffd43b');
    }
  }

  function update() {
    if (won || !player) return;

    if (keys.left) {
      player.vx = -MOVE_SPEED;
      player.facing = -1;
    } else if (keys.right) {
      player.vx = MOVE_SPEED;
      player.facing = 1;
    } else {
      player.vx *= 0.72;
      if (Math.abs(player.vx) < 0.2) player.vx = 0;
    }

    const prevBottom = player.y + player.h;
    player.vy = Math.min(player.vy + GRAVITY, 15);
    player.x = Math.max(10, Math.min(worldWidth - player.w - 10, player.x + player.vx));
    player.y += player.vy;
    player.onGround = false;

    // Ground collision
    if (player.y + player.h >= GROUND_Y) {
      player.y = GROUND_Y - player.h;
      player.vy = 0;
      player.onGround = true;
      player.jumpsLeft = 2;
    }

    // One-way platform landing (kid-friendly: can jump UP through bottom!)
    if (player.vy >= 0) {
      for (const p of platforms) {
        if (
          player.x + player.w - 6 > p.x &&
          player.x + 6 < p.x + p.w &&
          prevBottom <= p.y + 8 &&
          player.y + player.h >= p.y
        ) {
          player.y = p.y - player.h;
          player.vy = 0;
          player.onGround = true;
          player.jumpsLeft = 2;
        }
      }
    }

    // Bouncy Mushroom Trampolines
    for (const m of mushrooms) {
      if (m.bounceAnim > 0) m.bounceAnim -= 0.1;
      if (
        player.vy >= 0 &&
        player.x + player.w > m.x &&
        player.x < m.x + m.w &&
        player.y + player.h >= m.y &&
        player.y + player.h <= m.y + 24
      ) {
        player.vy = JUMP_V * 1.42;
        player.jumpsLeft = 1;
        m.bounceAnim = 1;
        sound.playSticker();
        spawnBurst(m.x + m.w / 2, m.y, '#ff5ca8');
      }
    }

    // Collect golden stars
    for (const s of stars) {
      if (s.collected) continue;
      const dist = Math.hypot((player.x + player.w / 2) - s.x, (player.y + player.h / 2) - s.y);
      if (dist < 36) {
        s.collected = true;
        totalStars += 1;
        onScoreChange(`⭐ ${totalStars} • Lv ${levelNum}`);
        sound.playFill(totalStars);
        spawnBurst(s.x, s.y, '#ffd43b');
      }
    }

    // Cute hopping slimes (bonk on top for bonus stars; side touch gently bounces you away!)
    if (player.invuln > 0) player.invuln -= 1;
    for (const sl of slimes) {
      if (sl.squished) continue;
      sl.x += sl.vx;
      if (sl.x < sl.minX || sl.x > sl.maxX) sl.vx *= -1;

      const hit =
        player.x + player.w - 6 > sl.x &&
        player.x + 6 < sl.x + sl.w &&
        player.y + player.h > sl.y &&
        player.y < sl.y + sl.h;

      if (hit) {
        if (player.vy > 0 && prevBottom <= sl.y + 18) {
          sl.squished = true;
          player.vy = JUMP_V * 0.85;
          player.jumpsLeft = 2;
          totalStars += 3;
          onScoreChange(`⭐ ${totalStars} • Lv ${levelNum}`);
          sound.playSparkle();
          spawnBurst(sl.x + sl.w / 2, sl.y, '#c79bff');
        } else if (player.invuln === 0) {
          // Friendly boing bounce-back (never frustrating!)
          player.vy = -8;
          player.x = Math.max(10, player.x - player.facing * 36);
          player.invuln = 35;
          sound.playGentleBoop();
        }
      }
    }

    // Update sparkle particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.life -= 0.04;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    // Smooth camera tracking
    const targetCam = Math.max(0, Math.min(worldWidth - VIEW_W, player.x - VIEW_W * 0.34));
    cameraX += (targetCam - cameraX) * 0.14;

    // Check Castle Goal!
    if (player.x + player.w >= goalX) {
      won = true;
      totalStars += 5;
      onScoreChange(`⭐ ${totalStars} • Lv ${levelNum}`);
      overlayStats.textContent = `Level ${levelNum} Complete! Total stars: ${totalStars} ⭐`;
      overlay.hidden = false;
      sound.playFanfare();
      launchConfetti();
      showToast(`🏰 Yay! Level ${levelNum} Complete!`);
    }
  }

  function draw() {
    // Dreamy fairytale sky
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    sky.addColorStop(0, '#c8eaff');
    sky.addColorStop(0.65, '#f5e8ff');
    sky.addColorStop(1, '#ffeaf6');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    // Sun
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(760, 74, 38, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(-cameraX, 0);

    // Clouds (parallax-soft)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    for (const c of clouds) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 24 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 24 * c.s, c.y - 8 * c.s, 28 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 50 * c.s, c.y, 22 * c.s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Grassy Ground + pastel dirt
    ctx.fillStyle = '#5be38c';
    ctx.fillRect(0, GROUND_Y, worldWidth, 22);
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(0, GROUND_Y + 22, worldWidth, VIEW_H - GROUND_Y);

    // Floating Platforms
    for (const p of platforms) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 12);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }

    // Bouncy Mushrooms
    for (const m of mushrooms) {
      const squash = m.bounceAnim * 6;
      ctx.fillStyle = '#fff3e0';
      ctx.fillRect(m.x + 16, m.y + 14 + squash, 24, 20 - squash);
      ctx.fillStyle = '#ff4d94';
      ctx.beginPath();
      ctx.ellipse(m.x + m.w / 2, m.y + 14 + squash, m.w / 2, 16 - squash * 0.4, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(m.x + 18, m.y + 8 + squash, 4, 0, Math.PI * 2);
      ctx.arc(m.x + 38, m.y + 8 + squash, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Collectible Stars
    ctx.font = '32px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const bob = Math.sin(performance.now() * 0.005) * 4;
    for (const s of stars) {
      if (!s.collected) ctx.fillText('⭐', s.x, s.y + bob);
    }

    // Cute Slimes
    for (const sl of slimes) {
      if (sl.squished) continue;
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.arc(sl.x + sl.w / 2, sl.y + sl.h, sl.w / 2, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(sl.x + 13, sl.y + 20, 4, 0, Math.PI * 2);
      ctx.arc(sl.x + 27, sl.y + 20, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2236';
      ctx.beginPath();
      ctx.arc(sl.x + 13, sl.y + 20, 2, 0, Math.PI * 2);
      ctx.arc(sl.x + 27, sl.y + 20, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Princess Castle Goal Flag
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(goalX, GROUND_Y);
    ctx.lineTo(goalX, GROUND_Y - 160);
    ctx.stroke();
    ctx.fillStyle = '#ff5ca8';
    ctx.beginPath();
    ctx.moveTo(goalX, GROUND_Y - 158);
    ctx.lineTo(goalX + 54, GROUND_Y - 138);
    ctx.lineTo(goalX, GROUND_Y - 118);
    ctx.closePath();
    ctx.fill();
    ctx.font = '92px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.fillText('🏰', goalX + 100, GROUND_Y - 42);

    // Sparkle Particles
    for (const pt of particles) {
      ctx.globalAlpha = pt.life;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5 * pt.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Princess / Unicorn Hero!
    ctx.save();
    ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
    if (player.facing < 0) ctx.scale(-1, 1);
    if (player.invuln > 0 && Math.floor(player.invuln / 4) % 2 === 0) ctx.globalAlpha = 0.55;
    ctx.font = '46px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.fillText('👸', 0, 2);
    ctx.restore();

    ctx.restore();
  }

  function loop() {
    update();
    draw();
    rafId = requestAnimationFrame(loop);
  }

  // Multi-touch friendly hold buttons
  container.querySelectorAll('[data-hold]').forEach((btn) => {
    const dir = btn.dataset.hold;
    const start = (e) => { e.preventDefault(); keys[dir] = true; };
    const end = (e) => { e.preventDefault(); keys[dir] = false; };
    btn.addEventListener('pointerdown', start);
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointerleave', end);
    btn.addEventListener('pointercancel', end);
  });

  const jumpBtn = container.querySelector('[data-jump]');
  jumpBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    doJump();
  });

  function onKeyDown(e) {
    if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); keys.left = true; }
    if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); keys.right = true; }
    if (e.key === 'ArrowUp' || e.key === ' ' || e.key === 'w') { e.preventDefault(); doJump(); }
  }
  function onKeyUp(e) {
    if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  replayBtn.addEventListener('click', () => {
    levelNum += 1;
    sound.playSparkle();
    generateLevel();
  });

  generateLevel();
  rafId = requestAnimationFrame(loop);

  return {
    restart() {
      levelNum = 1;
      totalStars = 0;
      sound.playSparkle();
      generateLevel();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
  };
}
