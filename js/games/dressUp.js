import { launchConfetti, showToast } from '../celebration.js';
import { getActiveProfile, saveArtwork } from '../storage.js';

// Unicorn & Princess Dress-Up Studio (crisp SVG paper-doll + Surprise randomizer + Save to Gallery!)
const COLORS = [
  { id: 'pink', label: 'Pink', hex: '#ff6bb5', accent: '#ffc2e2' },
  { id: 'lavender', label: 'Purple', hex: '#a875ff', accent: '#e2d1ff' },
  { id: 'sky', label: 'Sky', hex: '#54c6ff', accent: '#c9eeff' },
  { id: 'mint', label: 'Mint', hex: '#38d996', accent: '#c2f7e1' },
  { id: 'gold', label: 'Gold', hex: '#ffcb47', accent: '#fff0b3' },
  { id: 'white', label: 'Snow', hex: '#ffffff', accent: '#ffe0f2' }
];

const HATS = [
  { id: 'crown', emoji: '👑', label: 'Crown' },
  { id: 'flowers', emoji: '🌸', label: 'Flowers' },
  { id: 'wizard', emoji: '🧙‍♀️', label: 'Star Hat' },
  { id: 'bow', emoji: '🎀', label: 'Big Bow' },
  { id: 'none', emoji: '🚫', label: 'None' }
];

const WINGS = [
  { id: 'fairy', emoji: '🧚', label: 'Fairy Wings' },
  { id: 'rainbow', emoji: '🌈', label: 'Rainbow Wings' },
  { id: 'cape', emoji: '🦸‍♀️', label: 'Royal Cape' },
  { id: 'none', emoji: '🚫', label: 'None' }
];

const EXTRAS = [
  { id: 'glasses', emoji: '🕶️', label: 'Heart Shades' },
  { id: 'wand', emoji: '🪄', label: 'Magic Wand' },
  { id: 'necklace', emoji: '📿', label: 'Gem Necklace' },
  { id: 'none', emoji: '🚫', label: 'None' }
];

const BACKGROUNDS = [
  { id: 'rainbow', emoji: '🌈', label: 'Rainbow' },
  { id: 'night', emoji: '🌙', label: 'Starry Night' },
  { id: 'meadow', emoji: '🌸', label: 'Meadow' },
  { id: 'ocean', emoji: '🫧', label: 'Ocean' }
];

