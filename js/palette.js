// Curated palettes: solid colors, shimmering glitters, cute tiled patterns, neon glow pens, and stickers

export const PALETTE = [
  { id: 'pink', type: 'solid', name: 'Princess Pink', hex: '#ff5ca8' },
  { id: 'cotton', type: 'solid', name: 'Cotton Candy', hex: '#ffa6d6' },
  { id: 'ruby', type: 'solid', name: 'Ruby Red', hex: '#ff4757' },
  { id: 'coral', type: 'solid', name: 'Sunset Coral', hex: '#ff7f50' },
  { id: 'orange', type: 'solid', name: 'Tangerine', hex: '#ffa502' },
  { id: 'gold', type: 'solid', name: 'Crown Gold', hex: '#ffd43b' },
  { id: 'butter', type: 'solid', name: 'Buttercup', hex: '#fff08a', light: true },
  { id: 'mint', type: 'solid', name: 'Mint Magic', hex: '#7bed9f' },
  { id: 'meadow', type: 'solid', name: 'Meadow Green', hex: '#2ed573' },
  { id: 'teal', type: 'solid', name: 'Mermaid Teal', hex: '#1dd1a1' },
  { id: 'sky', type: 'solid', name: 'Sky Blue', hex: '#54c6ff' },
  { id: 'royal', type: 'solid', name: 'Royal Blue', hex: '#3b82f6' },
  { id: 'lavender', type: 'solid', name: 'Fairy Lavender', hex: '#c79bff' },
  { id: 'purple', type: 'solid', name: 'Magic Purple', hex: '#8c52ff' },
  { id: 'peach', type: 'solid', name: 'Warm Peach', hex: '#ffd1b3', light: true },
  { id: 'caramel', type: 'solid', name: 'Caramel', hex: '#d48c58' },
  { id: 'cocoa', type: 'solid', name: 'Cocoa Brown', hex: '#8b5a3c' },
  { id: 'white', type: 'solid', name: 'Cloud White', hex: '#ffffff', light: true },
  { id: 'silver', type: 'solid', name: 'Silver Mist', hex: '#cbd5e1', light: true },
  { id: 'midnight', type: 'solid', name: 'Midnight', hex: '#3d3152' }
];

export const GLITTER_PALETTE = [
  { id: 'g-pink', type: 'glitter', name: 'Pink Glitter', hex: '#ff5ca8', colors: ['#ff3d9a', '#ff7ec0', '#ffb8de', '#fff0f8'] },
  { id: 'g-gold', type: 'glitter', name: 'Gold Glitter', hex: '#ffc933', colors: ['#e59d00', '#ffd43b', '#ffea80', '#fffce0'] },
  { id: 'g-purple', type: 'glitter', name: 'Purple Glitter', hex: '#9b5cff', colors: ['#7234e6', '#a46bff', '#d4b3ff', '#f5ecff'] },
  { id: 'g-sky', type: 'glitter', name: 'Ice Blue Glitter', hex: '#4bc0ff', colors: ['#1f9ce6', '#67ceff', '#b3e7ff', '#eef9ff'] },
  { id: 'g-mermaid', type: 'glitter', name: 'Mermaid Glitter', hex: '#1dd1a1', colors: ['#0ea580', '#38e3b7', '#9df7de', '#e9fff8'] },
  { id: 'g-ruby', type: 'glitter', name: 'Ruby Glitter', hex: '#ff4769', colors: ['#d91e46', '#ff5c7c', '#ffa3b6', '#ffebf0'] },
  { id: 'g-mint', type: 'glitter', name: 'Fairy Mint Glitter', hex: '#5ee88d', colors: ['#2dc264', '#72f09d', '#bdfad2', '#effff5'] },
  { id: 'g-rosegold', type: 'glitter', name: 'Rose Gold', hex: '#f4a698', colors: ['#d47b6a', '#f7b2a6', '#ffd9d1', '#fff5f2'] },
  { id: 'g-silver', type: 'glitter', name: 'Diamond Silver', hex: '#c8d4e6', colors: ['#94a3b8', '#cbd5e1', '#e2e8f0', '#ffffff'], light: true },
  { id: 'g-rainbow', type: 'glitter', name: 'Rainbow Glitter', hex: '#ff79c6', rainbow: true, colors: ['#ff5ca8', '#ffd43b', '#5ee88d', '#54c6ff', '#a855f7'] }
];

