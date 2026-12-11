// Magical kid-friendly palette curated for unicorns, princesses, castles, and rainbows

export const PALETTE = [
  { name: 'Princess Pink', hex: '#ff5ca8' },
  { name: 'Cotton Candy', hex: '#ffa6d6' },
  { name: 'Ruby Red', hex: '#ff4757' },
  { name: 'Sunset Coral', hex: '#ff7f50' },
  { name: 'Tangerine', hex: '#ffa502' },
  { name: 'Crown Gold', hex: '#ffd43b' },
  { name: 'Buttercup', hex: '#fff08a', light: true },
  { name: 'Mint Magic', hex: '#7bed9f' },
  { name: 'Meadow Green', hex: '#2ed573' },
  { name: 'Mermaid Teal', hex: '#1dd1a1' },
  { name: 'Sky Blue', hex: '#54c6ff' },
  { name: 'Royal Blue', hex: '#3b82f6' },
  { name: 'Fairy Lavender', hex: '#c79bff' },
  { name: 'Magic Purple', hex: '#8c52ff' },
  { name: 'Warm Peach', hex: '#ffd1b3', light: true },
  { name: 'Caramel', hex: '#d48c58' },
  { name: 'Cocoa Brown', hex: '#8b5a3c' },
  { name: 'Cloud White', hex: '#ffffff', light: true },
  { name: 'Silver Mist', hex: '#cbd5e1', light: true },
  { name: 'Midnight', hex: '#3d3152' }
];

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