export function mountDressUp(container, { sound, onScoreChange }) {
  const state = {
    hero: 'unicorn', // 'unicorn' | 'princess'
    colorIdx: 0,
    hatIdx: 0,
    wingIdx: 0,
    extraIdx: 1,
    bgIdx: 0
  };

  container.innerHTML = `
    <div class="creative-layout">
      <div class="creative-stage-wrap">
        <div class="dressup-stage" aria-label="Dress up character preview"></div>
      </div>

      <div class="creative-controls">
        <div class="game-mode-pills">
          <button type="button" class="mini-pill active" data-hero="unicorn">🦄 Unicorn</button>
          <button type="button" class="mini-pill" data-hero="princess">👸 Princess</button>
          <button type="button" class="mini-pill" data-act="random">🎲 Surprise!</button>
          <button type="button" class="mini-pill" data-act="save">📸 Save</button>
        </div>

        <div class="dress-rows">
          <div class="dress-row" data-cat="color"><span class="dress-label">Color</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-cat="hat"><span class="dress-label">Crown</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-cat="wing"><span class="dress-label">Wings</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-cat="extra"><span class="dress-label">Magic</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-cat="bg"><span class="dress-label">Scene</span><div class="dress-opts"></div></div>
        </div>
      </div>
    </div>
  `;

  const stageEl = container.querySelector('.dressup-stage');

  function buildSvg() {
    const col = COLORS[state.colorIdx];
    const hat = HATS[state.hatIdx].id;
    const wing = WINGS[state.wingIdx].id;
    const extra = EXTRAS[state.extraIdx].id;
    const bg = BACKGROUNDS[state.bgIdx].id;

    let bgSvg = '';
    if (bg === 'night') {
      bgSvg = `
        <rect width="500" height="500" fill="#1e1248"/>
        <circle cx="95" cy="90" r="36" fill="#fff099"/>
        <circle cx="110" cy="84" r="30" fill="#1e1248"/>
        <text x="395" y="95" font-size="34">⭐</text>
        <text x="110" y="385" font-size="26">✨</text>
        <text x="405" y="340" font-size="30">✨</text>
        <ellipse cx="250" cy="485" rx="280" ry="70" fill="#35216e"/>`;
    } else if (bg === 'meadow') {
      bgSvg = `
        <rect width="500" height="500" fill="#d9f3ff"/>
        <circle cx="420" cy="78" r="38" fill="#ffe066"/>
        <ellipse cx="250" cy="470" rx="300" ry="110" fill="#7bed9f"/>
        <text x="72" y="425" font-size="36">🌸</text>
        <text x="395" y="430" font-size="36">🌷</text>
        <text x="125" y="455" font-size="28">🌼</text>`;
    } else if (bg === 'ocean') {
      bgSvg = `
        <rect width="500" height="500" fill="#8ce4ff"/>
        <ellipse cx="250" cy="485" rx="290" ry="85" fill="#ffe7a8"/>
        <circle cx="90" cy="120" r="20" fill="rgba(255,255,255,0.5)" stroke="#fff" stroke-width="3"/>
        <circle cx="410" cy="150" r="24" fill="rgba(255,255,255,0.5)" stroke="#fff" stroke-width="3"/>
        <text x="390" y="445" font-size="36">⭐</text>`;
    } else {
      bgSvg = `
        <rect width="500" height="500" fill="#fff0fa"/>
        <path d="M 35 370 A 215 215 0 0 1 465 370" fill="none" stroke="#ff6b9d" stroke-width="20"/>
        <path d="M 55 370 A 195 195 0 0 1 445 370" fill="none" stroke="#ffd43b" stroke-width="20"/>
        <path d="M 75 370 A 175 175 0 0 1 425 370" fill="none" stroke="#5be38c" stroke-width="20"/>
        <path d="M 95 370 A 155 155 0 0 1 405 370" fill="none" stroke="#54c6ff" stroke-width="20"/>
        <ellipse cx="250" cy="465" rx="280" ry="85" fill="#ffffff"/>`;
    }

    // Back Wings or Royal Cape
    let backSvg = '';
    if (wing === 'fairy') {
      backSvg = `
        <path d="M 240 275 C 125 180 70 250 135 320 C 90 360 140 405 225 340 Z" fill="#d9f4ff" stroke="#54c6ff" stroke-width="6"/>
        <path d="M 260 275 C 375 180 430 250 365 320 C 410 360 360 405 275 340 Z" fill="#d9f4ff" stroke="#54c6ff" stroke-width="6"/>`;
    } else if (wing === 'rainbow') {
      backSvg = `
        <path d="M 240 275 C 105 160 55 245 125 330 C 85 375 145 415 228 345 Z" fill="#ff85c0" stroke="#ffd43b" stroke-width="7"/>
        <path d="M 260 275 C 395 160 445 245 375 330 C 415 375 355 415 272 345 Z" fill="#a875ff" stroke="#54c6ff" stroke-width="7"/>`;
    } else if (wing === 'cape') {
      backSvg = `<path d="M 185 260 L 125 430 Q 250 462 375 430 L 315 260 Z" fill="#ff4785" stroke="#ffd43b" stroke-width="7"/>`;
    }

    // Character Body (Unicorn or Princess)
    let heroSvg = '';
    const hatY = state.hero === 'unicorn' ? 128 : 114;

    if (state.hero === 'unicorn') {
      heroSvg = `
        <!-- Unicorn Body -->
        <ellipse cx="250" cy="340" rx="86" ry="74" fill="${col.hex}" stroke="#35234a" stroke-width="7"/>
        <ellipse cx="250" cy="352" rx="52" ry="44" fill="${col.accent}"/>
        <!-- Hooves -->
        <rect x="194" y="388" width="38" height="48" rx="16" fill="${col.hex}" stroke="#35234a" stroke-width="6"/>
        <rect x="268" y="388" width="38" height="48" rx="16" fill="${col.hex}" stroke="#35234a" stroke-width="6"/>
        <rect x="194" y="416" width="38" height="20" rx="10" fill="#ffd43b" stroke="#35234a" stroke-width="5"/>
        <rect x="268" y="416" width="38" height="20" rx="10" fill="#ffd43b" stroke="#35234a" stroke-width="5"/>
        <!-- Ears & Striped Golden Horn -->
        <path d="M 186 172 L 160 105 L 222 146 Z" fill="${col.hex}" stroke="#35234a" stroke-width="6"/>
        <path d="M 314 172 L 340 105 L 278 146 Z" fill="${col.hex}" stroke="#35234a" stroke-width="6"/>
        <polygon points="250,54 226,154 274,154" fill="#ffd43b" stroke="#35234a" stroke-width="6" stroke-linejoin="round"/>
        <!-- Head & Cute Snout -->
        <circle cx="250" cy="212" r="80" fill="${col.hex}" stroke="#35234a" stroke-width="7"/>
        <ellipse cx="250" cy="248" rx="50" ry="30" fill="${col.accent}" stroke="#35234a" stroke-width="5"/>
        <circle cx="218" cy="200" r="11" fill="#2b2236"/>
        <circle cx="214" cy="196" r="4" fill="#ffffff"/>
        <circle cx="282" cy="200" r="11" fill="#2b2236"/>
        <circle cx="278" cy="196" r="4" fill="#ffffff"/>
        <path d="M 232 254 Q 250 270 268 254" fill="none" stroke="#35234a" stroke-width="6" stroke-linecap="round"/>`;
    } else {
      heroSvg = `
        <!-- Princess Back Hair -->
        <path d="M 164 176 C 138 235 142 320 175 352 L 325 352 C 358 320 362 235 336 176 Z" fill="#ffd466" stroke="#35234a" stroke-width="6"/>
        <!-- Ballgown -->
        <path d="M 204 282 L 136 436 Q 250 462 364 436 L 296 282 Z" fill="${col.hex}" stroke="#35234a" stroke-width="7"/>
        <path d="M 220 288 L 194 442 Q 250 456 306 442 L 280 288 Z" fill="${col.accent}" stroke="#35234a" stroke-width="5"/>
        <!-- Puff Sleeves -->
        <circle cx="192" cy="296" r="28" fill="${col.hex}" stroke="#35234a" stroke-width="6"/>
        <circle cx="308" cy="296" r="28" fill="${col.hex}" stroke="#35234a" stroke-width="6"/>
        <!-- Head -->
        <circle cx="250" cy="202" r="76" fill="#ffe0c8" stroke="#35234a" stroke-width="7"/>
        <!-- Bangs -->
        <path d="M 174 198 C 180 132 240 120 262 126 C 244 164 214 186 174 198 Z" fill="#ffd466" stroke="#35234a" stroke-width="6"/>
        <path d="M 326 198 C 320 132 262 120 242 126 C 258 164 288 186 326 198 Z" fill="#ffd466" stroke="#35234a" stroke-width="6"/>
        <!-- Cute Face -->
        <circle cx="220" cy="206" r="10" fill="#2b2236"/>
        <circle cx="216" cy="202" r="3.5" fill="#ffffff"/>
        <circle cx="280" cy="206" r="10" fill="#2b2236"/>
        <circle cx="276" cy="202" r="3.5" fill="#ffffff"/>
        <ellipse cx="198" cy="224" rx="12" ry="7" fill="#ffa6c9"/>
        <ellipse cx="302" cy="224" rx="12" ry="7" fill="#ffa6c9"/>
        <path d="M 232 238 Q 250 256 268 238" fill="none" stroke="#35234a" stroke-width="6" stroke-linecap="round"/>`;
    }

    // Hat / Crown Overlay
    let hatSvg = '';
    if (hat === 'crown') {
      hatSvg = `<path d="M 196 ${hatY + 26} L 186 ${hatY - 26} L 222 ${hatY} L 250 ${hatY - 38} L 278 ${hatY} L 314 ${hatY - 26} L 304 ${hatY + 26} Z" fill="#ffd43b" stroke="#35234a" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="250" cy="${hatY + 4}" r="10" fill="#ff5ca8"/>`;
    } else if (hat === 'flowers') {
      hatSvg = `
        <text x="190" y="${hatY + 22}" font-size="34">🌸</text>
        <text x="234" y="${hatY + 12}" font-size="38">🌺</text>
        <text x="280" y="${hatY + 22}" font-size="34">🌼</text>`;
    } else if (hat === 'wizard') {
      hatSvg = `
        <ellipse cx="250" cy="${hatY + 20}" rx="86" ry="18" fill="#8c52ff" stroke="#35234a" stroke-width="6"/>
        <polygon points="195,${hatY + 18} 250,${hatY - 78} 305,${hatY + 18}" fill="#8c52ff" stroke="#35234a" stroke-width="6" stroke-linejoin="round"/>
        <text x="235" y="${hatY - 8}" font-size="28">⭐</text>`;
    } else if (hat === 'bow') {
      hatSvg = `<text x="218" y="${hatY + 26}" font-size="62">🎀</text>`;
    }

    // Extras Overlay
    let extraSvg = '';
    if (extra === 'glasses') {
      extraSvg = `
        <circle cx="218" cy="202" r="24" fill="rgba(255, 92, 168, 0.55)" stroke="#ff3d9a" stroke-width="6"/>
        <circle cx="282" cy="202" r="24" fill="rgba(255, 92, 168, 0.55)" stroke="#ff3d9a" stroke-width="6"/>
        <line x1="242" y1="202" x2="258" y2="202" stroke="#ff3d9a" stroke-width="6"/>`;
    } else if (extra === 'wand') {
      extraSvg = `
        <line x1="342" y1="355" x2="408" y2="250" stroke="#ffd43b" stroke-width="9" stroke-linecap="round"/>
        <text x="386" y="255" font-size="52">⭐</text>
        <text x="415" y="210" font-size="26">✨</text>`;
    } else if (extra === 'necklace') {
      extraSvg = `
        <path d="M 206 286 Q 250 322 294 286" fill="none" stroke="#ffd43b" stroke-width="7" stroke-linecap="round"/>
        <circle cx="250" cy="306" r="13" fill="#54c6ff" stroke="#ffffff" stroke-width="3"/>`;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">${bgSvg}${backSvg}${heroSvg}${hatSvg}${extraSvg}</svg>`;
  }

  function renderStage() {
    stageEl.innerHTML = buildSvg();
    onScoreChange(state.hero === 'unicorn' ? '🦄 Unicorn' : '👸 Princess');
  }

  function renderOptionRows() {
    const fillRow = (cat, items, activeIdx, isColor = false) => {
      const box = container.querySelector(`.dress-row[data-cat="${cat}"] .dress-opts`);
      box.innerHTML = '';
      items.forEach((item, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `dress-opt${i === activeIdx ? ' selected' : ''}`;
        if (isColor) {
          btn.style.background = item.hex;
          btn.title = item.label;
          btn.setAttribute('aria-label', item.label);
        } else {
          btn.textContent = item.emoji;
          btn.title = item.label;
          btn.setAttribute('aria-label', item.label);
        }
        btn.addEventListener('click', () => {
          state[`${cat}Idx`] = i;
          sound.playPick(i);
          renderOptionRows();
          renderStage();
        });
        box.appendChild(btn);
      });
    };

    fillRow('color', COLORS, state.colorIdx, true);
    fillRow('hat', HATS, state.hatIdx);
    fillRow('wing', WINGS, state.wingIdx);
    fillRow('extra', EXTRAS, state.extraIdx);
    fillRow('bg', BACKGROUNDS, state.bgIdx);
  }

  function randomize() {
    state.colorIdx = Math.floor(Math.random() * COLORS.length);
    state.hatIdx = Math.floor(Math.random() * (HATS.length - 1));
    state.wingIdx = Math.floor(Math.random() * WINGS.length);
    state.extraIdx = Math.floor(Math.random() * EXTRAS.length);
    state.bgIdx = Math.floor(Math.random() * BACKGROUNDS.length);
    sound.playSparkle();
    renderOptionRows();
    renderStage();
  }

  async function saveToGallery() {
    const svg = buildSvg();
    const img = new Image();
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    await new Promise((resolve) => { img.onload = resolve; img.onerror = resolve; });

    const c = document.createElement('canvas');
    c.width = 1000;
    c.height = 800;
    const g = c.getContext('2d');
    g.fillStyle = '#fff5fb';
    g.fillRect(0, 0, 1000, 800);
    g.drawImage(img, 100, 0, 800, 800);

    const profile = getActiveProfile();
    await saveArtwork({
      profileId: profile.id,
      pageTitle: state.hero === 'unicorn' ? 'Dress-Up Unicorn' : 'Dress-Up Princess',
      pageEmoji: state.hero === 'unicorn' ? '🦄' : '👸',
      dataUrl: c.toDataURL('image/png')
    });
    sound.playFanfare();
    launchConfetti();
    showToast(`📸 Saved to ${profile.name}'s Gallery!`);
  }

  container.querySelectorAll('[data-hero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.hero = btn.dataset.hero;
      container.querySelectorAll('[data-hero]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(4);
      renderStage();
    });
  });

  container.querySelector('[data-act="random"]').addEventListener('click', randomize);
  container.querySelector('[data-act="save"]').addEventListener('click', saveToGallery);

  renderOptionRows();
  renderStage();

  return {
    restart() {
      randomize();
    },
    destroy() {}
  };
}
