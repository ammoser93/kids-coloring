import { launchConfetti, showToast } from '../celebration.js';

// Magic Rainbow Piano: Free Play + Guided Classic Kid Songs (Follow the Glowing Star Key!)
const WHITE_KEYS = [
  { id: 'C4', label: 'C', freq: 261.63, color: '#ff5ca8' },
  { id: 'D4', label: 'D', freq: 293.66, color: '#ff8a4c' },
  { id: 'E4', label: 'E', freq: 329.63, color: '#ffd43b' },
  { id: 'F4', label: 'F', freq: 349.23, color: '#2ed573' },
  { id: 'G4', label: 'G', freq: 392.00, color: '#1dd1a1' },
  { id: 'A4', label: 'A', freq: 440.00, color: '#54c6ff' },
  { id: 'B4', label: 'B', freq: 493.88, color: '#9b6dff' },
  { id: 'C5', label: 'C★', freq: 523.25, color: '#ff5ca8' }
];

// Positioned proportionally between white keys (percentage of total keyboard width)
const BLACK_KEYS = [
  { id: 'C#4', label: 'C#', freq: 277.18, leftPct: 12.5 },
  { id: 'D#4', label: 'D#', freq: 311.13, leftPct: 25.0 },
  { id: 'F#4', label: 'F#', freq: 369.99, leftPct: 50.0 },
  { id: 'G#4', label: 'G#', freq: 415.30, leftPct: 62.5 },
  { id: 'A#4', label: 'A#', freq: 466.16, leftPct: 75.0 }
];

const ALL_KEYS = [...WHITE_KEYS, ...BLACK_KEYS];
const KEY_BY_ID = Object.fromEntries(ALL_KEYS.map((k) => [k.id, k]));

