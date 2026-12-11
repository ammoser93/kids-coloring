// Joyful full-screen confetti shower & cheerful toast banner for "Ta-Da!" celebrations

const CONFETTI_COLORS = [
  '#ff5ca8', '#ffd43b', '#54c6ff', '#2ed573', '#a855f7', '#ff7f50', '#ffffff'
];

export function launchConfetti() {
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  const count = 64;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const isStar = i % 5 === 0;
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = isStar ? 'transparent' : color;
    piece.style.setProperty('--fall-delay', `${Math.random() * 0.45}s`);
    piece.style.setProperty('--fall-dur', `${1.6 + Math.random() * 1.1}s`);
    piece.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 140}px`);
    piece.style.setProperty('--spin', `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360)}deg`);

    if (isStar) {
      piece.textContent = ['✨', '⭐', '💖'][i % 3];
      piece.classList.add('confetti-emoji');
    } else {
      piece.style.width = `${8 + Math.random() * 7}px`;
      piece.style.height = `${12 + Math.random() * 9}px`;
      piece.style.borderRadius = i % 2 === 0 ? '999px' : '3px';
    }

    layer.appendChild(piece);
  }

  setTimeout(() => layer.remove(), 3000);
}

let toastTimer = null;

export function showToast(message) {
  let el = document.getElementById('sparkleToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'sparkleToast';
    el.className = 'sparkle-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('visible');
  }, 2400);
}
