// Lazy-loaded registry of all 16 ad-free kid mini-games (only loads each game module on tap!)

export const GAME_CATEGORIES = [
  { id: 'all', label: 'All', emoji: '⭐' },
  { id: 'action', label: 'Action', emoji: '🏃' },
  { id: 'puzzle', label: 'Puzzles', emoji: '🧩' },
  { id: '2p', label: '2-Player', emoji: '👯' },
  { id: 'creative', label: 'Creative', emoji: '✨' }
];

export const MINI_GAMES = [
  {
    id: 'princess-jump',
    category: 'action',
    title: 'Princess Jump',
    subtitle: 'Randomized Mario-style castle run!',
    emoji: '👸',
    accent: '#ffc4e8',
    bg: 'linear-gradient(135deg, #fff0f8, #e6f4ff)',
    load: () => import('./princessJump.js').then((m) => m.mountPrincessJump)
  },
  {
    id: 'flappy-unicorn',
    category: 'action',
    title: 'Flappy Unicorn',
    subtitle: 'Tap to fly through rainbow skies!',
    emoji: '🪽',
    accent: '#bae6ff',
    bg: 'linear-gradient(135deg, #e0f4ff, #ffe8f6)',
    load: () => import('./flappyUnicorn.js').then((m) => m.mountFlappyUnicorn)
  },
  {
    id: 'magic-piano',
    category: 'creative',
    title: 'Magic Piano',
    subtitle: 'Play guided songs or make your own!',
    emoji: '🎹',
    accent: '#ffd0e6',
    bg: 'linear-gradient(135deg, #fff0f8, #f2e8ff)',
    load: () => import('./magicPiano.js').then((m) => m.mountMagicPiano)
  },
  {
    id: 'block-drop',
    category: 'action',
    title: 'Rainbow Block Drop',
    subtitle: 'Stack blocks & clear sparkly rows!',
    emoji: '🧱',
    accent: '#ffd0e6',
    bg: 'linear-gradient(135deg, #fff0f8, #efe3ff)',
    load: () => import('./blockDrop.js').then((m) => m.mountBlockDrop)
  },
  {
    id: 'rainbow-snake',
    category: 'action',
    title: 'Rainbow Snake',
    subtitle: 'Eat cupcakes & grow a rainbow tail!',
    emoji: '🐍',
    accent: '#c4f5d2',
    bg: 'linear-gradient(135deg, #eafff2, #fff5fb)',
    load: () => import('./rainbowSnake.js').then((m) => m.mountRainbowSnake)
  },
  {
    id: 'tic-tac-toe',
    category: '2p',
    title: 'Tic-Tac-Toe',
    subtitle: 'Unicorn vs. Crown — 1P or 2P!',
    emoji: '🦄',
    accent: '#ffe0f0',
    bg: 'linear-gradient(135deg, #fff2fa, #fff9e6)',
    load: () => import('./ticTacToe.js').then((m) => m.mountTicTacToe)
  },
  {
    id: 'connect-four',
    category: '2p',
    title: 'Rainbow Connect 4',
    subtitle: 'Drop 4 in a row — 1P or 2P!',
    emoji: '🔴',
    accent: '#d6c7ff',
    bg: 'linear-gradient(135deg, #f3eaff, #fff0f8)',
    load: () => import('./connectFour.js').then((m) => m.mountConnectFour)
  },
  {
    id: 'dress-up',
    category: 'creative',
    title: 'Dress-Up Studio',
    subtitle: 'Crowns, fairy wings & magic wands!',
    emoji: '👗',
    accent: '#ffc4e8',
    bg: 'linear-gradient(135deg, #ffeaf6, #efe8ff)',
    load: () => import('./dressUp.js').then((m) => m.mountDressUp)
  },
  {
    id: 'cupcake-maker',
    category: 'creative',
    title: 'Cupcake & Ice Cream',
    subtitle: 'Decorate treats & chomp them up!',
    emoji: '🧁',
    accent: '#ffe2b8',
    bg: 'linear-gradient(135deg, #fff6e8, #ffebf6)',
    load: () => import('./cupcakeMaker.js').then((m) => m.mountCupcakeMaker)
  },
  {
    id: 'art-puzzle',
    category: 'puzzle',
    title: 'Art Puzzles',
    subtitle: 'Solve Unicorn art or your Gallery!',
    emoji: '🧩',
    accent: '#c4f0ff',
    bg: 'linear-gradient(135deg, #e8f7ff, #f6ebff)',
    load: () => import('./artPuzzle.js').then((m) => m.mountArtPuzzle)
  },
  {
    id: 'memory-match',
    category: 'puzzle',
    title: 'Unicorn Memory',
    subtitle: 'Flip cards to find cute pairs!',
    emoji: '🃏',
    accent: '#d6c7ff',
    bg: 'linear-gradient(135deg, #f4ecff, #e4f3ff)',
    load: () => import('./memoryMatch.js').then((m) => m.mountMemoryMatch)
  },
  {
    id: 'castle-ispy',
    category: 'puzzle',
    title: 'Castle I-Spy',
    subtitle: 'Find 5 hidden fairytale treasures!',
    emoji: '🔍',
    accent: '#ffe49e',
    bg: 'linear-gradient(135deg, #fff8e2, #ebfff2)',
    load: () => import('./castleISpy.js').then((m) => m.mountCastleISpy)
  },
  {
    id: 'bubble-pop',
    category: 'action',
    title: 'Bubble Pop',
    subtitle: 'Pop floating rainbow & star bubbles!',
    emoji: '🫧',
    accent: '#bae6ff',
    bg: 'linear-gradient(135deg, #e7f6ff, #fff0fb)',
    load: () => import('./bubblePop.js').then((m) => m.mountBubblePop)
  },
  {
    id: 'lily-hop',
    category: 'action',
    title: 'Lily-Pad Hop',
    subtitle: 'Hop across floating pond pads!',
    emoji: '🪷',
    accent: '#b8f5cf',
    bg: 'linear-gradient(135deg, #e4fff0, #e6f6ff)',
    load: () => import('./lilyHop.js').then((m) => m.mountLilyHop)
  },
  {
    id: 'peekaboo-pop',
    category: 'action',
    title: 'Peek-a-Boo Pop',
    subtitle: 'Tap friends popping out of mushrooms!',
    emoji: '🍄',
    accent: '#ffd6d6',
    bg: 'linear-gradient(135deg, #fff0f0, #fff8e2)',
    load: () => import('./peekabooPop.js').then((m) => m.mountPeekabooPop)
  },
  {
    id: 'shape-sorter',
    category: 'puzzle',
    title: 'Magic Shapes',
    subtitle: 'Match glowing crowns, hearts & stars!',
    emoji: '🔷',
    accent: '#ffe299',
    bg: 'linear-gradient(135deg, #fff9e6, #ffeef8)',
    load: () => import('./shapeSorter.js').then((m) => m.mountShapeSorter)
  },
  {
    id: 'castle-maze',
    category: 'puzzle',
    title: 'Castle Maze',
    subtitle: 'Guide the unicorn to her castle!',
    emoji: '🏰',
    accent: '#c4f5d2',
    bg: 'linear-gradient(135deg, #ebfff1, #f3ecff)',
    load: () => import('./castleMaze.js').then((m) => m.mountCastleMaze)
  },
  {
    id: 'xylophone',
    category: 'creative',
    title: 'Sparkle Xylophone',
    subtitle: 'Rainbow bars & follow-the-notes!',
    emoji: '🎶',
    accent: '#ffc4e8',
    bg: 'linear-gradient(135deg, #fff2f8, #fff8e1)',
    load: () => import('./xylophone.js').then((m) => m.mountXylophone)
  }
];
