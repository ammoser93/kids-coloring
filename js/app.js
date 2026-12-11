import { COLORING_PAGES, COLORING_THEMES } from './pages.js';
import { COLOR_BY_NUMBER_PAGES } from './colorByNumber.js';
import { PALETTE, GLITTER_PALETTE, PATTERN_PALETTE, NEON_PALETTE, STICKERS } from './palette.js';
import { ColoringEngine } from './canvasEngine.js';
import { sound } from './sound.js';
import { BUILD_INFO } from './version.js';
import { launchConfetti, showToast } from './celebration.js';
import { MINI_GAMES, GAME_CATEGORIES } from './games/index.js';
import {
  PROFILE_AVATARS,
  getProfiles,
  getActiveProfile,
  setActiveProfileId,
  addOrUpdateProfile,
  deleteProfile,
  saveDraft,
  loadDraft,
  deleteDraft,
  saveArtwork,
  listArtworks,
  deleteArtwork
} from './storage.js';

// --- DOM References ---
const hubView = document.getElementById('hubView');
const homeView = document.getElementById('homeView');
const studioView = document.getElementById('studioView');
const gamesHomeView = document.getElementById('gamesHomeView');
const gamePlayView = document.getElementById('gamePlayView');

const launchColoringBtn = document.getElementById('launchColoringBtn');
const launchGamesBtn = document.getElementById('launchGamesBtn');
const coloringToHubBtn = document.getElementById('coloringToHubBtn');
const gamesToHubBtn = document.getElementById('gamesToHubBtn');

const gameCategoryTabs = document.getElementById('gameCategoryTabs');
const gamesGrid = document.getElementById('gamesGrid');
const gameBackBtn = document.getElementById('gameBackBtn');
const gameRestartBtn = document.getElementById('gameRestartBtn');
const activeGameTitle = document.getElementById('activeGameTitle');
const activeGameScore = document.getElementById('activeGameScore');
const gameStage = document.getElementById('gameStage');

const pageGrid = document.getElementById('pageGrid');
const themeShelf = document.getElementById('themeShelf');
const coloringScrollBody = document.getElementById('coloringScrollBody');
const modeTabs = document.querySelectorAll('.mode-tab');

const profileTriggers = document.querySelectorAll('.profile-trigger');
const profileAvatarEls = document.querySelectorAll('.profile-avatar-text');
const profileNameEls = document.querySelectorAll('.profile-name-text');

const paintCanvas = document.getElementById('paintCanvas');
const lineCanvas = document.getElementById('lineCanvas');
const overlayCanvas = document.getElementById('overlayCanvas');
const canvasFrame = document.getElementById('canvasFrame');
const fxLayer = document.getElementById('fxLayer');

