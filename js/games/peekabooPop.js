import { launchConfetti, showToast } from '../celebration.js';

// Peek-a-Boo Pop (Cheerful Fairy Mushroom Whack-a-Mole for ages 2-6!)
const CRITTERS = [
  { emoji: '🦄', pts: 2 },
  { emoji: '🐰', pts: 1 },
  { emoji: '🦋', pts: 1 },
  { emoji: '⭐', pts: 3 },
  { emoji: '👑', pts: 2 },
  { emoji: '🧁', pts: 1 }
];

export function mountPeekabooPop(container, { sound, onScoreChange }) {
  container.innerHTML = `
    <div class="peekaboo-layout">
      <div class="peekaboo-top">
        <span class="peekaboo-timer">⏱️ 45s</span>
        <span class="sorter-hint">Tap the friends popping out of the mushrooms! 🍄</span>
      </div>
      <div class="peekaboo-grid"></div>
      <div class="game-overlay-card" hidden>
        <div class="overlay-emoji">🎉🦄⭐</div>
        <h3>Super Tapper!</h3>
        <p class="overlay-stats"></p>
        <button type="button" class="pill-btn primary-btn replay-btn">Play Again!</button>
      </div>
    </div>
  `;

  const gridEl = container.querySelector('.peekaboo-grid');
  const timerEl = container.querySelector('.peekaboo-timer');
  const overlay = container.querySelector('.game-overlay-card');
  const overlayStats = container.querySelector('.overlay-stats');
  const replayBtn = container.querySelector('.replay-btn');

  let holes = [];
  let score = 0;
  let timeLeft = 45;
  let spawnTimer = null;
  let clockTimer = null;
  let hideTimers = new Map();

  for (let i = 0; i < 9; i++) {
    const hole = document.createElement('button');
    hole.type = 'button';
    hole.className = 'peek-hole';
    hole.setAttribute('aria-label', `Mushroom hole ${i + 1}`);
    hole.innerHTML = `
      <span class="peek-critter" aria-hidden="true"></span>
      <span class="peek-mound" aria-hidden="true">🍄</span>
    `;
    hole.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      tapHole(i);
    });
    gridEl.appendChild(hole);
    holes.push({ el: hole, critterEl: hole.querySelector('.peek-critter'), active: null });
  }

  function clearAllTimers() {
    clearInterval(spawnTimer);
    clearInterval(clockTimer);
    hideTimers.forEach((t) => clearTimeout(t));
    hideTimers.clear();
  }

  function popOne() {
    const free = holes.map((h, i) => (h.active ? -1 : i)).filter((i) => i >= 0);
    if (free.length === 0) return;

    const idx = free[Math.floor(Math.random() * free.length)];
    const critter = CRITTERS[Math.floor(Math.random() * CRITTERS.length)];
    const h = holes[idx];
    h.active = critter;
    h.critterEl.textContent = critter.emoji;
    h.el.classList.add('up');

    const t = setTimeout(() => {
      if (h.active === critter) {
        h.active = null;
        h.el.classList.remove('up');
      }
    }, 1550);
    hideTimers.set(idx, t);
  }

  function tapHole(idx) {
    const h = holes[idx];
    if (!h.active) return;

    const pts = h.active.pts;
    h.active = null;
    h.el.classList.remove('up');
    h.el.classList.add('bonked');
    setTimeout(() => h.el.classList.remove('bonked'), 260);

    score += pts;
    onScoreChange(`⭐ ${score}`);
    if (pts >= 3) sound.playSparkle();
    else sound.playFill(score);
  }

  function startRound() {
    clearAllTimers();
    score = 0;
    timeLeft = 45;
    overlay.hidden = true;
    holes.forEach((h) => {
      h.active = null;
      h.el.classList.remove('up', 'bonked');
    });
    onScoreChange('⭐ 0');
    timerEl.textContent = `⏱️ ${timeLeft}s`;

    popOne();
    spawnTimer = setInterval(popOne, 760);
    clockTimer = setInterval(() => {
      timeLeft -= 1;
      timerEl.textContent = `⏱️ ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearAllTimers();
        holes.forEach((h) => { h.active = null; h.el.classList.remove('up'); });
        overlayStats.textContent = `You tapped ${score} sparkly stars!`;
        overlay.hidden = false;
        sound.playFanfare();
        launchConfetti();
        showToast(`🎉 Super Tapper! ${score} ⭐`);
      }
    }, 1000);
  }

  replayBtn.addEventListener('click', () => {
    sound.playSparkle();
    startRound();
  });

  startRound();

  return {
    restart() {
      sound.playSparkle();
      startRound();
    },
    destroy() {
      clearAllTimers();
    }
  };
}
