import { mountBlockDrop } from './blockDrop.js';
import { mountMemoryMatch } from './memoryMatch.js';
import { mountBubblePop } from './bubblePop.js';
import { mountShapeSorter } from './shapeSorter.js';
import { mountCastleMaze } from './castleMaze.js';
import { mountXylophone } from './xylophone.js';

export const MINI_GAMES = [
  {
    id: 'block-drop',
    title: 'Rainbow Block Drop',
    subtitle: 'Stack blocks & clear sparkly rows!',
    emoji: '🧱',
    accent: '#ffd0e6',
    bg: 'linear-gradient(135deg, #fff0f8, #efe3ff)',
    mount: mountBlockDrop
  },
  {
    id: 'memory-match',
    title: 'Unicorn Memory',
    subtitle: 'Flip cards to find cute pairs!',
    emoji: '🃏',
    accent: '#d6c7ff',
    bg: 'linear-gradient(135deg, #f4ecff, #e4f3ff)',
    mount: mountMemoryMatch
  },
  {
    id: 'bubble-pop',
    title: 'Bubble Pop',
    subtitle: 'Pop floating rainbow & star bubbles!',
    emoji: '🫧',
    accent: '#bae6ff',
    bg: 'linear-gradient(135deg, #e7f6ff, #fff0fb)',
    mount: mountBubblePop
  },
  {
    id: 'shape-sorter',
    title: 'Magic Shapes',
    subtitle: 'Match glowing crowns, hearts & stars!',
    emoji: '🔷',
    accent: '#ffe299',
    bg: 'linear-gradient(135deg, #fff9e6, #ffeef8)',
    mount: mountShapeSorter
  },
  {
    id: 'castle-maze',
    title: 'Castle Maze',
    subtitle: 'Guide the unicorn to her castle!',
    emoji: '🏰',
    accent: '#c4f5d2',
    bg: 'linear-gradient(135deg, #ebfff1, #f3ecff)',
    mount: mountCastleMaze
  },
  {
    id: 'xylophone',
    title: 'Sparkle Xylophone',
    subtitle: 'Play rainbow songs & follow notes!',
    emoji: '🎹',
    accent: '#ffc4e8',
    bg: 'linear-gradient(135deg, #fff2f8, #fff8e1)',
    mount: mountXylophone
  }
];