export const PATTERN_PALETTE = [
  { id: 'p-hearts', type: 'pattern', patternId: 'hearts', name: 'Sweet Hearts', hex: '#ff85c0', preview: 'radial-gradient(circle at 30% 35%, #ff4785 20%, transparent 22%), radial-gradient(circle at 70% 70%, #ff4785 20%, transparent 22%), #ffe3f2' },
  { id: 'p-stars', type: 'pattern', patternId: 'stars', name: 'Magic Stars', hex: '#7cc8ff', preview: 'radial-gradient(circle at 30% 35%, #ffd43b 22%, transparent 24%), radial-gradient(circle at 72% 72%, #ffffff 18%, transparent 20%), #87d0ff' },
  { id: 'p-dots', type: 'pattern', patternId: 'dots', name: 'Polka Dots', hex: '#ff6bb5', preview: 'radial-gradient(#ffffff 26%, transparent 28%) 0 0 / 16px 16px, #ff6bb5' },
  { id: 'p-rainbow', type: 'pattern', patternId: 'rainbow', name: 'Rainbow Stripes', hex: '#ff6bb5', preview: 'repeating-linear-gradient(-45deg, #ff6b9d 0 7px, #ffd43b 7px 14px, #5be38c 14px 21px, #54c6ff 21px 28px, #b27dff 28px 35px)' },
  { id: 'p-candy', type: 'pattern', patternId: 'candy', name: 'Candy Stripes', hex: '#ffa6d6', preview: 'repeating-linear-gradient(45deg, #ff7cc3 0 8px, #ffffff 8px 16px)' },
  { id: 'p-flowers', type: 'pattern', patternId: 'flowers', name: 'Daisy Meadow', hex: '#7bed9f', preview: 'radial-gradient(#ffd43b 16%, #ffffff 18% 32%, transparent 34%) 0 0 / 22px 22px, #8bf0ab' },
  { id: 'p-check', type: 'pattern', patternId: 'check', name: 'Royal Checks', hex: '#c79bff', preview: 'conic-gradient(#c79bff 90deg, #ffffff 90deg 180deg, #c79bff 180deg 270deg, #ffffff 270deg) 0 0 / 20px 20px' },
  { id: 'p-confetti', type: 'pattern', patternId: 'confetti', name: 'Party Confetti', hex: '#fff7e6', light: true, preview: 'radial-gradient(circle at 25% 30%, #ff5ca8 12%, transparent 14%), radial-gradient(circle at 70% 25%, #54c6ff 12%, transparent 14%), radial-gradient(circle at 45% 75%, #ffd43b 12%, transparent 14%), radial-gradient(circle at 80% 70%, #2ed573 12%, transparent 14%), #fff9ed' }
];

export const NEON_PALETTE = [
  { id: 'n-pink', type: 'neon', name: 'Neon Pink', hex: '#ff38b8' },
  { id: 'n-cyan', type: 'neon', name: 'Electric Cyan', hex: '#00f5ff' },
  { id: 'n-yellow', type: 'neon', name: 'Laser Yellow', hex: '#fff238' },
  { id: 'n-green', type: 'neon', name: 'Glow Lime', hex: '#39ff7a' },
  { id: 'n-purple', type: 'neon', name: 'Cosmic Purple', hex: '#bc5cff' },
  { id: 'n-orange', type: 'neon', name: 'Neon Tangerine', hex: '#ff7b1c' },
  { id: 'n-blue', type: 'neon', name: 'Starlight Blue', hex: '#3d8bff' },
  { id: 'n-red', type: 'neon', name: 'Laser Coral', hex: '#ff3b5c' },
  { id: 'n-white', type: 'neon', name: 'Moonbeam White', hex: '#ffffff', light: true },
  { id: 'n-rainbow', type: 'neon', name: 'Rainbow Glow', hex: '#ff38b8', rainbow: true }
];

