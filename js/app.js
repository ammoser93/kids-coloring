import { COLORING_PAGES } from './pages.js';
import { PALETTE } from './palette.js';
import { ColoringEngine } from './canvasEngine.js';
import { sound } from './sound.js';
import { BUILD_INFO } from './version.js';

const homeView = document.getElementById('homeView');
const studioView = document.getElementById('studioView');
const pageGrid = document.getElementById('pageGrid');

const paintCanvas = document.getElementById('paintCanvas');
const lineCanvas = document.getElementById('lineCanvas');
const canvasFrame = document.getElementById('canvasFrame');
const fxLayer = document.getElementById('fxLayer');

const paletteContainer = document.getElementById('paletteContainer');
const activeColorSwatch = document.getElementById('activeColorSwatch');
const activeColorName = document.getElementById('activeColorName');

const backBtn = document.getElementById('backBtn');
const undoBtn = document.getElementById('undoBtn');
const redoBtn = document.getElementById('redoBtn');
const clearBtn = document.getElementById('clearBtn');
const soundBtns = document.querySelectorAll('.sound-btn');

const colorMenuBtn = document.getElementById('colorMenuBtn');
const colorPopover = document.getElementById('colorPopover');
const closeColorBtn = document.getElementById('closeColorBtn');

const optionsMenuBtn = document.getElementById('optionsMenuBtn');
const optionsPopover = document.getElementById('optionsPopover');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const fullscreenLabel = document.getElementById('fullscreenLabel');
const popoverScrim = document.getElementById('popoverScrim');

const clearModal = document.getElementById('clearModal');
const cancelClearBtn = document.getElementById('cancelClearBtn');
const confirmClearBtn = document.getElementById('confirmClearBtn');

const versionFooter = document.getElementById('versionFooter');
const refreshAppBtn = document.getElementById('refreshAppBtn');
const refreshBtnLabel = document.getElementById('refreshBtnLabel');

const engine = new ColoringEngine(paintCanvas, lineCanvas);

let activeColor = PALETTE[0];
let fillPitchCounter = 0;

// --- Service Worker Registration (Offline PWA + Auto-Update) ---
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloadingForUpdate = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloadingForUpdate) return;
    reloadingForUpdate = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  });
}

// --- Home Footer: Build Version + One-Tap Online Update ---
function renderVersionFooter() {
  if (!versionFooter) return;
  versionFooter.textContent = `${BUILD_INFO.version} • ${BUILD_INFO.updatedAt}`;
}

if (refreshAppBtn) {
  refreshAppBtn.addEventListener('click', async () => {
    refreshAppBtn.disabled = true;
    refreshBtnLabel.textContent = 'Updating...';

    // Check connectivity first so we never wipe offline cache when offline
    try {
      const probe = await fetch(`./js/version.js?t=${Date.now()}`, { cache: 'no-store' });
      if (!probe.ok) throw new Error('Offline');
    } catch {
      refreshBtnLabel.textContent = 'Offline';
      setTimeout(() => {
        refreshBtnLabel.textContent = 'Update';
        refreshAppBtn.disabled = false;
      }, 2000);
      return;
    }

    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {
      // Proceed to reload even if cache cleanup partially fails
    }

    window.location.reload();
  });
}

// --- Best-effort Landscape Lock + Fullscreen (works on Android Chrome / installed Android PWA) ---
function tryLockLandscape() {
  if (screen.orientation && typeof screen.orientation.lock === 'function') {
    screen.orientation.lock('landscape').catch(() => {});
  }
}

const canFullscreen = Boolean(document.documentElement.requestFullscreen);
if (canFullscreen) {
  fullscreenBtn.hidden = false;
}

function syncFullscreenUI() {
  if (!canFullscreen) return;
  fullscreenLabel.textContent = document.fullscreenElement ? 'Exit Full Screen' : 'Full Screen';
}

