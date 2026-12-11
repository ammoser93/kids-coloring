import { launchConfetti, showToast } from '../celebration.js';
import { getActiveProfile, listArtworks } from '../storage.js';

// Art Jigsaw Puzzles: 2x2 (4 pieces) & 3x3 (9 pieces) using vibrant built-in art OR your kid's own Gallery paintings!
function createArtDataUrl(kind) {
  const c = document.createElement('canvas');
  c.width = 600;
  c.height = 600;
  const g = c.getContext('2d');

  if (kind === 'unicorn') {
    const bg = g.createLinearGradient(0, 0, 0, 600);
    bg.addColorStop(0, '#bfe8ff');
    bg.addColorStop(0.65, '#ffe3f5');
    bg.addColorStop(1, '#a9f5b9');
    g.fillStyle = bg;
    g.fillRect(0, 0, 600, 600);

    // Rainbow
    const colors = ['#ff5ca8', '#ffa502', '#ffd43b', '#2ed573', '#54c6ff', '#a855f7'];
    colors.forEach((col, i) => {
      g.strokeStyle = col;
      g.lineWidth = 22;
      g.beginPath();
      g.arc(300, 420, 250 - i * 22, Math.PI, 0);
      g.stroke();
    });

    // Meadow hill
    g.fillStyle = '#5be38c';
    g.beginPath();
    g.ellipse(300, 580, 420, 140, 0, 0, Math.PI * 2);
    g.fill();

    // Big cheerful Unicorn + stars
    g.font = '210px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('🦄', 300, 350);
    g.font = '68px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    g.fillText('⭐', 105, 110);
    g.fillText('✨', 495, 120);
    g.fillText('🌸', 120, 515);
    g.fillText('🌸', 480, 515);
  } else if (kind === 'castle') {
    const bg = g.createLinearGradient(0, 0, 0, 600);
    bg.addColorStop(0, '#d8c7ff');
    bg.addColorStop(0.6, '#ffe6f6');
    bg.addColorStop(1, '#98f0b8');
    g.fillStyle = bg;
    g.fillRect(0, 0, 600, 600);

    g.fillStyle = '#ffe066';
    g.beginPath();
    g.arc(490, 105, 58, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#6ce09a';
    g.fillRect(0, 440, 600, 160);

    g.font = '240px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('🏰', 300, 310);
    g.font = '82px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    g.fillText('👸', 140, 490);
    g.fillText('🦋', 475, 290);
    g.fillText('🌈', 130, 120);
  } else {
    const bg = g.createLinearGradient(0, 0, 0, 600);
    bg.addColorStop(0, '#2a1859');
    bg.addColorStop(1, '#5c2d91');
    g.fillStyle = bg;
    g.fillRect(0, 0, 600, 600);

    g.font = '210px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('🧜‍♀️', 300, 340);
    g.font = '76px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    g.fillText('🌙', 110, 110);
    g.fillText('⭐', 490, 120);
    g.fillText('💎', 120, 490);
    g.fillText('👑', 485, 485);
  }

  return c.toDataURL('image/png');
}

export function mountArtPuzzle(container, { sound, onScoreChange }) {
  let gridN = 2; // 2x2 Easy, 3x3 Big Kid
  let pictures = [
    { id: 'unicorn', label: '🦄 Unicorn', url: createArtDataUrl('unicorn') },
    { id: 'castle', label: '🏰 Castle', url: createArtDataUrl('castle') },
    { id: 'mermaid', label: '🧜‍♀️ Magic', url: createArtDataUrl('mermaid') }
  ];
  let currentPicIdx = 0;
  let order = [];
  let selectedPos = null;
  let solvedCount = 0;
  let peeking = false;

  container.innerHTML = `
    <div class="puzzle-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-n="2">🌟 Easy (4)</button>
        <button type="button" class="mini-pill" data-n="3">🧩 Big Kid (9)</button>
        <button type="button" class="mini-pill pic-next-btn">🖼️ Next Picture</button>
        <button type="button" class="mini-pill peek-btn">👀 Peek</button>
      </div>
      <div class="puzzle-stage">
        <div class="puzzle-board"></div>
        <img class="puzzle-peek-img" alt="Full picture preview" hidden />
      </div>
    </div>
  `;

  const boardEl = container.querySelector('.puzzle-board');
  const peekImg = container.querySelector('.puzzle-peek-img');
  const nextPicBtn = container.querySelector('.pic-next-btn');
  const peekBtn = container.querySelector('.peek-btn');

  function makeShuffledOrder(total) {
    const arr = Array.from({ length: total }, (_, i) => i);
    for (let tries = 0; tries < 10; tries++) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      if (arr.some((v, idx) => v !== idx)) break;
    }
    return arr;
  }

  function startPuzzle() {
    selectedPos = null;
    peeking = false;
    peekImg.hidden = true;
    const pic = pictures[currentPicIdx];
    peekImg.src = pic.url;
    order = makeShuffledOrder(gridN * gridN);
    renderBoard();
    onScoreChange(`🧩 ${solvedCount}`);
  }

  function renderBoard() {
    const pic = pictures[currentPicIdx];
    boardEl.style.setProperty('--n', String(gridN));
    boardEl.innerHTML = '';

    order.forEach((pieceIdx, pos) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isRight = pieceIdx === pos;
      btn.className = `puzzle-tile${isRight ? ' correct' : ''}${selectedPos === pos ? ' selected' : ''}`;
      btn.setAttribute('aria-label', `Puzzle piece ${pos + 1}`);

      const srcCol = pieceIdx % gridN;
      const srcRow = Math.floor(pieceIdx / gridN);
      const posX = gridN > 1 ? (srcCol / (gridN - 1)) * 100 : 0;
      const posY = gridN > 1 ? (srcRow / (gridN - 1)) * 100 : 0;

      btn.style.backgroundImage = `url("${pic.url}")`;
      btn.style.backgroundSize = `${gridN * 100}% ${gridN * 100}%`;
      btn.style.backgroundPosition = `${posX}% ${posY}%`;

      btn.addEventListener('click', () => tapTile(pos));
      boardEl.appendChild(btn);
    });
  }

  function tapTile(pos) {
    if (selectedPos === null) {
      selectedPos = pos;
      sound.playPick(2);
      renderBoard();
      return;
    }

    if (selectedPos === pos) {
      selectedPos = null;
      renderBoard();
      return;
    }

    // Swap pieces!
    [order[selectedPos], order[pos]] = [order[pos], order[selectedPos]];
    selectedPos = null;
    sound.playFill(pos);
    renderBoard();

    if (order.every((v, idx) => v === idx)) {
      solvedCount += 1;
      onScoreChange(`🧩 ${solvedCount}`);
      sound.playFanfare();
      launchConfetti();
      showToast('🎉 Puzzle Complete! Great job!');
    }
  }

  // Load any saved paintings from the active kid's Gallery as bonus puzzles!
  (async () => {
    const profile = getActiveProfile();
    const saved = await listArtworks(profile.id);
    if (saved.length > 0) {
      saved.slice(0, 4).forEach((art) => {
        pictures.push({ id: art.id, label: `${art.emoji} ${art.title}`, url: art.dataUrl });
      });
    }
  })();

  container.querySelectorAll('.mini-pill[data-n]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gridN = Number(btn.dataset.n);
      container.querySelectorAll('.mini-pill[data-n]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
      startPuzzle();
    });
  });

  nextPicBtn.addEventListener('click', () => {
    currentPicIdx = (currentPicIdx + 1) % pictures.length;
    sound.playPick(4);
    startPuzzle();
  });

  peekBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    peeking = !peeking;
    peekImg.hidden = !peeking;
    sound.playPick(1);
  });

  peekImg.addEventListener('click', () => {
    peeking = false;
    peekImg.hidden = true;
  });

  startPuzzle();

  return {
    restart() {
      sound.playSparkle();
      startPuzzle();
    },
    destroy() {}
  };
}