export const STICKERS = [
  { id: 'unicorn', emoji: '🦄', label: 'Unicorn' },
  { id: 'crown', emoji: '👑', label: 'Crown' },
  { id: 'star', emoji: '⭐', label: 'Star' },
  { id: 'heart', emoji: '💖', label: 'Heart' },
  { id: 'rainbow', emoji: '🌈', label: 'Rainbow' },
  { id: 'butterfly', emoji: '🦋', label: 'Butterfly' },
  { id: 'flower', emoji: '🌸', label: 'Flower' },
  { id: 'gem', emoji: '💎', label: 'Gem' },
  { id: 'fairy', emoji: '🧚', label: 'Fairy' },
  { id: 'castle', emoji: '🏰', label: 'Castle' },
  { id: 'cupcake', emoji: '🧁', label: 'Cupcake' },
  { id: 'bow', emoji: '🎀', label: 'Ribbon Bow' },
  { id: 'moon', emoji: '🌙', label: 'Moon' },
  { id: 'sparkles', emoji: '✨', label: 'Sparkles' },
  { id: 'mermaid', emoji: '🧜‍♀️', label: 'Mermaid' },
  { id: 'dragon', emoji: '🐉', label: 'Dragon' }
];

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Deterministic pseudo-random helper so glitter tiles stay crisp & consistent
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawFourPointStar(ctx, cx, cy, outerR, innerR, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / 4;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawHeart(ctx, cx, cy, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size;
  ctx.moveTo(cx, cy + s * 0.45);
  ctx.bezierCurveTo(cx - s * 0.9, cy - s * 0.1, cx - s * 0.65, cy - s * 0.9, cx, cy - s * 0.35);
  ctx.bezierCurveTo(cx + s * 0.65, cy - s * 0.9, cx + s * 0.9, cy - s * 0.1, cx, cy + s * 0.45);
  ctx.closePath();
  ctx.fill();
}

const patternCache = new Map();

// Build reusable CanvasPattern tiles for glitter and cute patterns
export function getFillStyleForSwatch(ctx, swatch) {
  if (!swatch || swatch.type === 'solid' || swatch.type === 'neon') {
    return swatch ? swatch.hex : '#ff5ca8';
  }

  if (patternCache.has(swatch.id)) {
    return ctx.createPattern(patternCache.get(swatch.id), 'repeat');
  }

  const tile = document.createElement('canvas');
  const size = 96;
  tile.width = size;
  tile.height = size;
  const g = tile.getContext('2d');

  if (swatch.type === 'glitter') {
    if (swatch.rainbow) {
      const grad = g.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, '#ff66b2');
      grad.addColorStop(0.25, '#ffd43b');
      grad.addColorStop(0.5, '#5be38c');
      grad.addColorStop(0.75, '#54c6ff');
      grad.addColorStop(1, '#b27dff');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
    } else {
      g.fillStyle = swatch.hex;
      g.fillRect(0, 0, size, size);
    }

    const rand = mulberry32(swatch.id.split('').reduce((acc, c) => acc * 31 + c.charCodeAt(0), 7));
    const shades = swatch.colors || [swatch.hex, '#ffffff'];

    // Dense sparkling metallic micro-flakes
    for (let i = 0; i < 240; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.4 + rand() * 3.1;
      g.fillStyle = shades[Math.floor(rand() * shades.length)];
      g.globalAlpha = 0.55 + rand() * 0.45;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }

    // Crisp bright twinkle stars
    g.globalAlpha = 0.95;
    for (let i = 0; i < 14; i++) {
      const x = 6 + rand() * (size - 12);
      const y = 6 + rand() * (size - 12);
      const r = 3.5 + rand() * 4;
      drawFourPointStar(g, x, y, r, r * 0.3, '#ffffff');
    }
    g.globalAlpha = 1;
  } else if (swatch.type === 'pattern') {
    switch (swatch.patternId) {
      case 'hearts': {
        g.fillStyle = '#ffe6f3';
        g.fillRect(0, 0, size, size);
        drawHeart(g, 24, 28, 16, '#ff4d94');
        drawHeart(g, 72, 76, 16, '#ff4d94');
        drawHeart(g, 72, 28, 11, '#ff99cc');
        drawHeart(g, 24, 76, 11, '#ff99cc');
        break;
      }
      case 'stars': {
        g.fillStyle = '#73c7ff';
        g.fillRect(0, 0, size, size);
        drawFourPointStar(g, 24, 24, 15, 6, '#ffe047');
        drawFourPointStar(g, 72, 72, 15, 6, '#ffe047');
        drawFourPointStar(g, 72, 24, 10, 4, '#ffffff');
        drawFourPointStar(g, 24, 72, 10, 4, '#ffffff');
        break;
      }
      case 'dots': {
        g.fillStyle = '#ff6bb5';
        g.fillRect(0, 0, size, size);
        g.fillStyle = '#ffffff';
        [[24, 24], [72, 24], [48, 72], [0, 72], [96, 72]].forEach(([x, y]) => {
          g.beginPath();
          g.arc(x, y, 12, 0, Math.PI * 2);
          g.fill();
        });
        break;
      }
      case 'rainbow': {
        const colors = ['#ff6b9d', '#ffaf40', '#ffe047', '#5be38c', '#54c6ff', '#b27dff'];
        const band = size / colors.length;
        for (let i = -colors.length; i < colors.length * 2; i++) {
          g.fillStyle = colors[((i % colors.length) + colors.length) % colors.length];
          g.beginPath();
          const x = i * band;
          g.moveTo(x, 0);
          g.lineTo(x + band + 1, 0);
          g.lineTo(x + band - size + 1, size);
          g.lineTo(x - size, size);
          g.closePath();
          g.fill();
        }
        break;
      }
      case 'candy': {
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, size, size);
        g.fillStyle = '#ff85c8';
        const band = 24;
        for (let i = -4; i < 8; i += 2) {
          g.beginPath();
          const x = i * band;
          g.moveTo(x, 0);
          g.lineTo(x + band, 0);
          g.lineTo(x + band + size, size);
          g.lineTo(x + size, size);
          g.closePath();
          g.fill();
        }
        break;
      }
      case 'flowers': {
        g.fillStyle = '#90f2b0';
        g.fillRect(0, 0, size, size);
        const drawDaisy = (cx, cy, petalColor) => {
          g.fillStyle = petalColor;
          for (let i = 0; i < 5; i++) {
            const a = (Math.PI * 2 * i) / 5;
            g.beginPath();
            g.arc(cx + Math.cos(a) * 9, cy + Math.sin(a) * 9, 7, 0, Math.PI * 2);
            g.fill();
          }
          g.fillStyle = '#ffd43b';
          g.beginPath();
          g.arc(cx, cy, 6.5, 0, Math.PI * 2);
          g.fill();
        };
        drawDaisy(24, 24, '#ffffff');
        drawDaisy(72, 72, '#ff85c0');
        drawDaisy(72, 24, '#ffe680');
        drawDaisy(24, 72, '#ffffff');
        break;
      }
      case 'check': {
        const half = size / 2;
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, size, size);
        g.fillStyle = '#cca6ff';
        g.fillRect(0, 0, half, half);
        g.fillRect(half, half, half, half);
        break;
      }
      case 'confetti': {
        g.fillStyle = '#fffaf0';
        g.fillRect(0, 0, size, size);
        const colors = ['#ff5ca8', '#ffd43b', '#54c6ff', '#2ed573', '#a855f7', '#ff7f50'];
        const rand = mulberry32(4242);
        for (let i = 0; i < 28; i++) {
          g.save();
          g.translate(rand() * size, rand() * size);
          g.rotate(rand() * Math.PI);
          g.fillStyle = colors[i % colors.length];
          if (i % 3 === 0) {
            g.beginPath();
            g.arc(0, 0, 4.5, 0, Math.PI * 2);
            g.fill();
          } else {
            g.fillRect(-6, -3, 12, 6);
          }
          g.restore();
        }
        break;
      }
    }
  }

  patternCache.set(swatch.id, tile);
  return ctx.createPattern(tile, 'repeat');
}