fullscreenBtn.addEventListener('click', async () => {
  closePopovers();
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      tryLockLandscape();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    // Ignore on browsers that disallow programmatic fullscreen
  }
  syncFullscreenUI();
});

document.addEventListener('fullscreenchange', syncFullscreenUI);

// --- Floating Clickable Menus (Colors & Options) ---
function closePopovers() {
  colorPopover.hidden = true;
  optionsPopover.hidden = true;
  popoverScrim.hidden = true;
  colorMenuBtn.setAttribute('aria-expanded', 'false');
  optionsMenuBtn.setAttribute('aria-expanded', 'false');
}

function toggleColorMenu() {
  const willOpen = colorPopover.hidden;
  closePopovers();
  if (willOpen) {
    colorPopover.hidden = false;
    popoverScrim.hidden = false;
    colorMenuBtn.setAttribute('aria-expanded', 'true');
    sound.playPick(2);
  }
}

function toggleOptionsMenu() {
  const willOpen = optionsPopover.hidden;
  closePopovers();
  if (willOpen) {
    optionsPopover.hidden = false;
    popoverScrim.hidden = false;
    optionsMenuBtn.setAttribute('aria-expanded', 'true');
    sound.playPick(1);
  }
}

colorMenuBtn.addEventListener('click', toggleColorMenu);
closeColorBtn.addEventListener('click', closePopovers);
optionsMenuBtn.addEventListener('click', toggleOptionsMenu);
popoverScrim.addEventListener('click', closePopovers);

// --- Sound Toggle UI ---
function syncSoundUI() {
  const icon = sound.muted ? '🔇' : '🔊';
  soundBtns.forEach((btn) => {
    const span = btn.querySelector('.sound-icon');
    if (span) span.textContent = icon;
    const label = btn.querySelector('.sound-label');
    if (label) label.textContent = sound.muted ? 'Sound Off' : 'Sound On';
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

// --- Build Clickable Color Palette Grid ---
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

    btn.addEventListener('click', () => {
      activeColor = swatch;
      updateSelectedColorUI();
      sound.playPick(index);
      closePopovers();
    });

    paletteContainer.appendChild(btn);
  });
  updateSelectedColorUI();
}

function updateSelectedColorUI() {
  activeColorSwatch.style.background = activeColor.hex;
  activeColorName.textContent = activeColor.name;

  const buttons = paletteContainer.querySelectorAll('.color-btn');
  buttons.forEach((btn, i) => {
    const selected = PALETTE[i].hex === activeColor.hex;
    btn.classList.toggle('selected', selected);
    btn.setAttribute('aria-checked', String(selected));
  });
}

// --- Navigation between Home and Studio ---
async function openPage(page) {
  closePopovers();
  homeView.hidden = true;
  studioView.hidden = false;
  tryLockLandscape();
  sound.playSparkle();
  await engine.loadSvgPage(page.svg);
}

function showHome() {
  closePopovers();
  studioView.hidden = true;
  homeView.hidden = false;
  sound.playPick(2);
}

backBtn.addEventListener('click', showHome);

// --- Undo / Redo / Clear ---
engine.onHistoryChange = ({ canUndo, canRedo }) => {
  undoBtn.disabled = !canUndo;
  redoBtn.hidden = !canRedo;
};

undoBtn.addEventListener('click', () => {
  closePopovers();
  if (engine.undo()) sound.playUndo();
});

redoBtn.addEventListener('click', () => {
  closePopovers();
  if (engine.redo()) sound.playPick(4);
});

clearBtn.addEventListener('click', () => {
  closePopovers();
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
  closePopovers();
  const pt = engine.clientToCanvas(e.clientX, e.clientY);
  const filled = engine.fillAt(pt.x, pt.y, activeColor.hex);
  if (filled) {
    sound.playFill(fillPitchCounter++);
    spawnSparkles(e.clientX, e.clientY, activeColor.hex);
  }
});

// --- Boot ---
renderVersionFooter();
syncSoundUI();
syncFullscreenUI();
renderPageGrid();
renderPalette();
