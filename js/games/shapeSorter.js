import { launchConfetti, showToast } from '../celebration.js';

// Magic Shape Sorter (supports both touch drag-and-snap AND tap-to-match!)
const SHAPES = [
  { id: 'star', name: 'Star', color: '#ffd43b', path: 'M 50 8 L 62 36 L 92 40 L 69 60 L 76 90 L 50 74 L 24 90 L 31 60 L 8 40 L 38 36 Z' },
  { id: 'heart', name: 'Heart', color: '#ff5ca8', path: 'M 14 40 C 14 16 44 12 50 32 C 56 12 86 16 86 40 C 86 68 50 90 50 90 C 50 90 14 68 14 40 Z' },
  { id: 'crown', name: 'Crown', color: '#9b6dff', path: 'M 14 78 L 8 28 L 34 50 L 50 18 L 66 50 L 92 28 L 86 78 Z' },
  { id: 'diamond', name: 'Diamond', color: '#54c6ff', path: 'M 50 8 L 88 50 L 50 92 L 12 50 Z' },
  { id: 'circle', name: 'Circle', color: '#2ed573', path: 'M 50 10 A 40 40 0 1 0 50 90 A 40 40 0 1 0 50 10 Z' },
  { id: 'moon', name: 'Moon', color: '#ffa502', path: 'M 64 12 C 34 14 14 38 18 66 C 22 86 52 96 78 82 C 50 82 36 58 44 34 C 48 22 56 16 64 12 Z' },
  { id: 'triangle', name: 'Triangle', color: '#ff7f50', path: 'M 50 12 L 90 84 L 10 84 Z' },
  { id: 'hexagon', name: 'Gem', color: '#1dd1a1', path: 'M 28 14 L 72 14 L 92 50 L 72 86 L 28 86 L 8 50 Z' }
];

function shapeSvg(shape, filled) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="${shape.path}"
      fill="${filled ? shape.color : 'rgba(155, 109, 255, 0.12)'}"
      stroke="${filled ? '#ffffff' : '#9b6dff'}"
      stroke-width="${filled ? 5 : 4}"
      stroke-dasharray="${filled ? 'none' : '8 6'}"
      stroke-linejoin="round"
      stroke-linecap="round"
    />
  </svg>`;
}

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function mountShapeSorter(container, { sound, onScoreChange }) {
  let stars = 0;
  let roundShapes = [];
  let placed = new Set();
  let selectedId = null;
  let dragGhost = null;
  let dragShapeId = null;
  let nextTimer = null;

  container.innerHTML = `
    <div class="sorter-layout">
      <div class="sorter-hint">Drag or tap each shape to its matching spot! ✨</div>
      <div class="sorter-slots"></div>
      <div class="sorter-tray"></div>
    </div>
  `;

  const slotsEl = container.querySelector('.sorter-slots');
  const trayEl = container.querySelector('.sorter-tray');

  function startRound() {
    clearTimeout(nextTimer);
    placed = new Set();
    selectedId = null;
    roundShapes = shuffle(SHAPES).slice(0, 4);
    renderRound();
  }

  function renderRound() {
    slotsEl.innerHTML = '';
    trayEl.innerHTML = '';

    roundShapes.forEach((sh) => {
      const isDone = placed.has(sh.id);
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = `sorter-slot${isDone ? ' filled' : ''}`;
      slot.dataset.id = sh.id;
      slot.setAttribute('aria-label', `${sh.name} spot`);
      slot.innerHTML = shapeSvg(sh, isDone);

      slot.addEventListener('click', () => {
        if (!selectedId || placed.has(sh.id)) return;
        attemptPlace(selectedId, sh.id);
      });
      slotsEl.appendChild(slot);
    });

    const trayOrder = shuffle(roundShapes);
    trayOrder.forEach((sh) => {
      const token = document.createElement('button');
      token.type = 'button';
      token.className = `sorter-token${placed.has(sh.id) ? ' used' : ''}${selectedId === sh.id ? ' selected' : ''}`;
      token.dataset.id = sh.id;
      token.setAttribute('aria-label', sh.name);
      token.innerHTML = `${shapeSvg(sh, true)}<span class="token-name">${sh.name}</span>`;

      token.addEventListener('pointerdown', (e) => {
        if (placed.has(sh.id)) return;
        e.preventDefault();
        selectedId = sh.id;
        trayEl.querySelectorAll('.sorter-token').forEach((t) => t.classList.toggle('selected', t.dataset.id === sh.id));
        sound.playPick(2);

        dragShapeId = sh.id;
        createDragGhost(sh, e.clientX, e.clientY);
        window.addEventListener('pointermove', onDragMove);
        window.addEventListener('pointerup', onDragEnd);
        window.addEventListener('pointercancel', onDragEnd);
      });

      trayEl.appendChild(token);
    });
  }

  function createDragGhost(shape, x, y) {
    removeDragGhost();
    dragGhost = document.createElement('div');
    dragGhost.className = 'sorter-ghost';
    dragGhost.innerHTML = shapeSvg(shape, true);
    dragGhost.style.left = `${x}px`;
    dragGhost.style.top = `${y}px`;
    document.body.appendChild(dragGhost);
  }

  function removeDragGhost() {
    if (dragGhost) {
      dragGhost.remove();
      dragGhost = null;
    }
  }

  function onDragMove(e) {
    if (!dragGhost) return;
    dragGhost.style.left = `${e.clientX}px`;
    dragGhost.style.top = `${e.clientY}px`;
  }

  function onDragEnd(e) {
    window.removeEventListener('pointermove', onDragMove);
    window.removeEventListener('pointerup', onDragEnd);
    window.removeEventListener('pointercancel', onDragEnd);

    const dragged = dragShapeId;
    dragShapeId = null;
    removeDragGhost();
    if (!dragged) return;

    // Check if dropped near any matching slot (generous 24px magnet padding)
    const slots = slotsEl.querySelectorAll('.sorter-slot');
    for (const slot of slots) {
      const rect = slot.getBoundingClientRect();
      const pad = 24;
      if (
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad
      ) {
        attemptPlace(dragged, slot.dataset.id);
        return;
      }
    }
  }

  function attemptPlace(tokenId, slotId) {
    if (tokenId === slotId) {
      placed.add(slotId);
      selectedId = null;
      stars += 1;
      onScoreChange(`⭐ ${stars}`);
      sound.playSparkle();

      const slot = slotsEl.querySelector(`.sorter-slot[data-id="${slotId}"]`);
      const sh = roundShapes.find((s) => s.id === slotId);
      if (slot && sh) {
        slot.classList.add('filled');
        slot.innerHTML = shapeSvg(sh, true);
      }
      const token = trayEl.querySelector(`.sorter-token[data-id="${tokenId}"]`);
      if (token) token.classList.add('used');

      if (placed.size === roundShapes.length) {
        sound.playFanfare();
        launchConfetti();
        showToast('🌟 Perfect Shapes! Next round!');
        nextTimer = setTimeout(startRound, 1300);
      }
    } else {
      sound.playGentleBoop();
    }
  }

  onScoreChange('⭐ 0');
  startRound();

  return {
    restart() {
      stars = 0;
      onScoreChange('⭐ 0');
      sound.playSparkle();
      startRound();
    },
    destroy() {
      clearTimeout(nextTimer);
      removeDragGhost();
      window.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', onDragEnd);
      window.removeEventListener('pointercancel', onDragEnd);
    }
  };
}