const backBtn = document.getElementById('backBtn');
const undoBtn = document.getElementById('undoBtn');
const redoBtn = document.getElementById('redoBtn');
const celebrateBtn = document.getElementById('celebrateBtn');
const optionsMenuBtn = document.getElementById('optionsMenuBtn');
const optionsPopover = document.getElementById('optionsPopover');
const saveGalleryBtn = document.getElementById('saveGalleryBtn');
const printBtn = document.getElementById('printBtn');
const clearBtn = document.getElementById('clearBtn');
const soundBtns = document.querySelectorAll('.sound-btn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const fullscreenLabel = document.getElementById('fullscreenLabel');

const toolFabWrap = document.getElementById('toolFabWrap');
const toolMenuBtn = document.getElementById('toolMenuBtn');
const activeToolEmoji = document.getElementById('activeToolEmoji');
const stayLinesBadge = document.getElementById('stayLinesBadge');
const toolPopover = document.getElementById('toolPopover');
const closeToolBtn = document.getElementById('closeToolBtn');
const activeToolTitle = document.getElementById('activeToolTitle');
const toolGrid = document.getElementById('toolGrid');
const sizeRow = document.getElementById('sizeRow');
const sizePills = document.getElementById('sizePills');
const stayLinesRow = document.getElementById('stayLinesRow');
const stayLinesCheckbox = document.getElementById('stayLinesCheckbox');
const symmetryRow = document.getElementById('symmetryRow');
const symmetryPills = document.getElementById('symmetryPills');
const stickerSection = document.getElementById('stickerSection');
const stickerGrid = document.getElementById('stickerGrid');

const colorFabWrap = document.getElementById('colorFabWrap');
const colorMenuBtn = document.getElementById('colorMenuBtn');
const colorPopover = document.getElementById('colorPopover');
const closeColorBtn = document.getElementById('closeColorBtn');
const activeColorSwatch = document.getElementById('activeColorSwatch');
const activeColorName = document.getElementById('activeColorName');
const swatchTabs = document.getElementById('swatchTabs');
const paletteContainer = document.getElementById('paletteContainer');

const cbnBar = document.getElementById('cbnBar');
const popoverScrim = document.getElementById('popoverScrim');

const clearModal = document.getElementById('clearModal');
const cancelClearBtn = document.getElementById('cancelClearBtn');
const confirmClearBtn = document.getElementById('confirmClearBtn');

const profileModal = document.getElementById('profileModal');
const profileList = document.getElementById('profileList');
const addProfileForm = document.getElementById('addProfileForm');
const avatarPicker = document.getElementById('avatarPicker');
const newProfileName = document.getElementById('newProfileName');
const closeProfileModalBtn = document.getElementById('closeProfileModalBtn');

const artModal = document.getElementById('artModal');
const artModalTitle = document.getElementById('artModalTitle');
const artModalImg = document.getElementById('artModalImg');
const downloadArtBtn = document.getElementById('downloadArtBtn');
const deleteArtBtn = document.getElementById('deleteArtBtn');
const closeArtModalBtn = document.getElementById('closeArtModalBtn');

const versionFooter = document.getElementById('versionFooter');
const refreshAppBtn = document.getElementById('refreshAppBtn');
const refreshBtnLabel = document.getElementById('refreshBtnLabel');

// --- Engine & App State ---
const engine = new ColoringEngine(paintCanvas, lineCanvas, overlayCanvas);

const STANDARD_TOOLS = [
  { id: 'bucket', name: 'Paint Bucket', emoji: '🪣' },
  { id: 'marker', name: 'Marker', emoji: '🖊️' },
  { id: 'crayon', name: 'Crayon', emoji: '🖍️' },
  { id: 'rainbow', name: 'Rainbow Brush', emoji: '🌈' },
  { id: 'glitter', name: 'Glitter Brush', emoji: '✨' },
  { id: 'sticker', name: 'Stickers', emoji: '⭐' },
  { id: 'eraser', name: 'Eraser', emoji: '🧽' }
];

const GLOW_TOOLS = [
  { id: 'glow', name: 'Neon Glow', emoji: '✨' },
  { id: 'sticker', name: 'Stickers', emoji: '⭐' },
  { id: 'eraser', name: 'Eraser', emoji: '🧽' }
];

let activeHomeTab = 'coloring'; // 'coloring' | 'numbers' | 'draw' | 'gallery'
let activeColoringTheme = 'all';
let activeSession = null; // { mode, id, title, emoji, cbnPage? }

let activeTool = 'bucket';
let brushSize = 'md';
let stayInLines = true;
let glowSymmetry = 1;
let activeSticker = STICKERS[0];

let activeSwatchTab = 'solid'; // 'solid' | 'glitter' | 'pattern'
let activeSwatch = PALETTE[0];
let activeNeonSwatch = NEON_PALETTE[0];
let activeCbnItem = null;

let selectedNewAvatar = PROFILE_AVATARS[0];
let viewingArtwork = null;
let fillPitchCounter = 0;
let autoSaveTimer = null;
let activeGameInstance = null;
let activeGameId = null;
let activeGameCategory = 'all';
let activeGameLoadToken = 0;

// --- Persist & Restore Active Route (survives iOS/Android background PWA eviction!) ---
const ROUTE_KEY = 'sparkle-last-route-v1';

function saveRouteState(viewName) {
  try {
    const payload = {
      view: viewName,
      tab: activeHomeTab,
      colorTheme: activeColoringTheme,
      gameCat: activeGameCategory,
      gameId: viewName === 'gamePlay' ? activeGameId : null,
      session: viewName === 'studio' && activeSession
        ? { mode: activeSession.mode, id: activeSession.id, title: activeSession.title, emoji: activeSession.emoji }
        : null,
      savedAt: Date.now()
    };
    localStorage.setItem(ROUTE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

async function restoreLastRoute() {
  try {
    const raw = localStorage.getItem(ROUTE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    // Only restore recent sessions (within 30 minutes)
    if (!saved || Date.now() - (saved.savedAt || 0) > 30 * 60 * 1000) return false;

    if (saved.tab) {
      activeHomeTab = saved.tab;
      modeTabs.forEach((t) => {
        const isAct = t.dataset.tab === activeHomeTab;
        t.classList.toggle('active', isAct);
        t.setAttribute('aria-selected', String(isAct));
      });
    }
    if (saved.colorTheme && COLORING_THEMES.some((t) => t.id === saved.colorTheme)) {
      activeColoringTheme = saved.colorTheme;
    }
    if (saved.gameCat) {
      activeGameCategory = saved.gameCat;
      renderGameCategoryTabs();
      renderGamesGrid();
    }

    if (saved.view === 'coloringHome') {
      showView(homeView);
      renderHomeContent();
      return true;
    }
    if (saved.view === 'gamesHome') {
      showView(gamesHomeView);
      return true;
    }
    if (saved.view === 'gamePlay' && saved.gameId) {
      const game = MINI_GAMES.find((g) => g.id === saved.gameId);
      if (game) {
        openMiniGame(game);
        return true;
      }
    }
    if (saved.view === 'studio' && saved.session) {
      const s = saved.session;
      if (s.mode === 'coloring') {
        const page = COLORING_PAGES.find((p) => p.id === s.id);
        if (page) { await openColoringPage(page); return true; }
      } else if (s.mode === 'colorByNumber') {
        const page = COLOR_BY_NUMBER_PAGES.find((p) => p.id === s.id);
        if (page) { await openColorByNumberPage(page); return true; }
      } else if (s.mode === 'glow' || s.mode === 'blank') {
        await openBlankStudio(s.mode, s.id, s.title, s.emoji);
        return true;
      }
    }
  } catch {
    // Ignore invalid saved route
  }
  return false;
}

// Immediately flush coloring draft before iOS/Android suspends or evicts the PWA
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    flushAutoSave();
  } else {
    syncViewportHeight();
  }
});
window.addEventListener('pagehide', flushAutoSave);

// --- View Router (Hub <-> Coloring <-> Studio <-> Mini Games <-> Game Player) ---
const ALL_VIEWS = [hubView, homeView, studioView, gamesHomeView, gamePlayView];

function showView(target) {
  if (target !== studioView) {
    closePopovers();
    flushAutoSave();
    studioView.classList.remove('glow-mode');
  }
  if (target !== gamePlayView && activeGameInstance) {
    activeGameInstance.destroy();
    activeGameInstance = null;
    activeGameId = null;
    gameStage.innerHTML = '';
  }
  ALL_VIEWS.forEach((v) => {
    v.hidden = v !== target;
  });

  if (target === hubView) saveRouteState('hub');
  else if (target === homeView) saveRouteState('coloringHome');
  else if (target === gamesHomeView) saveRouteState('gamesHome');
  syncViewportHeight();
}

launchColoringBtn.addEventListener('click', () => {
  sound.playSparkle();
  showView(homeView);
  renderHomeContent();
});

launchGamesBtn.addEventListener('click', () => {
  sound.playSparkle();
  showView(gamesHomeView);
});

coloringToHubBtn.addEventListener('click', () => {
  sound.playPick(1);
  showView(hubView);
});

gamesToHubBtn.addEventListener('click', () => {
  sound.playPick(1);
  showView(hubView);
});

// --- Mini Games Sub-App (Category Pills + Lazy Loading) ---
function renderGameCategoryTabs() {
  gameCategoryTabs.innerHTML = '';
  GAME_CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mode-tab${cat.id === activeGameCategory ? ' active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(cat.id === activeGameCategory));
    btn.innerHTML = `<span aria-hidden="true">${cat.emoji}</span><span>${cat.label}</span>`;
    btn.addEventListener('click', () => {
      activeGameCategory = cat.id;
      renderGameCategoryTabs();
      renderGamesGrid();
      sound.playPick(2);
    });
    gameCategoryTabs.appendChild(btn);
  });
}

function renderGamesGrid() {
  gamesGrid.innerHTML = '';
  const visible = activeGameCategory === 'all'
    ? MINI_GAMES
    : MINI_GAMES.filter((g) => g.category === activeGameCategory);

  visible.forEach((game) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'game-card';
    card.style.background = game.bg;
    card.style.setProperty('--card-accent', game.accent);
    card.setAttribute('role', 'listitem');
    card.innerHTML = `
      <div class="game-card-icon" aria-hidden="true">${game.emoji}</div>
      <h3>${game.title}</h3>
      <p>${game.subtitle}</p>
    `;
    card.addEventListener('click', () => openMiniGame(game));
    gamesGrid.appendChild(card);
  });
}

