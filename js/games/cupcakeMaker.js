import { launchConfetti, showToast } from '../celebration.js';

// Magic Cupcake & Ice Cream Maker (Customize, sprinkle, crown, then take silly chomp bites!)
const FLAVORS = [
  { name: 'Strawberry', hex: '#ff85c0' },
  { name: 'Vanilla', hex: '#fff4d4' },
  { name: 'Chocolate', hex: '#8b5a3c' },
  { name: 'Mint Chip', hex: '#7bed9f' },
  { name: 'Cotton Candy', hex: '#87d8ff' },
  { name: 'Lavender', hex: '#c79bff' }
];

const BASES = [
  { name: 'Pink', hex: '#ff6bb5' },
  { name: 'Gold', hex: '#ffd43b' },
  { name: 'Sky', hex: '#54c6ff' },
  { name: 'Waffle', hex: '#e6b17a' },
  { name: 'Purple', hex: '#9b6dff' }
];

const TOPPERS = [
  { id: 'horn', emoji: '🦄', label: 'Unicorn' },
  { id: 'crown', emoji: '👑', label: 'Crown' },
  { id: 'cherry', emoji: '🍒', label: 'Cherry' },
  { id: 'star', emoji: '⭐', label: 'Star' }
];

export function mountCupcakeMaker(container, { sound, onScoreChange }) {
  const state = {
    treat: 'cupcake', // 'cupcake' | 'icecream'
    baseIdx: 0,
    flavorIdx: 0,
    scoops: [0, 4], // For ice cream (up to 3 scoops!)
    sprinkles: true,
    topperId: 'horn',
    bites: 0
  };

  container.innerHTML = `
    <div class="creative-layout">
      <div class="creative-stage-wrap">
        <div class="dressup-stage" aria-label="Sweet treat preview"></div>
      </div>

      <div class="creative-controls">
        <div class="game-mode-pills">
          <button type="button" class="mini-pill active" data-treat="cupcake">🧁 Cupcake</button>
          <button type="button" class="mini-pill" data-treat="icecream">🍦 Ice Cream</button>
          <button type="button" class="mini-pill" data-eat="1">😋 Eat It!</button>
        </div>

        <div class="dress-rows">
          <div class="dress-row" data-row="base"><span class="dress-label">Cup</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-row="flavor"><span class="dress-label">Flavor</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-row="topper"><span class="dress-label">Topper</span><div class="dress-opts"></div></div>
          <div class="dress-row" data-row="sprinkles">
            <span class="dress-label">Extras</span>
            <div class="dress-opts">
              <button type="button" class="mini-pill active sprinkle-btn">🌈 Sprinkles</button>
              <button type="button" class="mini-pill add-scoop-btn" hidden>+ 🍨 Scoop</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const stageEl = container.querySelector('.dressup-stage');
  const sprinkleBtn = container.querySelector('.sprinkle-btn');
  const addScoopBtn = container.querySelector('.add-scoop-btn');

  function buildSvg() {
    const base = BASES[state.baseIdx];
    const flav = FLAVORS[state.flavorIdx];

    let treatSvg = '';
    if (state.treat === 'cupcake') {
      treatSvg = `
        <!-- Plate -->
        <ellipse cx="250" cy="436" rx="145" ry="22" fill="#ffffff" stroke="#e2d1ff" stroke-width="5"/>
        <!-- Wrapper -->
        <path d="M 154 294 L 182 426 Q 250 442 318 426 L 346 294 Z" fill="${base.hex}" stroke="#35234a" stroke-width="6"/>
        <line x1="192" y1="296" x2="208" y2="430" stroke="rgba(255,255,255,0.55)" stroke-width="6"/>
        <line x1="250" y1="296" x2="250" y2="434" stroke="rgba(255,255,255,0.55)" stroke-width="6"/>
        <line x1="308" y1="296" x2="292" y2="430" stroke="rgba(255,255,255,0.55)" stroke-width="6"/>
        <!-- Swirl Frosting Tiers -->
        <ellipse cx="250" cy="278" rx="112" ry="44" fill="${flav.hex}" stroke="#35234a" stroke-width="6"/>
        <ellipse cx="250" cy="226" rx="88" ry="38" fill="${flav.hex}" stroke="#35234a" stroke-width="6"/>
        <ellipse cx="250" cy="180" rx="58" ry="30" fill="${flav.hex}" stroke="#35234a" stroke-width="6"/>`;
    } else {
      const scoopSvgs = state.scoops.map((fIdx, i) => {
        const sc = FLAVORS[fIdx % FLAVORS.length];
        const cy = 278 - i * 62;
        return `<circle cx="250" cy="${cy}" r="58" fill="${sc.hex}" stroke="#35234a" stroke-width="6"/>`;
      }).join('');
      treatSvg = `
        <!-- Ice Cream Cone -->
        <polygon points="184,292 316,292 250,456" fill="${base.hex}" stroke="#35234a" stroke-width="6" stroke-linejoin="round"/>
        <line x1="204" y1="322" x2="288" y2="358" stroke="rgba(53,35,74,0.22)" stroke-width="4"/>
        <line x1="296" y1="322" x2="212" y2="358" stroke="rgba(53,35,74,0.22)" stroke-width="4"/>
        ${scoopSvgs}`;
    }

    // Colorful Sprinkles
    let sprinkleSvg = '';
    if (state.sprinkles) {
      const dots = [
        [205, 224, '#ff4757'], [238, 192, '#ffd43b'], [286, 232, '#54c6ff'],
        [258, 258, '#2ed573'], [190, 272, '#a855f7'], [304, 272, '#ff5ca8'],
        [232, 276, '#ffffff'], [274, 198, '#ff7f50']
      ];
      sprinkleSvg = dots.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="#ffffff" stroke-width="1.5"/>`).join('');
    }

    // Topper
    const topY = state.treat === 'cupcake' ? 142 : (230 - (state.scoops.length - 1) * 62);
    let topperSvg = '';
    if (state.topperId === 'horn') {
      topperSvg = `
        <path d="M 192 ${topY + 26} L 170 ${topY - 26} L 222 ${topY + 6} Z" fill="#ffffff" stroke="#35234a" stroke-width="5"/>
        <path d="M 308 ${topY + 26} L 330 ${topY - 26} L 278 ${topY + 6} Z" fill="#ffffff" stroke="#35234a" stroke-width="5"/>
        <polygon points="250,${topY - 58} 228,${topY + 14} 272,${topY + 14}" fill="#ffd43b" stroke="#35234a" stroke-width="5" stroke-linejoin="round"/>`;
    } else if (state.topperId === 'crown') {
      topperSvg = `<text x="220" y="${topY + 14}" font-size="60">👑</text>`;
    } else if (state.topperId === 'cherry') {
      topperSvg = `<text x="222" y="${topY + 14}" font-size="56">🍒</text>`;
    } else {
      topperSvg = `<text x="222" y="${topY + 14}" font-size="58">⭐</text>`;
    }

    // Funny chomp bite cutouts when kids press "Eat It!"
    let biteSvg = '';
    if (state.bites >= 1) biteSvg += `<circle cx="315" cy="215" r="56" fill="#fff5fb"/>`;
    if (state.bites >= 2) biteSvg += `<circle cx="195" cy="235" r="64" fill="#fff5fb"/>`;
    if (state.bites >= 3) {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
        <rect width="500" height="500" fill="#fff5fb"/>
        <text x="250" y="220" text-anchor="middle" font-size="110">😋</text>
        <text x="250" y="330" text-anchor="middle" font-size="34" font-weight="800" fill="#ff5ca8" font-family="Fredoka, system-ui, sans-serif">Yummy! All Gone!</text>
      </svg>`;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#fff5fb"/>
      ${treatSvg}${sprinkleSvg}${topperSvg}${biteSvg}
    </svg>`;
  }

  function render() {
    stageEl.innerHTML = buildSvg();
    addScoopBtn.hidden = state.treat !== 'icecream';
    sprinkleBtn.classList.toggle('active', state.sprinkles);
    onScoreChange(state.treat === 'cupcake' ? '🧁 Cupcake' : '🍦 Ice Cream');
  }

  function renderPickers() {
    const baseBox = container.querySelector('[data-row="base"] .dress-opts');
    baseBox.innerHTML = '';
    BASES.forEach((b, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dress-opt${i === state.baseIdx ? ' selected' : ''}`;
      btn.style.background = b.hex;
      btn.title = b.name;
      btn.addEventListener('click', () => {
        state.baseIdx = i;
        state.bites = 0;
        sound.playPick(i);
        renderPickers();
        render();
      });
      baseBox.appendChild(btn);
    });

    const flavBox = container.querySelector('[data-row="flavor"] .dress-opts');
    flavBox.innerHTML = '';
    FLAVORS.forEach((f, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dress-opt${i === state.flavorIdx ? ' selected' : ''}`;
      btn.style.background = f.hex;
      btn.title = f.name;
      btn.addEventListener('click', () => {
        state.flavorIdx = i;
        if (state.treat === 'icecream') {
          state.scoops[state.scoops.length - 1] = i;
        }
        state.bites = 0;
        sound.playPick(i);
        renderPickers();
        render();
      });
      flavBox.appendChild(btn);
    });

    const topBox = container.querySelector('[data-row="topper"] .dress-opts');
    topBox.innerHTML = '';
    TOPPERS.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dress-opt${t.id === state.topperId ? ' selected' : ''}`;
      btn.textContent = t.emoji;
      btn.title = t.label;
      btn.addEventListener('click', () => {
        state.topperId = t.id;
        state.bites = 0;
        sound.playSticker();
        renderPickers();
        render();
      });
      topBox.appendChild(btn);
    });
  }

  container.querySelectorAll('[data-treat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.treat = btn.dataset.treat;
      state.bites = 0;
      container.querySelectorAll('[data-treat]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playPick(3);
      render();
    });
  });

  sprinkleBtn.addEventListener('click', () => {
    state.sprinkles = !state.sprinkles;
    state.bites = 0;
    sound.playSparkle();
    render();
  });

  addScoopBtn.addEventListener('click', () => {
    state.bites = 0;
    if (state.scoops.length < 3) {
      state.scoops.push(state.flavorIdx);
    } else {
      state.scoops = [state.flavorIdx];
    }
    sound.playFill(state.scoops.length);
    render();
  });

  container.querySelector('[data-eat="1"]').addEventListener('click', () => {
    if (state.bites >= 3) {
      state.bites = 0;
      sound.playSparkle();
      render();
      return;
    }
    state.bites += 1;
    sound.playSticker();
    render();
    if (state.bites === 3) {
      sound.playFanfare();
      launchConfetti();
      showToast('😋 Chomp chomp! Yummy!!');
    }
  });

  renderPickers();
  render();

  return {
    restart() {
      state.bites = 0;
      state.scoops = [0, 4];
      sound.playSparkle();
      render();
    },
    destroy() {}
  };
}