const SONGS = [
  {
    id: 'twinkle',
    title: '⭐ Twinkle Star',
    notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4']
  },
  {
    id: 'mary',
    title: '🐑 Little Lamb',
    notes: ['E4', 'D4', 'C4', 'D4', 'E4', 'E4', 'E4', 'D4', 'D4', 'D4', 'E4', 'G4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'E4', 'E4', 'E4', 'D4', 'D4', 'E4', 'D4', 'C4']
  },
  {
    id: 'birthday',
    title: '🎂 Happy Birthday',
    notes: ['C4', 'C4', 'D4', 'C4', 'F4', 'E4', 'C4', 'C4', 'D4', 'C4', 'G4', 'F4', 'C4', 'C4', 'C5', 'A4', 'F4', 'E4', 'D4']
  },
  {
    id: 'jingle',
    title: '🔔 Jingle Bells',
    notes: ['E4', 'E4', 'E4', 'E4', 'E4', 'E4', 'E4', 'G4', 'C4', 'D4', 'E4', 'F4', 'F4', 'F4', 'F4', 'F4', 'E4', 'E4', 'E4', 'D4', 'D4', 'E4', 'D4', 'G4']
  },
  {
    id: 'macdonald',
    title: '🚜 Old MacDonald',
    notes: ['G4', 'G4', 'G4', 'D4', 'E4', 'E4', 'D4', 'B4', 'B4', 'A4', 'A4', 'G4']
  }
];

export function mountMagicPiano(container, { sound, onScoreChange }) {
  let mode = 'guided'; // 'guided' | 'free'
  let songIdx = 0;
  let noteStep = 0;
  let songsPlayed = 0;
  let demoTimers = [];
  let isPlayingDemo = false;

  container.innerHTML = `
    <div class="piano-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-pmode="guided">🌟 Guided Songs</button>
        <button type="button" class="mini-pill" data-pmode="free">🎵 Free Play</button>
        <button type="button" class="mini-pill hear-song-btn">🔊 Hear Song</button>
      </div>

      <div class="song-picker" id="pianoSongPicker"></div>

      <div class="piano-guide-strip" aria-live="polite"></div>

      <div class="piano-keyboard" role="group" aria-label="Magic Rainbow Piano">
        <div class="piano-white-row"></div>
        <div class="piano-black-layer"></div>
      </div>
    </div>
  `;

  const songPickerEl = container.querySelector('#pianoSongPicker');
  const guideStripEl = container.querySelector('.piano-guide-strip');
  const whiteRowEl = container.querySelector('.piano-white-row');
  const blackLayerEl = container.querySelector('.piano-black-layer');
  const hearBtn = container.querySelector('.hear-song-btn');

  const keyEls = new Map();

  function clearDemo() {
    demoTimers.forEach((t) => clearTimeout(t));
    demoTimers = [];
    isPlayingDemo = false;
  }

  function buildKeyboard() {
    whiteRowEl.innerHTML = '';
    blackLayerEl.innerHTML = '';
    keyEls.clear();

    WHITE_KEYS.forEach((k) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-key white-key';
      btn.style.setProperty('--key-color', k.color);
      btn.dataset.note = k.id;
      btn.setAttribute('aria-label', `Piano key ${k.label}`);
      btn.innerHTML = `
        <span class="piano-guide-star" aria-hidden="true">⭐</span>
        <span class="piano-key-ribbon">${k.label}</span>
      `;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        pressKey(k.id, false);
      });
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
      whiteRowEl.appendChild(btn);
      keyEls.set(k.id, btn);
    });

    BLACK_KEYS.forEach((k) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-key black-key';
      btn.style.left = `${k.leftPct}%`;
      btn.dataset.note = k.id;
      btn.setAttribute('aria-label', `Piano key ${k.label}`);
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        pressKey(k.id, false);
      });
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
      blackLayerEl.appendChild(btn);
      keyEls.set(k.id, btn);
    });
  }

  function renderSongPicker() {
    songPickerEl.hidden = mode !== 'guided';
    hearBtn.hidden = mode !== 'guided';
    songPickerEl.innerHTML = '';

    SONGS.forEach((song, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `song-chip${idx === songIdx ? ' active' : ''}`;
      btn.textContent = song.title;
      btn.addEventListener('click', () => {
        clearDemo();
        songIdx = idx;
        noteStep = 0;
        sound.playPick(idx);
        renderSongPicker();
        syncGuideUI();
      });
      songPickerEl.appendChild(btn);
    });
  }

  function syncGuideUI() {
    // Clear existing guide highlights
    keyEls.forEach((el) => el.classList.remove('guide-next'));

    if (mode === 'free') {
      guideStripEl.innerHTML = '<span class="piano-free-hint">🎹 Tap any rainbow or black key to play your own song! ✨</span>';
      onScoreChange('🎹 Free Play');
      return;
    }

    const song = SONGS[songIdx];
    const targetId = song.notes[noteStep];
    if (targetId && keyEls.has(targetId) && !isPlayingDemo) {
      keyEls.get(targetId).classList.add('guide-next');
    }

    // Show a rolling window of upcoming note bubbles (current + next 6 notes)
    const start = Math.max(0, noteStep - 1);
    const end = Math.min(song.notes.length, start + 8);
    guideStripEl.innerHTML = '';

    for (let i = start; i < end; i++) {
      const nId = song.notes[i];
      const key = KEY_BY_ID[nId];
      const pill = document.createElement('span');
      pill.className = `note-bubble${i < noteStep ? ' done' : i === noteStep ? ' current' : ''}`;
      pill.style.setProperty('--note-color', key?.color || '#ff5ca8');
      pill.textContent = key ? key.label : nId;
      guideStripEl.appendChild(pill);
    }

    onScoreChange(`🎵 ${noteStep} / ${song.notes.length}`);
  }

  function flashKey(noteId) {
    const el = keyEls.get(noteId);
    if (!el) return;
    el.classList.remove('pressed');
    void el.offsetWidth;
    el.classList.add('pressed');
    const t = setTimeout(() => el.classList.remove('pressed'), 220);
    demoTimers.push(t);
  }

  function pressKey(noteId, fromDemo = false) {
    const key = KEY_BY_ID[noteId];
    if (!key) return;
    if (!fromDemo && isPlayingDemo) {
      clearDemo();
      syncGuideUI();
    }

    sound.playPianoNote(key.freq);
    flashKey(noteId);

    if (mode === 'guided' && !fromDemo) {
      const song = SONGS[songIdx];
      const expected = song.notes[noteStep];
      if (noteId === expected) {
        noteStep += 1;
        if (noteStep >= song.notes.length) {
          songsPlayed += 1;
          syncGuideUI();
          const finishedTitle = song.title;
          setTimeout(() => {
            sound.playFanfare();
            launchConfetti();
            showToast(`🎹 Bravo! You played ${finishedTitle}!`);
            noteStep = 0;
            syncGuideUI();
          }, 320);
        } else {
          syncGuideUI();
        }
      }
    }
  }

  function playSongDemo() {
    clearDemo();
    isPlayingDemo = true;
    const song = SONGS[songIdx];
    keyEls.forEach((el) => el.classList.remove('guide-next'));

    song.notes.forEach((nId, i) => {
      const t = setTimeout(() => {
        pressKey(nId, true);
      }, 200 + i * 380);
      demoTimers.push(t);
    });

    const endT = setTimeout(() => {
      isPlayingDemo = false;
      syncGuideUI();
    }, 450 + song.notes.length * 380);
    demoTimers.push(endT);
  }

  container.querySelectorAll('[data-pmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearDemo();
      mode = btn.dataset.pmode;
      noteStep = 0;
      container.querySelectorAll('[data-pmode]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
      renderSongPicker();
      syncGuideUI();
    });
  });

  hearBtn.addEventListener('click', playSongDemo);

  // Desktop keyboard support (A S D F G H J K for white keys!)
  const KB_MAP = { a: 'C4', w: 'C#4', s: 'D4', e: 'D#4', d: 'E4', f: 'F4', t: 'F#4', g: 'G4', y: 'G#4', h: 'A4', u: 'A#4', j: 'B4', k: 'C5' };
  function onKeyDown(e) {
    if (e.repeat) return;
    const noteId = KB_MAP[e.key.toLowerCase()];
    if (noteId) pressKey(noteId, false);
  }
  window.addEventListener('keydown', onKeyDown);

  buildKeyboard();
  renderSongPicker();
  syncGuideUI();

  return {
    restart() {
      clearDemo();
      noteStep = 0;
      sound.playSparkle();
      syncGuideUI();
    },
    destroy() {
      clearDemo();
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
