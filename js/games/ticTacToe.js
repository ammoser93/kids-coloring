import { launchConfetti, showToast } from '../celebration.js';

// Unicorn vs. Crown Tic-Tac-Toe (1-Player vs gentle Magic Bot OR 2-Player pass-and-play)
const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

export function mountTicTacToe(container, { sound, onScoreChange }) {
  let players = 1; // 1 = vs Bot, 2 = 2 Players
  let board = Array(9).fill(null);
  let turn = 'U'; // 'U' = 🦄, 'C' = 👑
  let finished = false;
  let winLine = [];
  let scores = { U: 0, C: 0 };
  let botTimer = null;

  container.innerHTML = `
    <div class="ttt-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-p="1">🤖 1 Player</button>
        <button type="button" class="mini-pill" data-p="2">👯 2 Players</button>
      </div>
      <div class="ttt-status">🦄 Unicorn's turn!</div>
      <div class="ttt-board" role="grid" aria-label="Tic Tac Toe board"></div>
    </div>
  `;

  const statusEl = container.querySelector('.ttt-status');
  const boardEl = container.querySelector('.ttt-board');

  function updateScoreLabel() {
    onScoreChange(`🦄 ${scores.U} – ${scores.C} 👑`);
  }

  function findWinner(b) {
    for (const line of WINS) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { winner: b[a], line };
      }
    }
    return null;
  }

  function pickBotMove() {
    const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
    if (empty.length === 0) return -1;

    // 65% chance to play smart (win or block), 35% playful random so young kids can win often!
    if (Math.random() < 0.65) {
      for (const sym of ['C', 'U']) {
        for (const i of empty) {
          const copy = [...board];
          copy[i] = sym;
          if (findWinner(copy)) return i;
        }
      }
    }
    return empty[Math.floor(Math.random() * empty.length)];
  }

  function render() {
    boardEl.innerHTML = '';
    board.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ttt-cell${winLine.includes(idx) ? ' win-cell' : ''}${val ? ' taken' : ''}`;
      btn.setAttribute('aria-label', `Square ${idx + 1}`);
      btn.textContent = val === 'U' ? '🦄' : val === 'C' ? '👑' : '';
      btn.addEventListener('click', () => handleTap(idx));
      boardEl.appendChild(btn);
    });
  }

  function handleTap(idx) {
    if (finished || board[idx]) return;
    if (players === 1 && turn === 'C') return;

    place(idx, turn);
    if (!finished && players === 1 && turn === 'C') {
      statusEl.textContent = '🤖 Crown Bot is thinking...';
      botTimer = setTimeout(() => {
        const move = pickBotMove();
        if (move >= 0) place(move, 'C');
      }, 480);
    }
  }

  function place(idx, sym) {
    board[idx] = sym;
    sound.playPick(sym === 'U' ? 4 : 2);

    const res = findWinner(board);
    if (res) {
      finished = true;
      winLine = res.line;
      scores[res.winner] += 1;
      updateScoreLabel();
      const label = res.winner === 'U' ? '🦄 Unicorn Wins!' : '👑 Crown Wins!';
      statusEl.textContent = `🎉 ${label}`;
      render();
      sound.playFanfare();
      launchConfetti();
      showToast(`🎉 ${label}`);
      return;
    }

    if (board.every(Boolean)) {
      finished = true;
      statusEl.textContent = '🌈 Friendly Tie! Tap 🔄 to play again!';
      render();
      sound.playSparkle();
      return;
    }

    turn = sym === 'U' ? 'C' : 'U';
    statusEl.textContent = turn === 'U' ? "🦄 Unicorn's turn!" : (players === 2 ? "👑 Crown's turn!" : '🤖 Crown Bot...');
    render();
  }

  function resetRound() {
    clearTimeout(botTimer);
    board = Array(9).fill(null);
    turn = 'U';
    finished = false;
    winLine = [];
    statusEl.textContent = "🦄 Unicorn's turn!";
    render();
  }

  container.querySelectorAll('.mini-pill[data-p]').forEach((btn) => {
    btn.addEventListener('click', () => {
      players = Number(btn.dataset.p);
      container.querySelectorAll('.mini-pill[data-p]').forEach((b) => b.classList.toggle('active', b === btn));
      scores = { U: 0, C: 0 };
      updateScoreLabel();
      sound.playPick(3);
      resetRound();
    });
  });

  updateScoreLabel();
  resetRound();

  return {
    restart() {
      sound.playSparkle();
      resetRound();
    },
    destroy() {
      clearTimeout(botTimer);
    }
  };
}