async function openMiniGame(game) {
  const token = ++activeGameLoadToken;
  activeGameId = game.id;
  showView(gamePlayView);
  saveRouteState('gamePlay');
  activeGameTitle.textContent = `${game.emoji} ${game.title}`;
  activeGameScore.textContent = '⭐ 0';
  tryLockLandscape();
  sound.playSparkle();

  gameStage.innerHTML = '<div class="game-loading">✨ Loading game...</div>';
  try {
    const mountFn = await game.load();
    if (token !== activeGameLoadToken || gamePlayView.hidden) return;
    gameStage.innerHTML = '';
    activeGameInstance = mountFn(gameStage, {
      sound,
      onScoreChange: (label) => {
        activeGameScore.textContent = label;
      }
    });
  } catch {
    if (token === activeGameLoadToken) {
      gameStage.innerHTML = '<div class="game-loading">Oops! Tap 🔄 to try again.</div>';
    }
  }
}

gameBackBtn.addEventListener('click', () => {
  sound.playPick(2);
  showView(gamesHomeView);
});

gameRestartBtn.addEventListener('click', () => {
  if (activeGameInstance && typeof activeGameInstance.restart === 'function') {
    activeGameInstance.restart();
  }
});

// --- Viewport Height Sync (fixes cold-launch / orientation off-screen buttons on iOS & Android PWAs) ---
function syncViewportHeight() {
  const vv = window.visualViewport;
  const h = vv ? vv.height : window.innerHeight;
  if (h > 100) {
    document.documentElement.style.setProperty('--app-h', `${Math.round(h)}px`);
  }
}

syncViewportHeight();
window.addEventListener('resize', syncViewportHeight);
window.addEventListener('orientationchange', () => {
  syncViewportHeight();
  setTimeout(syncViewportHeight, 120);
  setTimeout(syncViewportHeight, 360);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncViewportHeight);
}
window.addEventListener('pageshow', () => {
  syncViewportHeight();
  setTimeout(syncViewportHeight, 120);
});

// --- Service Worker Registration (Offline PWA + Safe Auto-Update) ---
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloadingForUpdate = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // Only auto-reload when safely on the Main Hub so we never interrupt active coloring/games
    if (!hadController || reloadingForUpdate || hubView.hidden) return;
    reloadingForUpdate = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    syncViewportHeight();
    setTimeout(syncViewportHeight, 200);
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  });
}

