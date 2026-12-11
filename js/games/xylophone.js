import { launchConfetti, showToast } from '../celebration.js';

// Sparkle Xylophone: Free-play Rainbow Keys + Gentle Follow-Me Melody Game!
const KEYS = [
  { note: 'C', freq: 523.25, color: '#ff4757', heightPct: 100 },
  { note: 'D', freq: 587.33, color: '#ff7f50', heightPct: 94 },
  { note: 'E', freq: 659.25, color: '#ffd43b', heightPct: 88 },
  { note: 'F', freq: 698.46, color: '#2ed573', heightPct: 82 },
  { note: 'G', freq: 783.99, color: '#1dd1a1', heightPct: 76 },
  { note: 'A', freq: 880.0,  color: '#54c6ff', heightPct: 70 },
  { note: 'B', freq: 987.77, color: '#9b6dff', heightPct: 64 },
  { note: 'C2', freq: 1046.5, color: '#ff5ca8', heightPct: 58 }
];

export function mountXylophone(container, { sound, onScoreChange }) {
  let mode = 'free'; // 'free' | 'follow'
  let sequence = [];
  let userIndex = 0;
  let playingDemo = false;
  let round = 0;
  let timers = [];

  container.innerHTML = `
    <div class="xylo-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-xmode="free">🎵 Free Play</button>
        <button type="button" class="mini-pill" data-xmode="follow">🌟 Follow Me</button>
        <button type="button" class="mini-pill replay-demo-btn" hidden>🔊 Hear Again</button>
      </div>
      <div class="xylo-status">Tap the rainbow bars to make magic music! ✨</div>
      <div class="xylo-bars"></div>
    </div>
  `;

  const barsEl = container.querySelector('.xylo-bars');
  const statusEl = container.querySelector('.xylo-status');
  const replayDemoBtn = container.querySelector('.replay-demo-btn');

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function strikeBar(index, fromDemo = false) {
    const key = KEYS[index];
    const bar = barsEl.children[index];
    if (!key || !bar) return;

    sound.playNote(key.freq);
    bar.classList.remove('active-hit');
    void bar.offsetWidth;
    bar.classList.add('active-hit');
    const t = setTimeout(() => bar.classList.remove('active-hit'), 280);
    timers.push(t);

    if (mode === 'follow' && !fromDemo && !playingDemo) {
      checkFollowInput(index);
    }
  }

  function playSequence() {
    clearTimers();
    playingDemo = true;
    statusEl.textContent = '👀 Watch and listen...';

    sequence.forEach((keyIdx, step) => {
      const t = setTimeout(() => {
        strikeBar(keyIdx, true);
      }, 420 + step * 520);
      timers.push(t);
    });

    const endT = setTimeout(() => {
      playingDemo = false;
      userIndex = 0;
      statusEl.textContent = '🎵 Your turn! Tap the glowing notes!';
    }, 520 + sequence.length * 520);
    timers.push(endT);
  }

  function startFollowRound(reset = false) {
    if (reset) {
      round = 0;
      sequence = [Math.floor(Math.random() * 6)];
    }
    sequence.push(Math.floor(Math.random() * 6));
    onScoreChange(`🎵 Round ${round + 1}`);
    playSequence();
  }

  function checkFollowInput(index) {
    if (sequence[userIndex] === index) {
      userIndex += 1;
      if (userIndex === sequence.length) {
        round += 1;
        onScoreChange(`⭐ ${round}`);
        playingDemo = true;
        statusEl.textContent = '🎉 Yay! You played the song!';
        const t = setTimeout(() => {
          sound.playFanfare();
          if (round % 2 === 0) launchConfetti();
          showToast(`🌟 Musical Star! Level ${round}!`);
          const t2 = setTimeout(() => startFollowRound(false), 1200);
          timers.push(t2);
        }, 280);
        timers.push(t);
      }
    } else {
      sound.playGentleBoop();
      statusEl.textContent = 'Oops! Let\'s listen again 🎵';
      const t = setTimeout(playSequence, 700);
      timers.push(t);
    }
  }

  KEYS.forEach((k, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xylo-bar';
    btn.style.setProperty('--bar-color', k.color);
    btn.style.setProperty('--bar-height', `${k.heightPct}%`);
    btn.setAttribute('aria-label', `Note ${k.note}`);
    btn.innerHTML = `<span class="xylo-peg"></span><span class="xylo-note">${k.note.replace('2', '★')}</span><span class="xylo-peg"></span>`;

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (mode === 'follow' && playingDemo) return;
      strikeBar(idx, false);
    });
    barsEl.appendChild(btn);
  });

  container.querySelectorAll('.mini-pill[data-xmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearTimers();
      mode = btn.dataset.xmode;
      container.querySelectorAll('.mini-pill[data-xmode]').forEach((b) => b.classList.toggle('active', b === btn));
      replayDemoBtn.hidden = mode !== 'follow';
      if (mode === 'free') {
        playingDemo = false;
        statusEl.textContent = 'Tap the rainbow bars to make magic music! ✨';
        onScoreChange('🎵 Free Play');
      } else {
        startFollowRound(true);
      }
    });
  });

  replayDemoBtn.addEventListener('click', () => {
    if (mode === 'follow' && !playingDemo) playSequence();
  });

  onScoreChange('🎵 Free Play');

  return {
    restart() {
      clearTimers();
      if (mode === 'follow') {
        startFollowRound(true);
      } else {
        sound.playSparkle();
      }
    },
    destroy() {
      clearTimers();
    }
  };
}
