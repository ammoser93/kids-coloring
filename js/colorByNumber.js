// Guided Color-by-Number pages (1000x800) with explicit region seed points & kid-friendly palettes (numbers 1-6)

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';

export const COLOR_BY_NUMBER_PAGES = [
  {
    id: 'cbn-rainbow-heart',
    title: 'Rainbow Heart',
    emoji: '💖',
    accent: '#ffc4e8',
    palette: [
      { num: 1, name: 'Pink', hex: '#ff5ca8' },
      { num: 2, name: 'Yellow', hex: '#ffd43b' },
      { num: 3, name: 'Green', hex: '#2ed573' },
      { num: 4, name: 'Sky Blue', hex: '#54c6ff' },
      { num: 5, name: 'Purple', hex: '#9b6dff' },
      { num: 6, name: 'Orange', hex: '#ffa502' }
    ],
    targets: [
      { num: 4, x: 110, y: 120 },  // Sky background
      { num: 1, x: 500, y: 185 },  // Outer rainbow band
      { num: 6, x: 500, y: 245 },  // 2nd rainbow band
      { num: 2, x: 500, y: 305 },  // 3rd rainbow band
      { num: 3, x: 500, y: 365 },  // 4th rainbow band
      { num: 5, x: 500, y: 425 },  // Inner rainbow band
      { num: 1, x: 500, y: 560 },  // Center Heart
      { num: 2, x: 175, y: 540 },  // Left Cloud
      { num: 2, x: 825, y: 540 },  // Right Cloud
      { num: 2, x: 170, y: 230 },  // Left Star
      { num: 2, x: 830, y: 230 }   // Right Star
    ],
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>
      <!-- Rainbow Arcs -->
      <path d="M 110 540 A 390 390 0 0 1 890 540 L 830 540 A 330 330 0 0 0 170 540 Z" fill="#ffffff" ${LINE}/>
      <path d="M 170 540 A 330 330 0 0 1 830 540 L 770 540 A 270 270 0 0 0 230 540 Z" fill="#ffffff" ${LINE}/>
      <path d="M 230 540 A 270 270 0 0 1 770 540 L 710 540 A 210 210 0 0 0 290 540 Z" fill="#ffffff" ${LINE}/>
      <path d="M 290 540 A 210 210 0 0 1 710 540 L 650 540 A 150 150 0 0 0 350 540 Z" fill="#ffffff" ${LINE}/>
      <path d="M 350 540 A 150 150 0 0 1 650 540 L 590 540 A 90 90 0 0 0 410 540 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Clouds -->
      <path d="M 78 596 C 52 596 46 552 78 534 C 76 492 126 468 164 492 C 192 460 260 472 268 514 C 304 520 314 570 282 592 C 272 596 246 596 226 596 Z" fill="#ffffff" ${LINE}/>
      <path d="M 718 596 C 686 570 696 520 732 514 C 740 472 808 460 836 492 C 874 468 924 492 922 534 C 954 552 948 596 922 596 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Center Heart -->
      <path d="M 366 530 C 366 446 474 434 500 496 C 526 434 634 446 634 530 C 634 624 500 714 500 714 C 500 714 366 624 366 530 Z" fill="#ffffff" ${LINE}/>

      <!-- Stars -->
      <path d="M 170 176 L 188 218 L 234 224 L 198 254 L 208 298 L 170 274 L 132 298 L 142 254 L 106 224 L 152 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 830 176 L 848 218 L 894 224 L 858 254 L 868 298 L 830 274 L 792 298 L 802 254 L 766 224 L 812 218 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'cbn-crown',
    title: 'Princess Tiara',
    emoji: '👑',
    accent: '#ffe49e',
    palette: [
      { num: 1, name: 'Gold', hex: '#ffd43b' },
      { num: 2, name: 'Pink', hex: '#ff5ca8' },
      { num: 3, name: 'Purple', hex: '#9b6dff' },
      { num: 4, name: 'Sky Blue', hex: '#54c6ff' },
      { num: 5, name: 'Mint', hex: '#7bed9f' }
    ],
    targets: [
      { num: 5, x: 90, y: 120 },   // Background
      { num: 1, x: 500, y: 370 },  // Main crown body
      { num: 3, x: 500, y: 590 },  // Crown base band
      { num: 2, x: 500, y: 465 },  // Center heart jewel
      { num: 4, x: 318, y: 468 },  // Left diamond
      { num: 4, x: 682, y: 468 },  // Right diamond
      { num: 2, x: 184, y: 244 },  // Left pearl
      { num: 4, x: 500, y: 158 },  // Center top pearl
      { num: 2, x: 816, y: 244 },  // Right pearl
      { num: 1, x: 320, y: 590 },  // Left band gem
      { num: 1, x: 680, y: 590 }   // Right band gem
    ],
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Crown Body -->
      <path d="M 220 538 L 184 282 L 352 406 L 500 202 L 648 406 L 816 282 L 780 538 Z" fill="#ffffff" ${LINE}/>

      <!-- Pearls on Peaks -->
      <circle cx="184" cy="244" r="40" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="158" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="816" cy="244" r="40" fill="#ffffff" ${LINE}/>

      <!-- Crown Band -->
      <path d="M 210 534 Q 500 564 790 534 L 806 644 Q 500 678 194 644 Z" fill="#ffffff" ${LINE}/>

      <!-- Center Heart Gem -->
      <path d="M 432 454 C 432 408 492 402 500 436 C 508 402 568 408 568 454 C 568 504 500 546 500 546 C 500 546 432 504 432 454 Z" fill="#ffffff" ${LINE}/>

      <!-- Side Diamonds -->
      <polygon points="318,412 362,468 318,524 274,468" fill="#ffffff" ${LINE}/>
      <polygon points="682,412 726,468 682,524 638,468" fill="#ffffff" ${LINE}/>

      <!-- Band Gems -->
      <circle cx="320" cy="594" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="680" cy="594" r="32" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'cbn-castle',
    title: 'Magic Tower',
    emoji: '🏰',
    accent: '#d6c7ff',
    palette: [
      { num: 1, name: 'Sky Blue', hex: '#54c6ff' },
      { num: 2, name: 'Meadow Green', hex: '#2ed573' },
      { num: 3, name: 'Lavender', hex: '#c79bff' },
      { num: 4, name: 'Pink', hex: '#ff5ca8' },
      { num: 5, name: 'Gold', hex: '#ffd43b' },
      { num: 6, name: 'Warm Brown', hex: '#b57b52' }
    ],
    targets: [
      { num: 1, x: 100, y: 120 },  // Sky
      { num: 5, x: 170, y: 160 },  // Sun
      { num: 2, x: 180, y: 720 },  // Hill
      { num: 4, x: 500, y: 210 },  // Center roof
      { num: 4, x: 280, y: 340 },  // Left roof
      { num: 4, x: 720, y: 340 },  // Right roof
      { num: 5, x: 534, y: 74 },   // Top flag
      { num: 3, x: 500, y: 400 },  // Center castle wall
      { num: 3, x: 280, y: 520 },  // Left tower
      { num: 3, x: 720, y: 520 },  // Right tower
      { num: 6, x: 500, y: 590 },  // Castle gate
      { num: 5, x: 500, y: 340 }   // Top window
    ],
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>
      <!-- Sun -->
      <circle cx="170" cy="160" r="64" fill="#ffffff" ${LINE}/>
      <!-- Hill -->
      <path d="M -10 656 Q 500 600 1010 656 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Flag -->
      <line x1="500" y1="112" x2="500" y2="42" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <polygon points="500,44 590,74 500,104" fill="#ffffff" ${LINE}/>

      <!-- Left & Right Towers -->
      <rect x="210" y="388" width="140" height="278" fill="#ffffff" ${LINE}/>
      <polygon points="184,392 280,248 376,392" fill="#ffffff" ${LINE}/>

      <rect x="650" y="388" width="140" height="278" fill="#ffffff" ${LINE}/>
      <polygon points="624,392 720,248 816,392" fill="#ffffff" ${LINE}/>

      <!-- Center Tall Tower -->
      <rect x="350" y="278" width="300" height="388" fill="#ffffff" ${LINE}/>
      <polygon points="326,282 500,112 674,282" fill="#ffffff" ${LINE}/>

      <!-- Window & Grand Door -->
      <path d="M 464 396 L 464 342 A 36 36 0 0 1 536 342 L 536 396 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 666 L 426 572 A 74 74 0 0 1 574 572 L 574 666 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'cbn-butterfly',
    title: 'Color Butterfly',
    emoji: '🦋',
    accent: '#c4f0ff',
    palette: [
      { num: 1, name: 'Pink', hex: '#ff5ca8' },
      { num: 2, name: 'Purple', hex: '#9b6dff' },
      { num: 3, name: 'Yellow', hex: '#ffd43b' },
      { num: 4, name: 'Sky Blue', hex: '#54c6ff' },
      { num: 5, name: 'Mint', hex: '#7bed9f' }
    ],
    targets: [
      { num: 5, x: 90, y: 120 },   // Background
      { num: 1, x: 350, y: 260 },  // Upper left wing
      { num: 1, x: 650, y: 260 },  // Upper right wing
      { num: 3, x: 248, y: 280 },  // Left upper circle
      { num: 3, x: 752, y: 280 },  // Right upper circle
      { num: 2, x: 320, y: 540 },  // Lower left wing
      { num: 2, x: 680, y: 540 },  // Lower right wing
      { num: 4, x: 348, y: 590 },  // Left lower circle
      { num: 4, x: 652, y: 590 },  // Right lower circle
      { num: 3, x: 500, y: 460 },  // Body
      { num: 4, x: 500, y: 250 }   // Head
    ],
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Antennae -->
      <path d="M 476 210 C 454 144 416 112 384 122" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 524 210 C 546 144 584 112 616 122" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>

      <!-- Upper Wings -->
      <path d="M 476 312 C 378 164 162 124 128 244 C 102 336 178 446 318 458 C 392 464 446 440 476 418 Z" fill="#ffffff" ${LINE}/>
      <path d="M 524 312 C 622 164 838 124 872 244 C 898 336 822 446 682 458 C 608 464 554 440 524 418 Z" fill="#ffffff" ${LINE}/>

      <!-- Upper Wing Circles -->
      <circle cx="248" cy="280" r="68" fill="#ffffff" ${LINE}/>
      <circle cx="752" cy="280" r="68" fill="#ffffff" ${LINE}/>

      <!-- Lower Wings -->
      <path d="M 476 426 C 374 436 228 476 226 584 C 224 666 320 716 402 666 C 452 634 472 568 478 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 524 426 C 626 436 772 476 774 584 C 776 666 680 716 598 666 C 548 634 528 568 522 518 Z" fill="#ffffff" ${LINE}/>

      <!-- Lower Wing Circles -->
      <circle cx="348" cy="590" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="652" cy="590" r="56" fill="#ffffff" ${LINE}/>

      <!-- Body & Head -->
      <rect x="462" y="294" width="76" height="316" rx="38" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="252" r="58" fill="#ffffff" ${LINE}/>
    </svg>`
  }
];
