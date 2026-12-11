import { launchConfetti, showToast } from '../celebration.js';

// Unicorn Memory Match (Easy 2x3 & Big Kid 3x4)
const CARD_ICONS = [
  { id: 'unicorn', emoji: '🦄', bg: '#ffe3f3' },
  { id: 'crown', emoji: '👑', bg: '#fff3c4' },
  { id: 'castle', emoji: '🏰', bg: '#ede2ff' },
  { id: 'rainbow', emoji: '🌈', bg: '#dff5ff' },
  { id: 'butterfly', emoji: '🦋', bg: '#d8f8ee' },
  { id: 'cupcake', emoji: '🧁', bg: '#ffe7dc' }
];

export function mountMemoryMatch(container, { sound, onScoreChange }) {
  let pairCount = 3; // 3 pairs = 2x3 Easy, 6 pairs = 3x4 Big Kid
  let flipped = [];
  let matched = 0;
  let locked = false;
  let flipTimer = null;

  container.innerHTML = `
    <div class="memory-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-pairs="3">🌟 Easy (6)</button>
        <button type="button" class="mini-pill" data-pairs="6">🦄 Big Kid (12)</button>
      </div>
      <div class="memory-grid" data-pairs="3"></div>
    </div>
  `;

  const grid = container.querySelector('.memory-grid');

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildBoard() {
    clearTimeout(flipTimer);
    flipped = [];
    matched = 0;
    locked = false;
    onScoreChange(`⭐ 0 / ${pairCount}`);

    grid.dataset.pairs = String(pairCount);
    grid.innerHTML = '';

    const chosen = shuffle(CARD_ICONS).slice(0, pairCount);
    const deck = shuffle([...chosen, ...chosen]);

    deck.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mem-card';
      btn.dataset.id = card.id;
      btn.setAttribute('aria-label', 'Flip card');
      btn.innerHTML = `
        <span class="mem-card-inner">
          <span class="mem-face mem-back">✨</span>
          <span class="mem-face mem-front" style="background:${card.bg}">${card.emoji}</span>
        </span>
      `;
      btn.addEventListener('click', () => handleFlip(btn, idx));
      grid.appendChild(btn);
    });
  }

  function handleFlip(btn, idx) {
    if (locked || btn.classList.contains('flipped') || btn.classList.contains('matched')) return;

    btn.classList.add('flipped');
    sound.playPick(idx);
    flipped.push(btn);

    if (flipped.length === 2) {
      locked = true;
      const [first, second] = flipped;
      if (first.dataset.id === second.dataset.id) {
        flipTimer = setTimeout(() => {
          first.classList.add('matched');
          second.classList.add('matched');
          matched += 1;
          onScoreChange(`⭐ ${matched} / ${pairCount}`);
          sound.playSparkle();
          flipped = [];
          locked = false;

          if (matched === pairCount) {
            setTimeout(() => {
              sound.playFanfare();
              launchConfetti();
              showToast('🎉 You matched them all!');
            }, 220);
          }
        }, 320);
      } else {
        flipTimer = setTimeout(() => {
          first.classList.remove('flipped');
          second.classList.remove('flipped');
          sound.playGentleBoop();
          flipped = [];
          locked = false;
        }, 780);
      }
    }
  }

  container.querySelectorAll('.mini-pill[data-pairs]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pairCount = Number(btn.dataset.pairs);
      container.querySelectorAll('.mini-pill[data-pairs]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(2);
      buildBoard();
    });
  });

  buildBoard();

  return {
    restart() {
      sound.playSparkle();
      buildBoard();
    },
    destroy() {
      clearTimeout(flipTimer);
    }
  };
}