// --- Version Footer & Safe One-Tap Cache-Busting Update ---
function renderVersionFooter() {
  if (!versionFooter) return;
  versionFooter.textContent = `${BUILD_INFO.version} • ${BUILD_INFO.updatedAt}`;
}

function checkPostUpdateBanner() {
  // Clean cache-busting query param from URL bar if present
  const url = new URL(window.location.href);
  if (url.searchParams.has('updated')) {
    url.searchParams.delete('updated');
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  }

  const prevVersion = sessionStorage.getItem('sparkle-prev-version');
  if (prevVersion) {
    sessionStorage.removeItem('sparkle-prev-version');
    if (prevVersion !== BUILD_INFO.version) {
      showToast(`✨ Updated to ${BUILD_INFO.version}!`);
    } else {
      showToast(`✅ Up to date (${BUILD_INFO.version})`);
    }
  }
}

if (refreshAppBtn) {
  refreshAppBtn.addEventListener('click', async () => {
    refreshAppBtn.disabled = true;
    refreshBtnLabel.textContent = 'Checking...';

    try {
      const probe = await fetch(`./js/version.js?t=${Date.now()}`, { cache: 'no-store' });
      if (!probe.ok) throw new Error('Offline');
      await probe.text();
    } catch {
      refreshBtnLabel.textContent = 'Offline';
      showToast('Offline — using saved app');
      setTimeout(() => {
        refreshBtnLabel.textContent = 'Update';
        refreshAppBtn.disabled = false;
      }, 2000);
      return;
    }

    refreshBtnLabel.textContent = 'Updating...';
    sessionStorage.setItem('sparkle-prev-version', BUILD_INFO.version);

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
      // Proceed to cache-busted reload
    }

    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('updated', String(Date.now()));
    window.location.replace(nextUrl.toString());
  });
}

// --- Landscape Orientation Lock & Fullscreen ---
function tryLockLandscape() {
  if (screen.orientation && typeof screen.orientation.lock === 'function') {
    screen.orientation.lock('landscape').catch(() => {});
  }
}

const canFullscreen = Boolean(document.documentElement.requestFullscreen);
if (canFullscreen) fullscreenBtn.hidden = false;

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
    // Ignore when disallowed
  }
  syncFullscreenUI();
});
document.addEventListener('fullscreenchange', syncFullscreenUI);

// --- Sound Toggle ---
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

// --- Multi-Kid Profiles ---
function syncProfileHeader() {
  const profile = getActiveProfile();
  profileAvatarEls.forEach((el) => { el.textContent = profile.avatar; });
  profileNameEls.forEach((el) => { el.textContent = profile.name; });
}

