import { launchConfetti, showToast } from '../celebration.js';

// Rainbow Connect 4 (7x6 board, 1-Player gentle Bot OR 2-Player sibling mode)
const COLS = 7;
const ROWS = 6;

export function mountConnectFour(container, { sound, onScoreChange }) {
  let players = 1;
  let grid = [];
  let turn = 1; // 1 = Pink Heart, 2 = Gold Star
  let finished = false;
  let winCells = new Set();
  let scores = { 1: 0, 2: 0 };
  let botTimer = null;

  container.innerHTML = `
    <div class="c4-layout">
      <div class="game-mode-pills">
        <button type="button" class="mini-pill active" data-p="1">🤖 1 Player</button>
        <button type="button" class="mini-pill" data-p="2">👯 2 Players</button>
      </div>
      <div class="c4-status">💖 Pink's turn — tap a column!</div>
      <div class="c4-board" aria-label="Connect 4 board"></div>
    </div>
  `;

  const statusEl = container.querySelector('.c4-status');
  const boardEl = container.querySelector('.c4-board');

  function syncScore() {
    onScoreChange(`💖 ${scores[1]} – ${scores[2]} ⭐`);
  }

  function findDropRow(col) {
    for (let r = ROWS - 1; r >= 0; r--) {
      if (grid[r][col] === 0) return r;
    }
    return -1;
  }

  function checkWin(r, c, p) {
    const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (const [dr, dc] of dirs) {
      const cells = [[r, c]];
      for (const s of [-1, 1]) {
        let nr = r + dr * s;
        let nc = c + dc * s;
        while (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] === p) {
          cells.push([nr, nc]);
          nr += dr * s;
          nc += dc * s;
        }
      }
      if (cells.length >= 4) return cells;
    }
    return null;
  }

  function pickBotCol() {
    const valid = [];
    for (let c = 0; c < COLS; c++) {
      if (findDropRow(c) >= 0) valid.push(c);
    }
    if (valid.length === 0) return -1;

    // Gentle AI: wins/blocks ~65% of the time, otherwise drops playfully near center
    if (Math.random() < 0.65) {
      for (const p of [2, 1]) {
        for (const c of valid) {
          const r = findDropRow(c);
          grid[r][c] = p;
          const win = checkWin(r, c, p);
          grid[r][c] = 0;
          if (win) return c;
        }
      }
    }
    return valid[Math.floor(Math.random() * valid.length)];
  }

  function render(lastDropKey = '') {
    boardEl.innerHTML = '';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const val = grid[r][c];
        const key = `${r}-${c}`;
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = `c4-cell${val === 1 ? ' p1' : val === 2 ? ' p2' : ''}${winCells.has(key) ? ' win' : ''}${key === lastDropKey ? ' just-dropped' : ''}`;
        cell.setAttribute('aria-label', `Column ${c + 1}`);
        cell.textContent = val === 1 ? '💖' : val === 2 ? '⭐' : '';
        cell.addEventListener('click', () => handleColTap(c));
        boardEl.appendChild(cell);
      }
    }
  }

  function handleColTap(col) {
    if (finished) return;
    if (players === 1 && turn === 2) return;
    dropInCol(col, turn);

    if (!finished && players === 1 && turn === 2) {
      statusEl.textContent = '🤖 Star Bot is dropping...';
      botTimer = setTimeout(() => {
        const botCol = pickBotCol();
        if (botCol >= 0) dropInCol(botCol, 2);
      }, 500);
    }
  }

  function dropInCol(col, p) {
    const r = findDropRow(col);
    if (r < 0) {
      sound.playGentleBoop();
      return;
    }

    grid[r][col] = p;
    sound.playFill(p === 1 ? 5 : 2);

    const win = checkWin(r, col, p);
    if (win) {
      finished = true;
      winCells = new Set(win.map(([wr, wc]) => `${wr}-${wc}`));
      scores[p] += 1;
      syncScore();
      const label = p === 1 ? '💖 Pink Wins!' : '⭐ Gold Star Wins!';
      statusEl.textContent = `🎉 ${label}`;
      render(`${r}-${col}`);
      sound.playFanfare();
      launchConfetti();
      showToast(`🎉 ${label}`);
      return;
    }

    const full = grid[0].every((v) => v !== 0);
    if (full) {
      finished = true;
      statusEl.textContent = '🌈 Board Full — Tie! Tap 🔄 to play again!';
      render(`${r}-${col}`);
      sound.playSparkle();
      return;
    }

    turn = p === 1 ? 2 : 1;
    statusEl.textContent = turn === 1 ? "💖 Pink's turn!" : (players === 2 ? "⭐ Gold Star's turn!" : '🤖 Star Bot...');
    render(`${r}-${col}`);
  }

  function resetBoard() {
    clearTimeout(botTimer);
    grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    turn = 1;
    finished = false;
    winCells = new Set();
    statusEl.textContent = "💖 Pink's turn — tap a column!";
    render();
  }

  container.querySelectorAll('.mini-pill[data-p]').forEach((btn) => {
    btn.addEventListener('click', () => {
      players = Number(btn.dataset.p);
      container.querySelectorAll('.mini-pill[data-p]').forEach((b) => b.classList.toggle('active', b === btn));
      scores = { 1: 0, 2: 0 };
      syncScore();
      sound.playPick(3);
      resetBoard();
    });
  });

  syncScore();
  resetBoard();

  return {
    restart() {
      sound.playSparkle();
      resetBoard();
    },
    destroy() {
      clearTimeout(botTimer);
    }
  };
}
