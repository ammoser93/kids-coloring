import { COLORING_PAGES } from './pages.js';
import { PALETTE } from './palette.js';
import { ColoringEngine } from './canvasEngine.js';
import { sound } from './sound.js';

const homeView = document.getElementById('homeView');
const studioView = document.getElementById('studioView');
const pageGrid = document.getElementById('pageGrid');
const currentPageTitle = document.getElementById('currentPageTitle');

const paintCanvas = document.getElementById('paintCanvas');
const lineCanvas = document.getElementById('lineCanvas');
const canvasFrame = document.getElementById('canvasFrame');
const fxLayer = document.getElementById('fxLayer');

const paletteContainer = document.getElementById('paletteContainer');
const activeColorSwatch = document.getElementById('activeColorSwatch');

const backBtn = document.getElementById('backBtn');
const undoBtn = document.getElementById('undoBtn');
const redoBtn = document.getElementById('redoBtn');
const clearBtn = document.getElementById('clearBtn');
const soundBtns = document.querySelectorAll('.sound-btn');

const clearModal = document.getElementById('clearModal');
const cancelClearBtn = document.getElementById('cancelClearBtn');
const confirmClearBtn = document.getElementById('confirmClearBtn');

const engine = new ColoringEngine(paintCanvas, lineCanvas);

let activeColor = PALETTE[0].hex;
let fillPitchCounter = 0;

// --- Service Worker Registration (Offline PWA) ---
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// --- Sound Toggle UI ---
function syncSoundUI() {
  const icon = sound.muted ? '🔇' : '🔊';
  soundBtns.forEach((btn) => {
    const span = btn.querySelector('.sound-icon');
    if (span) span.textContent = icon;
    btn.setAttribute('aria-pressed', String(sound.muted));
  });
}

soundBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.toggleMute();
    syncSoundUI();
  });
});

// --- Build Home Page Grid ---
function renderPageGrid() {
  pageGrid.innerHTML = '';
  COLORING_PAGES.forEach((page) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'page-card';
    card.style.setProperty('--card-accent', page.accent);
    card.setAttribute('role', 'listitem');
    card.innerHTML = `
      <div class="page-thumb">${page.svg}</div>
      <div class="page-card-label">
        <span aria-hidden="true">${page.emoji}</span>
        <span>${page.title}</span>
      </div>
    `;
    card.addEventListener('click', () => openPage(page));
    pageGrid.appendChild(card);
  });
}

// --- Build Color Palette ---
function renderPalette() {
  paletteContainer.innerHTML = '';
  PALETTE.forEach((swatch, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-btn';
    btn.style.setProperty('--swatch', swatch.hex);
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-label', swatch.name);
    btn.title = swatch.name;
    if (swatch.light) btn.dataset.light = 'true';

    const isSelected = swatch.hex === activeColor;
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-checked', String(isSelected));

    btn.addEventListener('click', () => {
      activeColor = swatch.hex;
      updateSelectedColorUI();
      sound.playPick(index);
    });

    paletteContainer.appendChild(btn);
  });
  updateSelectedColorUI();
}

function updateSelectedColorUI() {
  activeColorSwatch.style.background = activeColor;
  const buttons = paletteContainer.querySelectorAll('.color-btn');
  buttons.forEach((btn, i) => {
    const selected = PALETTE[i].hex === activeColor;
    btn.classList.toggle('selected', selected);
    btn.setAttribute('aria-checked', String(selected));
  });
}

// --- Navigation between Home and Studio ---
async function openPage(page) {
  currentPageTitle.textContent = `${page.emoji} ${page.title}`;
  homeView.hidden = true;
  studioView.hidden = false;
  sound.playSparkle();
  await engine.loadSvgPage(page.svg);
}

function showHome() {
  studioView.hidden = true;
  homeView.hidden = false;
  sound.playPick(2);
}

backBtn.addEventListener('click', showHome);

// --- Undo / Redo / Clear ---
engine.onHistoryChange = ({ canUndo, canRedo }) => {
  undoBtn.disabled = !canUndo;
  redoBtn.disabled = !canRedo;
};

undoBtn.addEventListener('click', () => {
  if (engine.undo()) sound.playUndo();
});

redoBtn.addEventListener('click', () => {
  if (engine.redo()) sound.playPick(4);
});

clearBtn.addEventListener('click', () => {
  clearModal.hidden = false;
  sound.playPick(1);
});

cancelClearBtn.addEventListener('click', () => {
  clearModal.hidden = true;
  sound.playPick(0);
});

confirmClearBtn.addEventListener('click', () => {
  clearModal.hidden = true;
  engine.clear();
  sound.playSparkle();
});

clearModal.addEventListener('click', (e) => {
  if (e.target === clearModal) clearModal.hidden = true;
});

// --- Tap-to-Fill & Sparkle Burst ---
function spawnSparkles(clientX, clientY, colorHex) {
  const rect = canvasFrame.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const burstColor = colorHex.toLowerCase() === '#ffffff' ? '#ffd43b' : colorHex;

  const count = 8;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'sparkle-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 28 + Math.random() * 32;
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    star.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    star.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z" fill="${burstColor}" stroke="#ffffff" stroke-width="1.5"/></svg>`;
    fxLayer.appendChild(star);
    star.addEventListener('animationend', () => star.remove(), { once: true });
  }
}

paintCanvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const pt = engine.clientToCanvas(e.clientX, e.clientY);
  const filled = engine.fillAt(pt.x, pt.y, activeColor);
  if (filled) {
    sound.playFill(fillPitchCounter++);
    spawnSparkles(e.clientX, e.clientY, activeColor);
  }
});

// --- Boot ---
syncSoundUI();
renderPageGrid();
renderPalette();