function renderProfileModal() {
  const profiles = getProfiles();
  const active = getActiveProfile();
  profileList.innerHTML = '';

  profiles.forEach((p) => {
    const wrap = document.createElement('div');
    wrap.className = 'profile-choice-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `profile-choice${p.id === active.id ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="profile-choice-avatar" aria-hidden="true">${p.avatar}</span>
      <span>${p.name}</span>
    `;
    btn.addEventListener('click', () => {
      setActiveProfileId(p.id);
      syncProfileHeader();
      renderProfileModal();
      if (activeHomeTab === 'gallery') renderHomeContent();
      sound.playPick(3);
    });
    wrap.appendChild(btn);

    if (profiles.length > 1) {
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'profile-del-btn';
      del.textContent = '✕';
      del.title = `Delete ${p.name}`;
      del.setAttribute('aria-label', `Delete ${p.name}`);
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        if (deleteProfile(p.id)) {
          syncProfileHeader();
          renderProfileModal();
          if (activeHomeTab === 'gallery') renderHomeContent();
          sound.playUndo();
        }
      });
      wrap.appendChild(del);
    }

    profileList.appendChild(wrap);
  });

  avatarPicker.innerHTML = '';
  PROFILE_AVATARS.forEach((emoji) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `avatar-opt${emoji === selectedNewAvatar ? ' selected' : ''}`;
    btn.textContent = emoji;
    btn.addEventListener('click', () => {
      selectedNewAvatar = emoji;
      renderProfileModal();
      sound.playPick(1);
    });
    avatarPicker.appendChild(btn);
  });
}

profileTriggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    renderProfileModal();
    profileModal.hidden = false;
    sound.playPick(2);
  });
});

closeProfileModalBtn.addEventListener('click', () => {
  profileModal.hidden = true;
  sound.playPick(0);
});

profileModal.addEventListener('click', (e) => {
  if (e.target === profileModal) profileModal.hidden = true;
});

addProfileForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = newProfileName.value.trim();
  if (!name) return;
  addOrUpdateProfile({ name, avatar: selectedNewAvatar });
  newProfileName.value = '';
  syncProfileHeader();
  renderProfileModal();
  if (activeHomeTab === 'gallery') renderHomeContent();
  sound.playSparkle();
});

// --- Home Mode Tabs & Grid Rendering ---
modeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeHomeTab = tab.dataset.tab;
    modeTabs.forEach((t) => {
      const isAct = t === tab;
      t.classList.toggle('active', isAct);
      t.setAttribute('aria-selected', String(isAct));
    });
    sound.playPick(2);
    renderHomeContent();
  });
});

function renderColoringThemes() {
  if (!themeShelf) return;
  themeShelf.hidden = activeHomeTab !== 'coloring';
  if (themeShelf.hidden) return;

  themeShelf.innerHTML = '';
  COLORING_THEMES.forEach((theme) => {
    const isAct = theme.id === activeColoringTheme;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `theme-tile${isAct ? ' active' : ''}`;
    btn.style.setProperty('--theme-bg', theme.bg);
    btn.style.setProperty('--theme-border', theme.border);
    btn.style.setProperty('--theme-glow', theme.glow);
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(isAct));
    btn.setAttribute('aria-label', theme.fullName);
    btn.title = theme.fullName;
    btn.innerHTML = `
      <span class="theme-tile-icon" aria-hidden="true">${theme.iconSvg}</span>
      <span class="theme-tile-label">${theme.label}</span>
    `;
    btn.addEventListener('click', () => {
      if (activeColoringTheme === theme.id) return;
      activeColoringTheme = theme.id;
      sound.playPick(3);
      renderColoringThemes();
      renderHomeContent();
      saveRouteState('coloringHome');
      if (coloringScrollBody) coloringScrollBody.scrollTop = 0;
      const activeBtn = themeShelf.querySelector('.theme-tile.active');
      if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
    themeShelf.appendChild(btn);
  });
}

async function renderHomeContent() {
  renderColoringThemes();
  pageGrid.innerHTML = '';

  if (activeHomeTab === 'coloring') {
    const visiblePages = activeColoringTheme === 'all'
      ? COLORING_PAGES
      : COLORING_PAGES.filter((p) => p.theme === activeColoringTheme);

    visiblePages.forEach((page) => {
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
      card.addEventListener('click', () => openColoringPage(page));
      pageGrid.appendChild(card);
    });
  } else if (activeHomeTab === 'numbers') {
    COLOR_BY_NUMBER_PAGES.forEach((page) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'page-card';
      card.style.setProperty('--card-accent', page.accent);
      card.setAttribute('role', 'listitem');
      card.innerHTML = `
        <div class="page-thumb">${page.svg}</div>
        <div class="page-card-label">
          <span aria-hidden="true">🔢</span>
          <span>${page.title}</span>
        </div>
      `;
      card.addEventListener('click', () => openColorByNumberPage(page));
      pageGrid.appendChild(card);
    });
  } else if (activeHomeTab === 'draw') {
    const modes = [
      {
        title: 'Neon Glow Draw',
        emoji: '✨',
        accent: '#9b6dff',
        dark: true,
        onClick: () => openBlankStudio('glow', 'glow-canvas', 'Neon Glow Art', '✨')
      },
      {
        title: 'Blank Sketchbook',
        emoji: '📄',
        accent: '#ffc4e8',
        dark: false,
        onClick: () => openBlankStudio('blank', 'blank-canvas', 'My Sketchbook', '🎨')
      }
    ];

    modes.forEach((m) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'page-card';
      card.style.setProperty('--card-accent', m.accent);
      card.setAttribute('role', 'listitem');
      card.innerHTML = `
        <div class="page-thumb ${m.dark ? 'dark-thumb' : ''}">
          <span class="thumb-big-emoji" aria-hidden="true">${m.emoji}</span>
        </div>
        <div class="page-card-label">
          <span aria-hidden="true">${m.emoji}</span>
          <span>${m.title}</span>
        </div>
      `;
      card.addEventListener('click', m.onClick);
      pageGrid.appendChild(card);
    });
  } else if (activeHomeTab === 'gallery') {
    const profile = getActiveProfile();
    const items = await listArtworks(profile.id);
    if (items.length === 0) {
      pageGrid.innerHTML = `
        <div class="empty-gallery">
          <div class="empty-emoji" aria-hidden="true">🖼️✨</div>
          <h3>${profile.name}'s Gallery is ready!</h3>
          <p>Color a picture and tap 🎉 to save your artwork here.</p>
        </div>
      `;
      return;
    }

    items.forEach((art) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'page-card';
      card.style.setProperty('--card-accent', '#d8b4fe');
      card.setAttribute('role', 'listitem');
      card.innerHTML = `
        <div class="page-thumb gallery-thumb"><img src="${art.dataUrl}" alt="${art.title}" /></div>
        <div class="page-card-label">
          <span aria-hidden="true">${art.emoji}</span>
          <span>${art.title}</span>
        </div>
      `;
      card.addEventListener('click', () => openArtLightbox(art));
      pageGrid.appendChild(card);
    });
  }
}

// --- Gallery Lightbox ---
function openArtLightbox(art) {
  viewingArtwork = art;
  artModalTitle.textContent = `${art.emoji} ${art.title}`;
  artModalImg.src = art.dataUrl;
  artModal.hidden = false;
  sound.playPick(3);
}

closeArtModalBtn.addEventListener('click', () => {
  artModal.hidden = true;
  viewingArtwork = null;
});

artModal.addEventListener('click', (e) => {
  if (e.target === artModal) {
    artModal.hidden = true;
    viewingArtwork = null;
  }
});

downloadArtBtn.addEventListener('click', () => {
  if (!viewingArtwork) return;
  const a = document.createElement('a');
  a.href = viewingArtwork.dataUrl;
  const safeName = viewingArtwork.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  a.download = `sparkle-color-${safeName}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  sound.playSparkle();
  showToast('Downloaded! 💾');
});

deleteArtBtn.addEventListener('click', async () => {
  if (!viewingArtwork) return;
  await deleteArtwork(viewingArtwork.id);
  artModal.hidden = true;
  viewingArtwork = null;
  sound.playUndo();
  renderHomeContent();
});

// --- Popover Management ---
function closePopovers() {
  toolPopover.hidden = true;
  colorPopover.hidden = true;
  optionsPopover.hidden = true;
  popoverScrim.hidden = true;
  toolMenuBtn.setAttribute('aria-expanded', 'false');
  colorMenuBtn.setAttribute('aria-expanded', 'false');
  optionsMenuBtn.setAttribute('aria-expanded', 'false');
}

function openPopover(el, btn) {
  const wasHidden = el.hidden;
  closePopovers();
  if (wasHidden) {
    el.hidden = false;
    popoverScrim.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    sound.playPick(2);
  }
}

toolMenuBtn.addEventListener('click', () => openPopover(toolPopover, toolMenuBtn));
closeToolBtn.addEventListener('click', closePopovers);
colorMenuBtn.addEventListener('click', () => openPopover(colorPopover, colorMenuBtn));
closeColorBtn.addEventListener('click', closePopovers);
optionsMenuBtn.addEventListener('click', () => openPopover(optionsPopover, optionsMenuBtn));
popoverScrim.addEventListener('click', closePopovers);

// --- Tools Popover UI ---
function getAvailableTools() {
  if (activeSession?.mode === 'glow') return GLOW_TOOLS;
  return STANDARD_TOOLS;
}

function renderToolsUI() {
  const tools = getAvailableTools();
  if (!tools.some((t) => t.id === activeTool)) {
    activeTool = tools[0].id;
  }

  toolGrid.innerHTML = '';
  tools.forEach((t) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tool-choice${t.id === activeTool ? ' selected' : ''}`;
    btn.innerHTML = `<span class="tool-choice-icon" aria-hidden="true">${t.emoji}</span><span>${t.name.split(' ')[0]}</span>`;
    btn.addEventListener('click', () => {
      activeTool = t.id;
      renderToolsUI();
      sound.playPick(3);
      if (activeTool !== 'sticker') {
        closePopovers();
      }
    });
    toolGrid.appendChild(btn);
  });

  const currentToolObj = tools.find((t) => t.id === activeTool) || tools[0];
  activeToolTitle.textContent = activeTool === 'sticker' ? `Sticker: ${activeSticker.label}` : currentToolObj.name;
  activeToolEmoji.textContent = activeTool === 'sticker' ? activeSticker.emoji : currentToolObj.emoji;

  const isBrushLike = activeTool !== 'bucket';
  sizeRow.hidden = !isBrushLike;

  const isColoringMode = activeSession?.mode === 'coloring';
  stayLinesRow.hidden = !(isColoringMode && isBrushLike && activeTool !== 'sticker');
  stayLinesBadge.hidden = !(isColoringMode && isBrushLike && activeTool !== 'sticker' && stayInLines);

  symmetryRow.hidden = !(activeSession?.mode === 'glow' && activeTool === 'glow');
  stickerSection.hidden = activeTool !== 'sticker';
}

function renderStickerGrid() {
  stickerGrid.innerHTML = '';
  STICKERS.forEach((st) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `sticker-choice${st.id === activeSticker.id ? ' selected' : ''}`;
    btn.textContent = st.emoji;
    btn.title = st.label;
    btn.setAttribute('aria-label', st.label);
    btn.addEventListener('click', () => {
      activeSticker = st;
      activeTool = 'sticker';
      renderStickerGrid();
      renderToolsUI();
      sound.playSticker();
      closePopovers();
    });
    stickerGrid.appendChild(btn);
  });
}

sizePills.querySelectorAll('.size-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    brushSize = btn.dataset.size;
    sizePills.querySelectorAll('.size-pill').forEach((b) => b.classList.toggle('selected', b === btn));
    sound.playPick(4);
  });
});

stayLinesCheckbox.addEventListener('change', () => {
  stayInLines = stayLinesCheckbox.checked;
  renderToolsUI();
  sound.playPick(stayInLines ? 4 : 1);
});

symmetryPills.querySelectorAll('.sym-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    glowSymmetry = Number(btn.dataset.sym);
    symmetryPills.querySelectorAll('.sym-pill').forEach((b) => b.classList.toggle('selected', b === btn));
    sound.playPick(5);
  });
});

// --- Swatches / Colors / Glitter / Patterns / Neon ---
swatchTabs.querySelectorAll('.swatch-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeSwatchTab = tab.dataset.swatchTab;
    swatchTabs.querySelectorAll('.swatch-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderPalette();
    sound.playPick(2);
  });
});

function getCurrentSwatch() {
  return activeSession?.mode === 'glow' ? activeNeonSwatch : activeSwatch;
}

function getSwatchCssPreview(swatch) {
  if (swatch.rainbow) {
    return 'conic-gradient(#ff5ca8, #ffd43b, #5be38c, #54c6ff, #a855f7, #ff5ca8)';
  }
  if (swatch.preview) return swatch.preview;
  if (swatch.type === 'glitter') {
    return `radial-gradient(circle at 30% 30%, #ffffff 0%, ${swatch.hex} 48%, ${swatch.colors?.[0] || swatch.hex} 100%)`;
  }
  return swatch.hex;
}

function renderPalette() {
  const isGlow = activeSession?.mode === 'glow';
  swatchTabs.hidden = isGlow;

  let list = PALETTE;
  if (isGlow) {
    list = NEON_PALETTE;
  } else if (activeSwatchTab === 'glitter') {
    list = GLITTER_PALETTE;
  } else if (activeSwatchTab === 'pattern') {
    list = PATTERN_PALETTE;
  }

  const current = getCurrentSwatch();
  paletteContainer.innerHTML = '';

  list.forEach((swatch, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `color-btn${swatch.type === 'glitter' ? ' glitter-swatch' : ''}`;
    btn.style.setProperty('--swatch', getSwatchCssPreview(swatch));
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-label', swatch.name);
    btn.title = swatch.name;
    if (swatch.light) btn.dataset.light = 'true';

    const selected = swatch.id === current.id;
    btn.classList.toggle('selected', selected);
    btn.setAttribute('aria-checked', String(selected));

    btn.addEventListener('click', () => {
      if (isGlow) {
        activeNeonSwatch = swatch;
        if (activeTool === 'eraser' || activeTool === 'sticker') activeTool = 'glow';
      } else {
        activeSwatch = swatch;
        if (activeTool === 'eraser' || activeTool === 'sticker') {
          activeTool = activeSession?.mode === 'blank' ? 'marker' : 'bucket';
        }
      }
      renderToolsUI();
      updateSelectedColorUI();
      renderPalette();
      sound.playPick(index);
      closePopovers();
    });

    paletteContainer.appendChild(btn);
  });

  updateSelectedColorUI();
}

function updateSelectedColorUI() {
  const current = getCurrentSwatch();
  activeColorSwatch.style.background = getSwatchCssPreview(current);
  activeColorName.textContent = current.name;
}

// --- Color-by-Number Bottom Bar ---
function renderCbnBar(page) {
  cbnBar.innerHTML = '';
  page.palette.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cbn-btn${activeCbnItem && activeCbnItem.num === item.num ? ' selected' : ''}`;
    btn.style.setProperty('--swatch', item.hex);
    btn.dataset.num = String(item.num);
    btn.textContent = String(item.num);
    btn.setAttribute('aria-label', `Number ${item.num}, ${item.name}`);

    btn.addEventListener('click', () => {
      activeCbnItem = item;
      engine.setColorByNumberActive(item.num);
      cbnBar.querySelectorAll('.cbn-btn').forEach((b) => {
        b.classList.toggle('selected', b.dataset.num === String(item.num));
      });
      sound.playPick(idx);
    });

    cbnBar.appendChild(btn);
  });
}

function pulseCbnHint(expectedNum) {
  const btn = cbnBar.querySelector(`.cbn-btn[data-num="${expectedNum}"]`);
  if (!btn) return;
  btn.classList.remove('pulse-hint');
  void btn.offsetWidth;
  btn.classList.add('pulse-hint');
}

// --- Open Studio Modes ---
function enterStudioUI(mode) {
  showView(studioView);
  saveRouteState('studio');
  studioView.classList.toggle('glow-mode', mode === 'glow');

  const isCbn = mode === 'colorByNumber';
  toolFabWrap.hidden = isCbn;
  colorFabWrap.hidden = isCbn;
  cbnBar.hidden = !isCbn;
  printBtn.hidden = mode === 'glow';

  tryLockLandscape();
  sound.playSparkle();
}

async function openColoringPage(page) {
  activeSession = { mode: 'coloring', id: page.id, title: page.title, emoji: page.emoji };
  activeTool = 'bucket';
  enterStudioUI('coloring');
  renderToolsUI();
  renderPalette();

  const draft = await loadDraft(getActiveProfile().id, page.id);
  await engine.loadColoringPage(page.svg, draft);
}

async function openColorByNumberPage(page) {
  activeSession = { mode: 'colorByNumber', id: page.id, title: page.title, emoji: page.emoji, cbnPage: page };
  activeCbnItem = page.palette[0];
  enterStudioUI('colorByNumber');
  renderCbnBar(page);

  const draft = await loadDraft(getActiveProfile().id, page.id);
  await engine.loadColorByNumberPage(page, draft);
}

async function openBlankStudio(mode, id, title, emoji) {
  activeSession = { mode, id, title, emoji };
  activeTool = mode === 'glow' ? 'glow' : 'marker';
  enterStudioUI(mode);
  renderToolsUI();
  renderPalette();

  const draft = await loadDraft(getActiveProfile().id, id);
  await engine.loadBlankCanvas(mode, draft);
}

function showColoringHome() {
  showView(homeView);
  sound.playPick(2);
  if (activeHomeTab === 'gallery') renderHomeContent();
}

backBtn.addEventListener('click', showColoringHome);

// --- Auto-Save Drafts per Kid Profile ---
function scheduleAutoSave() {
  if (!activeSession) return;
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    flushAutoSave();
  }, 600);
}

function flushAutoSave() {
  if (!activeSession) return;
  clearTimeout(autoSaveTimer);
  const profileId = getActiveProfile().id;
  const pageId = activeSession.id;
  const dataUrl = engine.exportPaintLayerPng();
  saveDraft(profileId, pageId, dataUrl);
}

engine.onChange = () => {
  scheduleAutoSave();
};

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

// --- Celebrate ("Ta-Da!"), Save to Gallery & Print ---
async function saveCurrentToGallery(withCelebration = false) {
  if (!activeSession) return;
  const profile = getActiveProfile();
  const dataUrl = engine.exportCompositePng();
  await saveArtwork({
    profileId: profile.id,
    pageTitle: activeSession.title,
    pageEmoji: activeSession.emoji,
    dataUrl
  });

  if (withCelebration) {
    sound.playFanfare();
    launchConfetti();
    showToast(`Ta-Da! Saved to ${profile.name}'s Gallery! 🎉`);
  } else {
    sound.playSparkle();
    showToast(`Saved to ${profile.name}'s Gallery! 💾`);
  }
}

celebrateBtn.addEventListener('click', () => {
  closePopovers();
  saveCurrentToGallery(true);
});

saveGalleryBtn.addEventListener('click', () => {
  closePopovers();
  saveCurrentToGallery(false);
});

printBtn.addEventListener('click', () => {
  closePopovers();
  window.print();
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

confirmClearBtn.addEventListener('click', async () => {
  clearModal.hidden = true;
  engine.clear();
  if (activeSession) {
    await deleteDraft(getActiveProfile().id, activeSession.id);
  }
  sound.playSparkle();
});

clearModal.addEventListener('click', (e) => {
  if (e.target === clearModal) clearModal.hidden = true;
});

// --- Sparkle Burst Visual FX ---
function spawnSparkles(clientX, clientY, colorHex) {
  const rect = canvasFrame.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const burstColor = !colorHex || colorHex.toLowerCase() === '#ffffff' ? '#ffd43b' : colorHex;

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

// --- Canvas Pointer Interaction (Tap-to-Fill, Color-by-Number, Brushes, Glow, Stickers) ---
function currentStrokeOptions() {
  return {
    tool: activeTool,
    size: brushSize,
    stayInLines,
    symmetry: glowSymmetry,
    swatch: getCurrentSwatch()
  };
}

paintCanvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  closePopovers();

  const pt = engine.clientToCanvas(e.clientX, e.clientY);

  // 1. Color by Number Mode
  if (activeSession?.mode === 'colorByNumber') {
    if (!activeCbnItem) return;
    const result = engine.fillColorByNumberAt(pt.x, pt.y, activeCbnItem.num, activeCbnItem.hex);
    if (result.status === 'filled') {
      sound.playFill(fillPitchCounter++);
      spawnSparkles(e.clientX, e.clientY, activeCbnItem.hex);
      if (result.completed) {
        setTimeout(() => saveCurrentToGallery(true), 250);
      }
    } else if (result.status === 'wrong') {
      sound.playGentleBoop();
      pulseCbnHint(result.expectedNum);
    }
    return;
  }

  // 2. Sticker Stamp Tool
  if (activeTool === 'sticker') {
    engine.stampSticker(pt.x, pt.y, activeSticker.emoji, brushSize);
    sound.playSticker();
    spawnSparkles(e.clientX, e.clientY, '#ffd43b');
    return;
  }

  // 3. Paint Bucket Tap-to-Fill
  if (activeTool === 'bucket') {
    const swatch = getCurrentSwatch();
    const filled = engine.fillAt(pt.x, pt.y, swatch);
    if (filled) {
      sound.playFill(fillPitchCounter++);
      spawnSparkles(e.clientX, e.clientY, swatch.hex);
    }
    return;
  }

  // 4. Freehand Brushes (Marker, Crayon, Rainbow, Glitter, Glow, Eraser)
  paintCanvas.setPointerCapture(e.pointerId);
  engine.beginStroke(pt.x, pt.y, currentStrokeOptions());
});

paintCanvas.addEventListener('pointermove', (e) => {
  if (!engine.isDrawing) return;
  e.preventDefault();
  const pt = engine.clientToCanvas(e.clientX, e.clientY);
  engine.moveStroke(pt.x, pt.y, currentStrokeOptions());
});

function handlePointerEnd(e) {
  if (!engine.isDrawing) return;
  if (paintCanvas.hasPointerCapture(e.pointerId)) {
    paintCanvas.releasePointerCapture(e.pointerId);
  }
  engine.endStroke();
}

paintCanvas.addEventListener('pointerup', handlePointerEnd);
paintCanvas.addEventListener('pointercancel', handlePointerEnd);

// --- Boot ---
renderVersionFooter();
checkPostUpdateBanner();
syncProfileHeader();
syncSoundUI();
syncFullscreenUI();
renderStickerGrid();
renderHomeContent();
renderGameCategoryTabs();
renderGamesGrid();
restoreLastRoute().then((restored) => {
  if (!restored) showView(hubView);
});
