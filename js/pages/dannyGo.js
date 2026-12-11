// Original hand-crafted SVG coloring pages (1000x800) for the Danny Go! theme
// Crisp closed shapes and painter-order occlusion for clean tap-to-fill coloring

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const DANNY_GO_PAGES = [
  {
    id: 'dg-danny',
    theme: 'danny-go',
    title: 'Danny Go! Dance Hero',
    emoji: '⚡',
    accent: '#bfe8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Dance stage floor -->
      <path d="M -10 690 Q 500 640 1010 690 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big energetic lightning bolts -->
      <polygon points="150,100 100,220 148,220 116,320 218,194 166,194 206,100" fill="#ffffff" ${LINE}/>
      <polygon points="846,110 798,224 844,224 812,320 912,196 862,196 900,110" fill="#ffffff" ${LINE}/>

      <!-- Floating stars & musical notes -->
      <path d="M 155 460 L 170 494 L 208 498 L 178 522 L 188 560 L 155 538 L 122 560 L 132 522 L 102 498 L 140 494 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 440 L 866 472 L 902 476 L 874 498 L 882 532 L 852 512 L 822 532 L 830 498 L 802 476 L 838 472 Z" fill="#ffffff" ${THIN}/>

      <!-- Beamed music note top-left -->
      <path d="M 248 214 L 248 118 L 328 100 L 328 196 L 310 196 L 310 124 L 266 134 L 266 214 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="242" cy="220" rx="24" ry="18" transform="rotate(-18 242 220)" fill="#ffffff" ${THIN}/>
      <ellipse cx="304" cy="202" rx="24" ry="18" transform="rotate(-18 304 202)" fill="#ffffff" ${THIN}/>

      <!-- Single eighth note right -->
      <path d="M 730 356 L 730 248 C 756 254 784 268 784 300 C 766 286 752 284 748 286 L 748 356 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="722" cy="362" rx="26" ry="19" transform="rotate(-18 722 362)" fill="#ffffff" ${THIN}/>

      <!-- Jumping Legs (dynamic dance pose!) -->
      <path d="M 426 510 L 348 594 L 392 630 L 478 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 510 L 654 584 L 614 624 L 522 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Dance Sneakers -->
      <path d="M 288 618 C 282 590 318 574 352 586 L 394 618 C 402 642 384 664 354 664 L 304 656 C 290 652 288 634 288 618 Z" fill="#ffffff" ${LINE}/>
      <path d="M 290 638 L 392 644 L 386 662 L 296 656 Z" fill="#ffffff" ${THIN}/>

      <path d="M 712 608 C 718 580 682 566 648 578 L 606 610 C 598 634 616 656 646 656 L 696 648 C 710 644 712 626 712 608 Z" fill="#ffffff" ${LINE}/>
      <path d="M 608 634 L 710 628 L 704 648 L 614 654 Z" fill="#ffffff" ${THIN}/>

      <!-- Pumping Dance Arms -->
      <path d="M 412 396 L 306 346 L 266 266 L 314 248 L 350 312 L 428 346 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 396 L 694 346 L 734 266 L 686 248 L 650 312 L 572 346 Z" fill="#ffffff" ${LINE}/>

      <!-- Hands / Mittens -->
      <circle cx="284" cy="242" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="256" cy="252" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="716" cy="242" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="744" cy="252" r="14" fill="#ffffff" ${THIN}/>

      <!-- T-Shirt Sleeves & Torso -->
      <path d="M 416 332 L 352 362 L 378 418 L 424 398 Z" fill="#ffffff" ${LINE}/>
      <path d="M 584 332 L 648 362 L 622 418 L 576 398 Z" fill="#ffffff" ${LINE}/>
      <path d="M 414 332 Q 500 356 586 332 L 598 524 Q 500 546 402 524 Z" fill="#ffffff" ${LINE}/>

      <!-- Shorts / Belt Band -->
      <path d="M 404 494 Q 500 512 596 494 L 592 544 Q 500 562 408 544 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Lightning Bolt on Shirt -->
      <polygon points="512,370 468,434 504,434 484,496 544,422 508,422 532,370" fill="#ffffff" ${THIN}/>

      <!-- Neck -->
      <rect x="472" y="294" width="56" height="52" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Ears -->
      <circle cx="386" cy="222" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="614" cy="222" r="24" fill="#ffffff" ${LINE}/>

      <!-- Head -->
      <ellipse cx="500" cy="224" rx="112" ry="102" fill="#ffffff" ${LINE}/>

      <!-- Spiky Swept-Up Hair -->
      <path d="M 390 198 C 384 146 416 112 456 122 L 484 74 L 512 114 L 566 76 L 562 124 L 616 108 L 598 158 C 618 168 618 192 608 206 C 580 176 542 162 500 162 C 458 162 418 176 390 198 Z" fill="#ffffff" ${LINE}/>

      <!-- Signature Wrap-Around Visor Sunglasses -->
      <path d="M 384 196 Q 500 174 616 196 L 606 254 C 580 264 534 260 516 244 Q 500 232 484 244 C 466 260 420 264 394 254 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 208 Q 500 190 598 208 L 592 242 C 568 248 532 246 516 232 Q 500 220 484 232 C 468 246 432 248 408 242 Z" fill="#ffffff" ${THIN}/>
      <!-- Fun shine stripe on visor -->
      <path d="M 430 212 L 456 236 M 536 206 L 560 234" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Big Cheerful Nose & Open Grin -->
      <path d="M 494 252 Q 500 264 508 252" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 454 274 Q 500 286 546 274 C 542 308 458 308 454 274 Z" fill="#ffffff" ${THIN}/>
      <path d="M 476 296 Q 500 284 524 296" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Motion bounce arcs under sneakers -->
      <path d="M 294 694 Q 344 714 394 696 M 608 686 Q 658 708 708 688" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-floor-is-lava',
    theme: 'danny-go',
    title: 'The Floor Is Lava!',
    emoji: '🌋',
    accent: '#ffd0b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cartoon Sun top-left -->
      <circle cx="136" cy="128" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 136 52 L 136 64 M 136 192 L 136 204 M 60 128 L 72 128 M 200 128 L 212 128 M 82 74 L 92 84 M 180 172 L 190 182 M 190 74 L 180 84 M 92 172 L 82 182" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Volcanic Smoke Puff Clouds -->
      <path d="M 332 152 C 304 152 292 116 320 102 C 322 70 368 58 394 82 C 420 56 474 68 476 106 C 504 114 504 154 472 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 548 164 C 522 162 516 126 544 114 C 546 84 590 74 614 96 C 640 74 686 88 686 122 C 712 132 708 168 676 172 Z" fill="#ffffff" ${LINE}/>

      <!-- Erupting Lava Splashes & Droplets -->
      <path d="M 442 248 C 402 180 344 166 308 206 C 288 228 312 252 332 232 C 352 212 388 218 410 264 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 248 C 598 178 656 164 694 206 C 714 228 690 254 670 232 C 650 212 614 218 590 264 Z" fill="#ffffff" ${LINE}/>
      <path d="M 482 244 C 468 188 478 134 502 128 C 526 134 536 188 522 244 Z" fill="#ffffff" ${LINE}/>
      <path d="M 252 254 C 242 284 274 294 278 268 C 280 256 262 242 252 254 Z" fill="#ffffff" ${THIN}/>
      <path d="M 746 258 C 734 288 766 298 772 272 C 774 260 756 246 746 258 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant Volcano Mountain -->
      <path d="M 164 560 C 266 470 348 360 398 238 L 602 238 C 652 360 734 470 836 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Dripping Molten Lava Cap on Volcano -->
      <path d="M 398 238 Q 500 262 602 238 L 626 304 C 608 326 588 308 576 346 C 562 390 534 388 524 344 C 514 304 494 316 482 366 C 468 416 436 410 430 356 C 424 312 402 332 374 304 Z" fill="#ffffff" ${LINE}/>

      <!-- Rocky Ledge & Palm Tree on Right -->
      <path d="M 814 492 C 804 426 832 374 872 342 L 896 354 C 862 388 846 434 852 492 Z" fill="#ffffff" ${LINE}/>
      <path d="M 818 452 L 850 452 M 822 414 L 858 418 M 838 380 L 872 390" fill="none" ${THIN}/>
      <!-- Palm Fronds -->
      <path d="M 884 346 C 836 312 786 320 762 354 C 800 348 840 352 880 358 Z" fill="#ffffff" ${LINE}/>
      <path d="M 884 346 C 858 294 812 276 776 290 C 814 302 848 320 878 352 Z" fill="#ffffff" ${LINE}/>
      <path d="M 884 346 C 912 292 958 282 982 308 C 950 314 918 328 890 354 Z" fill="#ffffff" ${LINE}/>
      <path d="M 884 346 C 928 324 966 348 972 388 C 942 370 914 360 886 358 Z" fill="#ffffff" ${LINE}/>
      <circle cx="878" cy="356" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 756 544 C 768 488 830 466 912 472 L 1010 492 L 1010 584 L 748 584 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Wavy Lava River -->
      <path d="M -10 536 Q 115 496 240 536 T 490 536 T 740 536 T 1010 536 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Wavy Lava River -->
      <path d="M -10 644 Q 125 604 260 644 T 530 644 T 800 644 T 1010 634 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bubbling Lava Bubbles -->
      <circle cx="118" cy="586" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="588" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="718" cy="596" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="296" cy="744" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="672" cy="748" r="22" fill="#ffffff" ${THIN}/>

      <!-- 4 Big Safe Stepping Stones across the Lava! -->
      <path d="M 78 698 L 116 648 L 216 646 L 248 694 L 222 728 L 104 728 Z" fill="#ffffff" ${LINE}/>
      <path d="M 116 648 L 134 684 L 204 684 L 216 646 Z" fill="#ffffff" ${THIN}/>

      <path d="M 294 614 L 328 566 L 414 566 L 444 612 L 420 642 L 318 642 Z" fill="#ffffff" ${LINE}/>
      <path d="M 328 566 L 344 598 L 402 598 L 414 566 Z" fill="#ffffff" ${THIN}/>

      <path d="M 464 704 L 502 652 L 604 652 L 636 700 L 608 736 L 490 736 Z" fill="#ffffff" ${LINE}/>
      <path d="M 502 652 L 518 688 L 590 688 L 604 652 Z" fill="#ffffff" ${THIN}/>

      <path d="M 738 672 L 774 622 L 876 622 L 908 668 L 882 706 L 764 706 Z" fill="#ffffff" ${LINE}/>
      <path d="M 774 622 L 792 658 L 862 658 L 876 622 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'dg-shark-water',
    theme: 'danny-go',
    title: 'Shark in the Water!',
    emoji: '🦈',
    accent: '#b8ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Bright Cartoon Sun top-right -->
      <circle cx="856" cy="134" r="56" fill="#ffffff" ${LINE}/>
      <path d="M 856 54 L 856 66 M 856 202 L 856 214 M 776 134 L 788 134 M 924 134 L 936 134 M 798 76 L 808 86 M 904 182 L 914 192 M 914 76 L 904 86 M 808 182 L 798 192" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Fluffy Cloud top-left -->
      <path d="M 96 184 C 70 184 60 148 88 134 C 88 98 132 82 162 104 C 186 78 242 90 246 128 C 276 134 282 174 252 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Ocean Bubbles -->
      <circle cx="294" cy="248" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="256" cy="304" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="716" cy="264" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="764" cy="322" r="14" fill="#ffffff" ${THIN}/>

      <!-- Back Ocean Wave -->
      <path d="M -10 536 Q 110 476 230 536 T 470 536 T 710 536 T 1010 526 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Surfboard bobbing on left wave -->
      <g transform="rotate(-24 180 510)">
        <path d="M 180 356 C 236 410 242 544 212 634 L 148 634 C 118 544 124 410 180 356 Z" fill="#ffffff" ${LINE}/>
        <path d="M 180 358 L 180 634" fill="none" ${THIN}/>
        <path d="M 136 462 L 224 462 M 132 528 L 228 528" fill="none" ${THIN}/>
      </g>

      <!-- Shark Tail Fin (curving behind) -->
      <path d="M 642 486 C 722 478 796 420 832 346 C 814 430 806 478 864 526 C 792 542 714 550 644 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Shark Dorsal Fin -->
      <path d="M 484 226 C 534 152 608 134 644 166 C 618 202 612 246 620 282 Z" fill="#ffffff" ${LINE}/>

      <!-- Shark Back Pectoral Fin -->
      <path d="M 382 396 C 324 422 292 468 312 496 C 344 494 388 474 422 446 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Goofy Friendly Shark Body -->
      <path d="M 284 294 C 314 196 446 174 562 232 C 654 278 708 386 688 524 L 464 548 C 430 478 394 426 322 406 C 276 392 268 344 284 294 Z" fill="#ffffff" ${LINE}/>

      <!-- Shark Light Belly Patch -->
      <path d="M 340 398 C 424 388 494 426 532 540 L 456 548 C 428 478 394 424 340 398 Z" fill="#ffffff" ${THIN}/>

      <!-- Shark Front Pectoral Fin -->
      <path d="M 526 382 C 584 402 642 448 634 486 C 588 486 540 466 500 434 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Goofy Shark Mouth & Rounded Teeth -->
      <path d="M 304 334 C 362 328 446 336 474 374 C 452 418 384 426 332 404 C 304 392 292 362 304 334 Z" fill="#ffffff" ${LINE}/>
      <!-- Big Friendly Chunky Teeth (upper row) -->
      <path d="M 326 336 L 342 368 L 362 336 Z" fill="#ffffff" ${THIN}/>
      <path d="M 362 336 L 382 372 L 402 340 Z" fill="#ffffff" ${THIN}/>
      <path d="M 402 340 L 420 374 L 440 350 Z" fill="#ffffff" ${THIN}/>
      <!-- Lower rounded tongue curve -->
      <path d="M 344 402 Q 392 380 436 400" fill="none" ${THIN}/>

      <!-- Gill Slits -->
      <path d="M 498 312 Q 486 340 498 366 M 522 318 Q 510 344 522 368 M 546 326 Q 536 348 546 370" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Goofy Cartoon Eyes -->
      <circle cx="384" cy="276" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="378" cy="274" r="13" fill="#2b2236"/>
      <circle cx="373" cy="268" r="5" fill="#ffffff"/>
      <circle cx="446" cy="282" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="440" cy="280" r="12" fill="#2b2236"/>
      <circle cx="435" cy="274" r="4" fill="#ffffff"/>

      <!-- Big Dramatic Splash Crown around Shark -->
      <path d="M 272 608 C 284 532 338 494 376 522 C 384 468 446 462 470 516 C 516 482 574 504 584 548 C 630 502 710 518 726 588 L 726 656 L 272 656 Z" fill="#ffffff" ${LINE}/>
      <!-- Flying water splash drops -->
      <path d="M 222 462 C 206 490 238 504 246 480 C 248 468 232 452 222 462 Z" fill="#ffffff" ${THIN}/>
      <path d="M 762 478 C 750 506 782 518 790 494 C 792 482 774 468 762 478 Z" fill="#ffffff" ${THIN}/>

      <!-- Foreground Rolling Ocean Wave -->
      <path d="M -10 634 Q 130 568 270 634 T 550 634 T 830 634 T 1010 624 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Second low wave accent -->
      <path d="M -10 726 Q 170 676 350 726 T 710 726 T 1010 718 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'dg-bearhead',
    theme: 'danny-go',
    title: 'Bearhead Buddy',
    emoji: '🐻',
    accent: '#ffe0c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floor line -->
      <path d="M -10 698 Q 500 662 1010 698 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Stars & Hearts -->
      <path d="M 148 164 L 164 202 L 204 206 L 172 232 L 182 272 L 148 250 L 114 272 L 124 232 L 92 206 L 132 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 170 L 868 208 L 908 212 L 876 238 L 886 278 L 852 256 L 818 278 L 828 238 L 796 212 L 836 208 Z" fill="#ffffff" ${LINE}/>
      <path d="M 122 440 C 122 414 156 410 164 434 C 172 410 206 414 206 440 C 206 470 164 498 164 498 C 164 498 122 470 122 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M 800 456 C 800 430 834 426 842 450 C 850 426 884 430 884 456 C 884 486 842 514 842 514 C 842 514 800 486 800 456 Z" fill="#ffffff" ${LINE}/>

      <!-- Pants / Legs -->
      <path d="M 416 566 L 392 678 L 468 678 L 494 584 L 506 584 L 532 678 L 608 678 L 584 566 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky High-Top Sneakers -->
      <path d="M 332 708 C 332 672 374 662 412 666 L 474 674 L 476 724 L 348 724 C 336 724 332 718 332 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 334 706 L 474 706 L 474 724 L 346 724 Z" fill="#ffffff" ${THIN}/>
      <path d="M 668 708 C 668 672 626 662 588 666 L 526 674 L 524 724 L 652 724 C 664 724 668 718 668 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 706 L 666 706 L 654 724 L 526 724 Z" fill="#ffffff" ${THIN}/>

      <!-- Enthusiastic Waving Arms -->
      <path d="M 404 440 L 288 378 L 246 298 L 296 276 L 336 344 L 424 390 Z" fill="#ffffff" ${LINE}/>
      <path d="M 596 440 L 712 378 L 754 298 L 704 276 L 664 344 L 576 390 Z" fill="#ffffff" ${LINE}/>

      <!-- Waving Hands -->
      <circle cx="264" cy="272" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="234" cy="284" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="736" cy="272" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="766" cy="284" r="14" fill="#ffffff" ${THIN}/>

      <!-- Hoodie Torso -->
      <path d="M 398 386 Q 500 416 602 386 L 622 574 Q 500 598 378 574 Z" fill="#ffffff" ${LINE}/>
      <!-- Hoodie Front Pocket -->
      <path d="M 434 504 L 566 504 L 578 564 L 422 564 Z" fill="#ffffff" ${THIN}/>
      <!-- Hoodie Waistband -->
      <path d="M 380 564 Q 500 584 620 564 L 616 592 Q 500 612 384 592 Z" fill="#ffffff" ${THIN}/>
      <!-- Hoodie Collar & Drawstrings -->
      <path d="M 426 386 Q 500 426 574 386" fill="none" ${THIN}/>
      <path d="M 476 410 L 470 468 M 524 410 L 530 468" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- GIANT Teddy Bear Mascot Ears -->
      <circle cx="344" cy="134" r="62" fill="#ffffff" ${LINE}/>
      <circle cx="348" cy="138" r="34" fill="#ffffff" ${THIN}/>
      <circle cx="656" cy="134" r="62" fill="#ffffff" ${LINE}/>
      <circle cx="652" cy="138" r="34" fill="#ffffff" ${THIN}/>

      <!-- GIANT Teddy Bear Mascot Head -->
      <ellipse cx="500" cy="248" rx="176" ry="154" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Head Tuft -->
      <path d="M 474 96 C 484 66 506 64 512 90 C 526 72 544 82 534 102 Q 504 108 474 96 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Oval Teddy Muzzle / Snout -->
      <ellipse cx="500" cy="306" rx="88" ry="64" fill="#ffffff" ${LINE}/>

      <!-- Cute Button Nose -->
      <ellipse cx="500" cy="280" rx="34" ry="24" fill="#ffffff" ${THIN}/>

      <!-- Big Joyful Bear Smile -->
      <path d="M 500 304 L 500 326" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 454 322 Q 478 348 500 326 Q 522 348 546 322" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Rosy Mascot Cheeks -->
      <ellipse cx="378" cy="288" rx="28" ry="18" fill="#ffffff" ${THIN}/>
      <ellipse cx="622" cy="288" rx="28" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Big Sparkly Cartoon Bear Eyes -->
      <ellipse cx="430" cy="224" rx="22" ry="28" fill="#2b2236"/>
      <circle cx="422" cy="214" r="8" fill="#ffffff"/>
      <ellipse cx="570" cy="224" rx="22" ry="28" fill="#2b2236"/>
      <circle cx="562" cy="214" r="8" fill="#ffffff"/>
    </svg>`
  },

  {
    id: 'dg-mindy-mango',
    theme: 'danny-go',
    title: 'Mindy Mango',
    emoji: '🥭',
    accent: '#ffe8a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Dance floor arc -->
      <path d="M -10 704 Q 500 660 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Tropical Mangoes (with leaves!) -->
      <g transform="rotate(-18 156 226)">
        <path d="M 156 164 C 194 168 214 218 194 264 C 176 302 128 302 114 268 C 102 238 118 162 156 164 Z" fill="#ffffff" ${LINE}/>
        <path d="M 156 164 C 170 130 206 124 214 146 C 196 160 174 166 156 164 Z" fill="#ffffff" ${THIN}/>
      </g>
      <g transform="rotate(20 844 246)">
        <path d="M 844 184 C 882 188 902 238 882 284 C 864 322 816 322 802 288 C 790 258 806 182 844 184 Z" fill="#ffffff" ${LINE}/>
        <path d="M 844 184 C 858 150 894 144 902 166 C 884 180 862 186 844 184 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Floating Music Notes & Sparkles -->
      <path d="M 134 504 L 134 408 L 210 392 L 210 488 L 192 488 L 192 416 L 152 424 L 152 504 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="126" cy="510" rx="22" ry="16" transform="rotate(-18 126 510)" fill="#ffffff" ${THIN}/>
      <ellipse cx="186" cy="494" rx="22" ry="16" transform="rotate(-18 186 494)" fill="#ffffff" ${THIN}/>

      <path d="M 842 464 L 856 498 L 892 502 L 864 524 L 872 560 L 842 540 L 812 560 L 820 524 L 792 502 L 828 498 Z" fill="#ffffff" ${THIN}/>
      <path d="M 272 120 L 282 146 L 310 150 L 286 168 L 294 194 L 272 178 L 250 194 L 258 168 L 234 150 L 262 146 Z" fill="#ffffff" ${THIN}/>

      <!-- Bouncy High Ponytail (behind head) -->
      <path d="M 556 122 C 638 66 738 112 728 214 C 722 270 676 306 632 304 C 656 266 654 218 624 192 C 600 172 574 166 550 162 Z" fill="#ffffff" ${LINE}/>
      <!-- Scrunchie hair tie -->
      <ellipse cx="566" cy="142" rx="26" ry="20" transform="rotate(28 566 142)" fill="#ffffff" ${LINE}/>

      <!-- Dancing Legs (one popped!) -->
      <path d="M 432 568 L 418 688 L 466 688 L 478 574 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 564 L 598 634 L 574 684 L 528 666 L 548 634 L 502 578 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Chunky Sneakers -->
      <path d="M 370 704 C 370 674 406 666 446 672 L 476 680 L 476 724 L 382 724 C 372 724 370 716 370 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 372 708 L 474 708 L 474 724 L 380 724 Z" fill="#ffffff" ${THIN}/>

      <path d="M 546 664 L 614 676 C 634 688 628 720 600 722 L 524 706 C 516 684 526 664 546 664 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 692 L 620 710 L 606 724 L 524 708 Z" fill="#ffffff" ${THIN}/>

      <!-- Playful Dancing Arms -->
      <path d="M 426 404 L 328 372 L 284 298 L 326 278 L 362 338 L 440 364 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 404 L 664 434 L 716 372 L 750 404 L 678 486 L 560 444 Z" fill="#ffffff" ${LINE}/>
      <circle cx="300" cy="276" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="744" cy="378" r="28" fill="#ffffff" ${LINE}/>

      <!-- Flared Dance Skirt -->
      <path d="M 420 494 Q 500 512 580 494 L 634 592 Q 500 622 366 592 Z" fill="#ffffff" ${LINE}/>
      <path d="M 454 502 L 424 598 M 500 506 L 500 606 M 546 502 L 576 598" fill="none" ${THIN}/>

      <!-- T-Shirt Sleeves & Torso -->
      <path d="M 426 354 L 368 378 L 390 426 L 434 408 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 354 L 632 378 L 610 426 L 566 408 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 354 Q 500 374 576 354 L 584 502 Q 500 522 416 502 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Mango Emblem on Shirt -->
      <path d="M 500 398 C 528 400 542 436 526 468 C 514 492 482 492 472 468 C 462 444 474 398 500 398 Z" fill="#ffffff" ${THIN}/>
      <path d="M 500 398 C 510 378 534 374 538 390 C 526 398 512 400 500 398 Z" fill="#ffffff" ${THIN}/>

      <!-- Neck -->
      <rect x="476" y="316" width="48" height="48" rx="16" fill="#ffffff" ${LINE}/>

      <!-- Ears -->
      <circle cx="388" cy="242" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="612" cy="242" r="22" fill="#ffffff" ${LINE}/>

      <!-- Head -->
      <ellipse cx="500" cy="236" rx="112" ry="104" fill="#ffffff" ${LINE}/>

      <!-- Hair Top & Cute Framing Bangs -->
      <path d="M 388 228 C 384 150 434 114 500 114 C 566 114 616 150 612 228 C 584 198 552 178 500 184 C 448 178 416 198 388 228 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Headband with Little Bow -->
      <path d="M 398 186 Q 500 128 602 186 L 594 162 Q 500 104 406 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 454 142 C 428 118 412 138 434 156 Z" fill="#ffffff" ${THIN}/>
      <path d="M 454 142 C 462 110 486 118 470 144 Z" fill="#ffffff" ${THIN}/>
      <circle cx="452" cy="144" r="10" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks -->
      <ellipse cx="424" cy="276" rx="22" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="576" cy="276" rx="22" ry="13" fill="#ffffff" ${THIN}/>

      <!-- Sparkling Cartoon Eyes, Lashes & Big Joyful Smile -->
      <ellipse cx="454" cy="242" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="448" cy="234" r="5" fill="#ffffff"/>
      <path d="M 436 226 L 424 218 M 446 220 L 438 210" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <ellipse cx="546" cy="242" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="540" cy="234" r="5" fill="#ffffff"/>
      <path d="M 564 226 L 576 218 M 554 220 L 562 210" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <path d="M 494 264 Q 500 274 506 264" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 460 288 Q 500 320 540 288" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-pap-pap',
    theme: 'danny-go',
    title: 'Pap Pap Dance',
    emoji: '👴',
    accent: '#d8e4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floor line -->
      <path d="M -10 704 Q 500 668 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Celebratory Stars & Music Notes -->
      <path d="M 148 164 L 164 202 L 204 206 L 172 232 L 182 272 L 148 250 L 114 272 L 124 232 L 92 206 L 132 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 152 L 868 190 L 908 194 L 876 220 L 886 260 L 852 238 L 818 260 L 828 220 L 796 194 L 836 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 146 476 L 146 376 C 174 382 200 398 198 426 C 180 412 168 410 164 414 L 164 476 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="138" cy="482" rx="24" ry="18" transform="rotate(-18 138 482)" fill="#ffffff" ${THIN}/>

      <!-- Funky Striped Walking Cane (held in right hand) -->
      <path d="M 738 446 C 722 384 776 346 822 374 C 846 390 848 424 832 454 L 806 442 C 818 420 814 402 802 396 C 782 386 762 406 766 436 L 838 708 L 808 716 Z" fill="#ffffff" ${LINE}/>
      <path d="M 754 494 L 780 486 M 772 558 L 798 550 M 790 622 L 816 614 M 806 676 L 832 668" fill="none" ${THIN}/>

      <!-- High-Waisted Dancing Pants Legs -->
      <path d="M 412 536 L 382 680 L 456 680 L 490 564 L 510 564 L 552 670 L 622 652 L 584 536 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Tapping Dress Shoes -->
      <path d="M 326 708 C 326 676 368 666 404 672 L 462 678 L 462 722 L 342 722 C 330 722 326 716 326 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 548 662 L 620 644 C 656 640 684 662 680 694 L 564 714 C 550 704 544 680 548 662 Z" fill="#ffffff" ${LINE}/>

      <!-- Dancing Arms -->
      <path d="M 404 400 L 296 362 L 258 292 L 304 274 L 338 332 L 420 358 Z" fill="#ffffff" ${LINE}/>
      <circle cx="276" cy="272" r="32" fill="#ffffff" ${LINE}/>
      <path d="M 596 400 L 704 424 L 758 468 L 728 506 L 672 464 L 582 440 Z" fill="#ffffff" ${LINE}/>
      <circle cx="754" cy="488" r="32" fill="#ffffff" ${LINE}/>

      <!-- Collared Shirt Torso -->
      <path d="M 406 346 Q 500 368 594 346 L 604 528 Q 500 546 396 528 Z" fill="#ffffff" ${LINE}/>

      <!-- High-Waisted Pants Waistband -->
      <path d="M 398 486 Q 500 506 602 486 L 596 558 Q 500 576 404 558 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Suspenders with Buttons -->
      <path d="M 432 354 L 460 358 L 456 498 L 426 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 540 358 L 568 354 L 574 494 L 544 498 Z" fill="#ffffff" ${LINE}/>
      <circle cx="442" cy="512" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="558" cy="512" r="14" fill="#ffffff" ${THIN}/>

      <!-- Oversized Fun Bowtie -->
      <path d="M 436 332 L 492 358 L 436 394 C 424 374 424 352 436 332 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 332 L 508 358 L 564 394 C 576 374 576 352 564 332 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="362" r="20" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Grandpa Side Hair Tufts -->
      <path d="M 396 190 C 354 176 346 214 366 234 C 344 248 358 282 396 274 Z" fill="#ffffff" ${LINE}/>
      <path d="M 604 190 C 646 176 654 214 634 234 C 656 248 642 282 604 274 Z" fill="#ffffff" ${LINE}/>

      <!-- Ears -->
      <circle cx="384" cy="242" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="616" cy="242" r="22" fill="#ffffff" ${LINE}/>

      <!-- Grandpa Head (shiny bald top!) -->
      <ellipse cx="500" cy="228" rx="112" ry="116" fill="#ffffff" ${LINE}/>

      <!-- Cute shine curve on top of bald head -->
      <path d="M 454 140 Q 486 124 516 134" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Bushy Eyebrows -->
      <path d="M 420 174 Q 450 158 478 176" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 522 176 Q 550 158 580 174" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>

      <!-- Big Round Spectacles / Glasses -->
      <circle cx="448" cy="222" r="40" fill="#ffffff" ${LINE}/>
      <circle cx="552" cy="222" r="40" fill="#ffffff" ${LINE}/>
      <path d="M 488 220 Q 500 212 512 220 M 388 222 L 408 222 M 592 222 L 612 222" fill="none" ${LINE}/>

      <!-- Cheerful Eyes behind Glasses -->
      <circle cx="450" cy="222" r="12" fill="#2b2236"/>
      <circle cx="445" cy="217" r="4" fill="#ffffff"/>
      <circle cx="550" cy="222" r="12" fill="#2b2236"/>
      <circle cx="545" cy="217" r="4" fill="#ffffff"/>

      <!-- Big Goofy Round Nose -->
      <ellipse cx="500" cy="256" rx="22" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Big Happy Grin underneath Mustache -->
      <path d="M 464 304 Q 500 334 536 304 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Bushy Handlebar Mustache (2 colorable halves!) -->
      <path d="M 500 278 C 474 264 434 274 408 296 C 392 310 412 330 440 318 C 464 308 486 306 500 296 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 278 C 526 264 566 274 592 296 C 608 310 588 330 560 318 C 536 308 514 306 500 296 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'dg-gerald',
    theme: 'danny-go',
    title: 'Gerald the Robot',
    emoji: '🤖',
    accent: '#d4d8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floor line -->
      <path d="M -10 704 Q 500 676 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Cartoon Gears (left & right) -->
      <g>
        <path d="M 152 132 L 176 132 L 182 154 L 202 162 L 220 148 L 236 164 L 222 182 L 230 202 L 252 208 L 252 232 L 230 238 L 222 258 L 236 276 L 220 292 L 202 278 L 182 286 L 176 308 L 152 308 L 146 286 L 126 278 L 108 292 L 92 276 L 106 258 L 98 238 L 76 232 L 76 208 L 98 202 L 106 182 L 92 164 L 108 148 L 126 162 L 146 154 Z" fill="#ffffff" ${LINE}/>
        <circle cx="164" cy="220" r="34" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 836 456 L 856 456 L 860 474 L 878 480 L 892 468 L 906 482 L 894 496 L 900 514 L 918 518 L 918 538 L 900 542 L 894 560 L 906 574 L 892 588 L 878 576 L 860 582 L 856 600 L 836 600 L 832 582 L 814 576 L 800 588 L 786 574 L 798 560 L 792 542 L 774 538 L 774 518 L 792 514 L 798 496 L 786 482 L 800 468 L 814 480 L 832 474 Z" fill="#ffffff" ${LINE}/>
        <circle cx="846" cy="528" r="28" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Floating Sparkles -->
      <path d="M 836 144 L 850 184 L 890 198 L 850 212 L 836 252 L 822 212 L 782 198 L 822 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 164 468 L 176 502 L 210 514 L 176 526 L 164 560 L 152 526 L 118 514 L 152 502 Z" fill="#ffffff" ${LINE}/>

      <!-- Accordion Robot Legs -->
      <rect x="404" y="556" width="66" height="32" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="404" y="588" width="66" height="32" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="404" y="620" width="66" height="32" rx="14" fill="#ffffff" ${LINE}/>

      <rect x="530" y="556" width="66" height="32" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="530" y="588" width="66" height="32" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="530" y="620" width="66" height="32" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Chunky Robot Boots -->
      <path d="M 358 684 C 358 658 386 648 416 648 L 478 648 L 478 718 L 358 718 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 684 C 642 658 614 648 584 648 L 522 648 L 522 718 L 642 718 Z" fill="#ffffff" ${LINE}/>

      <!-- Dancing Accordion Arms -->
      <rect x="334" y="380" width="46" height="58" rx="18" transform="rotate(14 357 409)" fill="#ffffff" ${LINE}/>
      <rect x="292" y="366" width="46" height="56" rx="18" transform="rotate(24 315 394)" fill="#ffffff" ${LINE}/>
      <rect x="256" y="336" width="46" height="54" rx="18" transform="rotate(42 279 363)" fill="#ffffff" ${LINE}/>
      <!-- Left Pinch Claw -->
      <path d="M 244 330 C 206 312 204 256 244 242 C 266 234 274 258 254 272 C 238 282 246 300 264 294 C 282 288 294 310 274 328 Z" fill="#ffffff" ${LINE}/>

      <rect x="620" y="380" width="46" height="58" rx="18" transform="rotate(-14 643 409)" fill="#ffffff" ${LINE}/>
      <rect x="662" y="366" width="46" height="56" rx="18" transform="rotate(-24 685 394)" fill="#ffffff" ${LINE}/>
      <rect x="698" y="336" width="46" height="54" rx="18" transform="rotate(-42 721 363)" fill="#ffffff" ${LINE}/>
      <!-- Right Pinch Claw -->
      <path d="M 756 330 C 794 312 796 256 756 242 C 734 234 726 258 746 272 C 762 282 754 300 736 294 C 718 288 706 310 726 328 Z" fill="#ffffff" ${LINE}/>

      <!-- Boxy Robot Torso -->
      <rect x="366" y="352" width="268" height="214" rx="34" fill="#ffffff" ${LINE}/>

      <!-- Chest Control Screen with Glowing Heart Meter -->
      <rect x="404" y="382" width="192" height="114" rx="22" fill="#ffffff" ${THIN}/>
      <path d="M 464 432 C 464 408 494 404 500 424 C 506 404 536 408 536 432 C 536 460 500 482 500 482 C 500 482 464 460 464 432 Z" fill="#ffffff" ${LINE}/>

      <!-- 3 Chunky Chest Buttons -->
      <circle cx="436" cy="530" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="530" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="564" cy="530" r="18" fill="#ffffff" ${THIN}/>

      <!-- Robot Neck -->
      <rect x="466" y="314" width="68" height="44" rx="12" fill="#ffffff" ${LINE}/>

      <!-- Springy Antenna on Top -->
      <path d="M 500 162 L 478 144 L 522 126 L 484 108 L 500 94" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="500" cy="76" r="24" fill="#ffffff" ${LINE}/>

      <!-- Side Ear Dials -->
      <rect x="352" y="210" width="34" height="62" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="614" y="210" width="34" height="62" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Boxy Friendly Robot Head -->
      <rect x="380" y="162" width="240" height="162" rx="36" fill="#ffffff" ${LINE}/>

      <!-- Glowing Round Robot Eyes -->
      <circle cx="446" cy="226" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="226" r="14" fill="#2b2236"/>
      <circle cx="440" cy="220" r="5" fill="#ffffff"/>

      <circle cx="554" cy="226" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="554" cy="226" r="14" fill="#2b2236"/>
      <circle cx="548" cy="220" r="5" fill="#ffffff"/>

      <!-- Segmented Happy Robot Smile -->
      <rect x="434" y="272" width="132" height="32" rx="14" fill="#ffffff" ${THIN}/>
      <path d="M 468 272 L 468 304 M 500 272 L 500 304 M 532 272 L 532 304" fill="none" ${THIN}/>
    </svg>`
  },

  {
    id: 'dg-fire-and-ice',
    theme: 'danny-go',
    title: 'Fire & Ice Adventure',
    emoji: '🔥',
    accent: '#d2ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Center Lightning-Zigzag Split Divider -->
      <path d="M 500 -10 L 478 150 L 522 270 L 480 410 L 520 540 L 484 680 L 500 810" fill="none" ${LINE}/>

      <!-- LEFT SIDE: FIRE WORLD -->
      <!-- Fiery Lava Ground Mound -->
      <path d="M -10 644 Q 130 598 260 634 Q 380 666 490 624 L 484 680 L 500 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Fire Sparks -->
      <path d="M 118 144 C 102 184 142 204 152 172 C 156 156 134 128 118 144 Z" fill="#ffffff" ${THIN}/>
      <path d="M 382 152 C 368 188 404 206 414 176 C 418 160 396 136 382 152 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Dancing Cartoon Fire Flame Character -->
      <path d="M 244 178 C 296 244 330 280 338 342 C 362 324 378 302 384 282 C 416 336 420 422 396 496 C 368 584 298 634 236 634 C 158 634 94 568 96 472 C 98 394 134 328 176 286 C 174 314 184 338 202 346 C 194 280 212 222 244 178 Z" fill="#ffffff" ${LINE}/>

      <!-- Inner Bright Flame Core -->
      <path d="M 250 328 C 288 386 334 446 322 528 C 312 586 276 618 238 618 C 192 618 158 576 164 516 C 170 448 216 386 250 328 Z" fill="#ffffff" ${THIN}/>

      <!-- Cheerful Face on Big Fire Flame -->
      <ellipse cx="212" cy="494" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="207" cy="487" r="5" fill="#ffffff"/>
      <ellipse cx="282" cy="494" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="277" cy="487" r="5" fill="#ffffff"/>
      <path d="M 218 536 Q 248 568 278 536 Z" fill="#ffffff" ${THIN}/>

      <!-- Mini Bouncing Flame Buddy bottom-left -->
      <path d="M 106 544 C 138 586 154 636 132 678 C 118 704 78 704 64 678 C 44 642 64 584 106 544 Z" fill="#ffffff" ${LINE}/>
      <!-- Mini Bouncing Flame bottom-right of fire side -->
      <path d="M 398 552 C 426 590 442 636 420 676 C 406 700 370 700 356 676 C 338 642 358 588 398 552 Z" fill="#ffffff" ${LINE}/>

      <!-- RIGHT SIDE: ICE WORLD -->
      <!-- Ice Crystal Mountain Peaks -->
      <polygon points="518,644 614,404 716,644" fill="#ffffff" ${LINE}/>
      <polygon points="646,644 772,332 904,644" fill="#ffffff" ${LINE}/>
      <polygon points="786,644 904,418 1010,644" fill="#ffffff" ${LINE}/>

      <!-- Snowy Ice Drifts Ground -->
      <path d="M 490 624 Q 630 594 760 634 Q 885 668 1010 618 L 1010 810 L 500 810 L 484 680 Z" fill="#ffffff" ${LINE}/>

      <!-- Faceted Ice Crystals on foreground snow -->
      <polygon points="574,734 556,634 596,574 636,634 618,734" fill="#ffffff" ${LINE}/>
      <path d="M 596 574 L 596 734" fill="none" ${THIN}/>
      <polygon points="846,742 828,656 868,602 908,656 890,742" fill="#ffffff" ${LINE}/>
      <path d="M 868 602 L 868 742" fill="none" ${THIN}/>

      <!-- Giant Sparkling 6-Point Snowflake #1 (Upper Center-Right) -->
      <path d="M 730 88 L 748 158 L 814 134 L 774 194 L 842 214 L 774 234 L 814 294 L 748 270 L 730 340 L 712 270 L 646 294 L 686 234 L 618 214 L 686 194 L 646 134 L 712 158 Z" fill="#ffffff" ${LINE}/>
      <circle cx="730" cy="214" r="28" fill="#ffffff" ${THIN}/>

      <!-- Sparkling Snowflake #2 (Upper Far-Right) -->
      <path d="M 896 244 L 908 286 L 948 272 L 924 308 L 964 322 L 924 336 L 948 372 L 908 358 L 896 400 L 884 358 L 844 372 L 868 336 L 828 322 L 868 308 L 844 272 L 884 286 Z" fill="#ffffff" ${THIN}/>
      <circle cx="896" cy="322" r="16" fill="#ffffff" ${THIN}/>

      <!-- Sparkling Snowflake #3 (Mid-Ice) -->
      <path d="M 588 260 L 598 294 L 630 282 L 610 312 L 644 324 L 610 336 L 630 366 L 598 354 L 588 388 L 578 354 L 546 366 L 566 336 L 532 324 L 566 312 L 546 282 L 578 294 Z" fill="#ffffff" ${THIN}/>

      <!-- Center Energy Star bridging Fire & Ice -->
      <path d="M 500 332 L 520 384 L 574 390 L 532 426 L 544 480 L 500 450 L 456 480 L 468 426 L 426 390 L 480 384 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'dg-robot-dance',
    theme: 'danny-go',
    title: 'Robot Dance Party',
    emoji: '🪩',
    accent: '#e0ccff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Disco Light Beams radiating from disco ball -->
      <polygon points="360,210 20,70 20,230 350,256" fill="#ffffff" ${THIN}/>
      <polygon points="640,210 980,70 980,230 650,256" fill="#ffffff" ${THIN}/>
      <polygon points="370,300 40,420 120,530 400,340" fill="#ffffff" ${THIN}/>
      <polygon points="630,300 960,420 880,530 600,340" fill="#ffffff" ${THIN}/>

      <!-- Dance Floor -->
      <path d="M -10 680 L 1010 680 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Disco Floor Grid Lines -->
      <path d="M 220 680 L 130 810 M 400 680 L 360 810 M 600 680 L 640 810 M 780 680 L 870 810 M -10 742 L 1010 742" fill="none" ${THIN}/>

      <!-- Hanging Rod for Disco Ball -->
      <rect x="488" y="-10" width="24" height="106" fill="#ffffff" ${LINE}/>

      <!-- GIANT Checkered Disco Ball -->
      <circle cx="500" cy="236" r="146" fill="#ffffff" ${LINE}/>
      <!-- Horizontal Latitude Lines (clipped cleanly to circle chord endpoints!) -->
      <path d="M 380 154 L 620 154 M 358 196 L 642 196 M 354 236 L 646 236 M 358 276 L 642 276 M 380 318 L 620 318" fill="none" ${THIN}/>
      <!-- Vertical Longitude Curves (meeting top and bottom poles of circle!) -->
      <path d="M 500 90 L 500 382" fill="none" ${THIN}/>
      <path d="M 500 90 C 446 130 446 342 500 382" fill="none" ${THIN}/>
      <path d="M 500 90 C 554 130 554 342 500 382" fill="none" ${THIN}/>
      <path d="M 500 90 C 392 140 392 332 500 382" fill="none" ${THIN}/>
      <path d="M 500 90 C 608 140 608 332 500 382" fill="none" ${THIN}/>

      <!-- Floating Music Notes & Party Stars -->
      <path d="M 150 326 L 164 360 L 200 364 L 172 386 L 180 422 L 150 402 L 120 422 L 128 386 L 100 364 L 136 360 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 320 L 866 354 L 902 358 L 874 380 L 882 416 L 852 396 L 822 416 L 830 380 L 802 358 L 838 354 Z" fill="#ffffff" ${LINE}/>

      <path d="M 128 608 L 128 514 L 204 498 L 204 592 L 186 592 L 186 522 L 146 530 L 146 608 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="120" cy="614" rx="22" ry="16" transform="rotate(-18 120 614)" fill="#ffffff" ${THIN}/>
      <ellipse cx="180" cy="598" rx="22" ry="16" transform="rotate(-18 180 598)" fill="#ffffff" ${THIN}/>

      <path d="M 824 606 L 824 504 C 852 510 878 524 878 556 C 860 542 846 540 842 544 L 842 606 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="816" cy="612" rx="24" ry="18" transform="rotate(-18 816 612)" fill="#ffffff" ${THIN}/>

      <!-- Retro Boombox Carry Handle -->
      <path d="M 358 494 L 358 432 C 358 416 372 406 392 406 L 608 406 C 628 406 642 416 642 432 L 642 494 L 610 494 L 610 438 L 390 438 L 390 494 Z" fill="#ffffff" ${LINE}/>

      <!-- Boombox Main Body -->
      <rect x="246" y="486" width="508" height="226" rx="30" fill="#ffffff" ${LINE}/>
      <!-- Top Control Buttons -->
      <rect x="294" y="466" width="38" height="20" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="346" y="466" width="38" height="20" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="616" y="466" width="38" height="20" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="668" y="466" width="38" height="20" rx="6" fill="#ffffff" ${THIN}/>

      <!-- Giant Left & Right Stereo Speakers -->
      <circle cx="348" cy="602" r="78" fill="#ffffff" ${LINE}/>
      <circle cx="348" cy="602" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="348" cy="602" r="18" fill="#ffffff" ${THIN}/>

      <circle cx="652" cy="602" r="78" fill="#ffffff" ${LINE}/>
      <circle cx="652" cy="602" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="652" cy="602" r="18" fill="#ffffff" ${THIN}/>

      <!-- Center Equalizer & Cassette Deck -->
      <rect x="448" y="514" width="104" height="44" rx="10" fill="#ffffff" ${THIN}/>
      <path d="M 474 514 L 474 558 M 500 514 L 500 558 M 526 514 L 526 558" fill="none" ${THIN}/>

      <rect x="446" y="576" width="108" height="94" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="476" cy="622" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="524" cy="622" r="16" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'dg-gorilla-smash',
    theme: 'danny-go',
    title: 'Gorilla Smash!',
    emoji: '🦍',
    accent: '#d4f0c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Jungle Floor Mound -->
      <path d="M -10 664 Q 250 622 500 652 Q 750 682 1010 638 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Palm Fronds (Upper Left & Right Corners) -->
      <path d="M -10 104 C 86 82 184 108 238 176 C 166 174 88 184 -10 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 200 C 74 202 152 238 190 306 C 122 292 58 292 -10 314 Z" fill="#ffffff" ${LINE}/>

      <path d="M 1010 104 C 914 82 816 108 762 176 C 834 174 912 184 1010 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 1010 200 C 926 202 848 238 810 306 C 878 292 942 292 1010 314 Z" fill="#ffffff" ${LINE}/>

      <!-- Comic SMASH Action Stars around Chest/Arms -->
      <polygon points="248,300 278,334 322,318 298,358 332,390 284,386 270,432 248,390 202,398 228,360 198,324 244,336" fill="#ffffff" ${THIN}/>
      <polygon points="752,300 782,334 826,318 802,358 836,390 788,386 774,432 752,390 706,398 732,360 702,324 748,336" fill="#ffffff" ${THIN}/>

      <!-- Bunch of Big Cartoon Bananas on Bottom-Left -->
      <g>
        <path d="M 122 576 C 98 634 116 694 176 720 C 204 732 222 710 200 692 C 164 662 152 622 158 584 Z" fill="#ffffff" ${LINE}/>
        <path d="M 148 564 C 136 626 164 684 226 704 C 254 712 268 688 244 672 C 206 646 186 608 184 570 Z" fill="#ffffff" ${LINE}/>
        <path d="M 176 560 C 176 616 212 664 268 674 C 296 678 304 652 280 640 C 242 620 218 590 208 558 Z" fill="#ffffff" ${LINE}/>
        <rect x="134" y="540" width="66" height="32" rx="12" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Jungle Bush bottom-right -->
      <path d="M 754 704 C 736 664 776 624 818 642 C 840 604 904 612 912 654 C 950 658 962 706 926 724 L 774 724 C 756 724 750 714 754 704 Z" fill="#ffffff" ${LINE}/>

      <!-- Gorilla Stomping Legs & Big Feet -->
      <path d="M 382 562 L 352 678 C 344 712 376 734 426 734 L 466 734 C 488 734 494 708 486 678 L 468 580 Z" fill="#ffffff" ${LINE}/>
      <path d="M 618 562 L 648 678 C 656 712 624 734 574 734 L 534 734 C 512 734 506 708 514 678 L 532 580 Z" fill="#ffffff" ${LINE}/>

      <!-- Gorilla Huge Rounded Torso -->
      <path d="M 332 390 C 314 484 334 584 404 618 C 464 646 536 646 596 618 C 666 584 686 484 668 390 C 652 316 586 286 500 286 C 414 286 348 316 332 390 Z" fill="#ffffff" ${LINE}/>

      <!-- Gorilla Broad Chest & Belly Patch -->
      <ellipse cx="500" cy="488" rx="116" ry="110" fill="#ffffff" ${THIN}/>

      <!-- Muscular Bent Arms Drumming Chest! -->
      <path d="M 358 344 C 266 364 234 452 288 514 C 318 548 378 552 432 522 L 424 468 C 386 482 346 474 336 452 C 326 428 348 400 378 394 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 344 C 734 364 766 452 712 514 C 682 548 622 552 568 522 L 576 468 C 614 482 654 474 664 452 C 674 428 652 400 622 394 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Chunky Drumming Fists on Chest -->
      <circle cx="436" cy="484" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 420 462 L 420 492 M 440 458 L 440 490 M 458 464 L 458 492" fill="none" ${THIN}/>
      <circle cx="564" cy="484" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 542 464 L 542 492 M 560 458 L 560 490 M 580 462 L 580 492" fill="none" ${THIN}/>

      <!-- Cute Round Gorilla Ears -->
      <circle cx="364" cy="244" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="636" cy="244" r="32" fill="#ffffff" ${LINE}/>

      <!-- Big Friendly Gorilla Head -->
      <path d="M 380 232 C 382 146 436 108 500 108 C 564 108 618 146 620 232 C 642 268 634 342 584 366 C 542 386 458 386 416 366 C 366 342 358 268 380 232 Z" fill="#ffffff" ${LINE}/>

      <!-- Gorilla Face Mask Patch -->
      <path d="M 410 232 C 410 190 456 178 486 204 L 500 218 L 514 204 C 544 178 590 190 590 232 C 608 268 598 332 556 352 C 526 366 474 366 444 352 C 402 332 392 268 410 232 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Expressive Eyes, Wide Nostrils & Huge Happy Grin -->
      <ellipse cx="456" cy="242" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="450" cy="234" r="5" fill="#ffffff"/>
      <ellipse cx="544" cy="242" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="538" cy="234" r="5" fill="#ffffff"/>

      <ellipse cx="482" cy="282" rx="9" ry="7" fill="#2b2236"/>
      <ellipse cx="518" cy="282" rx="9" ry="7" fill="#2b2236"/>

      <path d="M 438 308 Q 500 324 562 308 C 554 352 446 352 438 308 Z" fill="#ffffff" ${THIN}/>
      <path d="M 474 316 L 474 342 M 500 318 L 500 344 M 526 316 L 526 342" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-wiggle-dance',
    theme: 'danny-go',
    title: 'Wiggle Dance Groove',
    emoji: '🎵',
    accent: '#ffd4ec',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Wavy Rainbow Dance Ribbons sweeping across background -->
      <path d="M -10 388 Q 170 280 350 388 T 710 388 T 1010 352 L 1010 404 T 710 440 T 350 440 Q 170 332 -10 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 440 Q 170 332 350 440 T 710 440 T 1010 404 L 1010 456 T 710 492 T 350 492 Q 170 384 -10 492 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 492 Q 170 384 350 492 T 710 492 T 1010 456 L 1010 508 T 710 544 T 350 544 Q 170 436 -10 544 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Cheerful Smiling Star top-center -->
      <path d="M 500 66 L 542 152 L 636 164 L 566 230 L 584 324 L 500 278 L 416 324 L 434 230 L 364 164 L 458 152 Z" fill="#ffffff" ${LINE}/>
      <circle cx="468" cy="196" r="12" fill="#2b2236"/>
      <circle cx="464" cy="191" r="4" fill="#ffffff"/>
      <circle cx="532" cy="196" r="12" fill="#2b2236"/>
      <circle cx="528" cy="191" r="4" fill="#ffffff"/>
      <path d="M 472 226 Q 500 254 528 226" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Retro Megaphone top-left -->
      <g transform="rotate(-16 196 218)">
        <path d="M 102 184 L 154 184 L 274 128 L 274 288 L 154 232 L 102 232 C 88 232 88 184 102 184 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="274" cy="208" rx="22" ry="80" fill="#ffffff" ${LINE}/>
        <path d="M 134 232 L 122 292 L 160 292 L 168 238 Z" fill="#ffffff" ${LINE}/>
        <path d="M 154 184 L 154 232" fill="none" ${THIN}/>
      </g>

      <!-- Big Chunky Musical Notes top-right -->
      <path d="M 744 268 L 744 126 L 874 102 L 874 244 L 844 244 L 844 140 L 774 154 L 774 268 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="732" cy="278" rx="38" ry="26" transform="rotate(-18 732 278)" fill="#ffffff" ${LINE}/>
      <ellipse cx="834" cy="254" rx="38" ry="26" transform="rotate(-18 834 254)" fill="#ffffff" ${LINE}/>

      <!-- Extra Floating Mini Stars -->
      <path d="M 906 462 L 918 492 L 950 496 L 926 516 L 932 548 L 906 530 L 880 548 L 886 516 L 862 496 L 894 492 Z" fill="#ffffff" ${THIN}/>
      <path d="M 94 468 L 106 498 L 138 502 L 114 522 L 120 554 L 94 536 L 68 554 L 74 522 L 50 502 L 82 498 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT Bouncing High-Top Sneaker #1 (Left) -->
      <g transform="rotate(-14 298 626)">
        <path d="M 176 520 L 296 520 L 320 584 L 418 606 C 452 618 456 668 424 688 L 166 688 C 150 688 148 666 154 646 Z" fill="#ffffff" ${LINE}/>
        <!-- Thick Rubber Sole -->
        <path d="M 154 654 L 444 654 C 446 676 436 692 418 692 L 168 692 C 154 692 150 676 154 654 Z" fill="#ffffff" ${LINE}/>
        <!-- Toe Cap -->
        <path d="M 382 598 L 418 606 C 442 614 448 638 444 654 L 372 654 C 370 628 374 608 382 598 Z" fill="#ffffff" ${THIN}/>
        <!-- Ankle Star Patch -->
        <circle cx="232" cy="596" r="30" fill="#ffffff" ${THIN}/>
        <!-- Laces -->
        <path d="M 294 552 L 324 544 M 306 576 L 336 568 M 320 598 L 352 592" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      </g>

      <!-- GIANT Bouncing High-Top Sneaker #2 (Right) -->
      <g transform="rotate(14 704 626)">
        <path d="M 824 520 L 704 520 L 680 584 L 582 606 C 548 618 544 668 576 688 L 834 688 C 850 688 852 666 846 646 Z" fill="#ffffff" ${LINE}/>
        <!-- Thick Rubber Sole -->
        <path d="M 556 654 L 846 654 C 850 676 846 692 832 692 L 582 692 C 564 692 554 676 556 654 Z" fill="#ffffff" ${LINE}/>
        <!-- Toe Cap -->
        <path d="M 618 598 L 582 606 C 558 614 552 638 556 654 L 628 654 C 630 628 626 608 618 598 Z" fill="#ffffff" ${THIN}/>
        <!-- Ankle Star Patch -->
        <circle cx="768" cy="596" r="30" fill="#ffffff" ${THIN}/>
        <!-- Laces -->
        <path d="M 706 552 L 676 544 M 694 576 L 664 568 M 680 598 L 648 592" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      </g>

      <!-- Bounce Motion Arcs under Shoes -->
      <path d="M 224 742 Q 308 770 392 732 M 608 732 Q 692 770 776 742" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-monster-truck',
    theme: 'danny-go',
    title: 'Monster Truck Smash',
    emoji: '🚚',
    accent: '#ffd6c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Cloud top-left -->
      <path d="M 96 164 C 72 164 62 130 88 118 C 88 86 128 70 156 92 C 180 68 232 80 236 114 C 264 120 270 156 242 164 Z" fill="#ffffff" ${LINE}/>

      <!-- Crossed Checkered Racing Flags top-right -->
      <g>
        <path d="M 756 268 L 832 104 L 848 112 L 772 276 Z" fill="#ffffff" ${THIN}/>
        <path d="M 904 268 L 828 104 L 812 112 L 888 276 Z" fill="#ffffff" ${THIN}/>
        <path d="M 838 114 Q 888 94 940 122 L 916 188 Q 866 162 816 182 Z" fill="#ffffff" ${LINE}/>
        <path d="M 876 110 L 854 176 M 908 114 L 886 180 M 828 148 Q 876 128 928 154" fill="none" ${THIN}/>
        <path d="M 822 114 Q 772 94 720 122 L 744 188 Q 794 162 844 182 Z" fill="#ffffff" ${LINE}/>
        <path d="M 784 110 L 806 176 M 752 114 L 774 180 M 832 148 Q 784 128 732 154" fill="none" ${THIN}/>
      </g>

      <!-- Bumpy Dirt Track Ground -->
      <path d="M -10 662 Q 200 626 420 656 Q 680 688 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Exhaust Smoke Puffs -->
      <circle cx="394" cy="144" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="352" cy="126" r="24" fill="#ffffff" ${THIN}/>

      <!-- Vertical Exhaust Pipe -->
      <path d="M 412 296 L 412 184 L 444 184 L 444 296 Z" fill="#ffffff" ${LINE}/>

      <!-- Mud Splash Clouds behind back tire -->
      <path d="M 82 652 C 56 644 48 606 76 594 C 66 558 104 532 134 552 C 154 516 206 528 210 568 L 222 652 Z" fill="#ffffff" ${LINE}/>
      <circle cx="94" cy="494" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="146" cy="466" r="14" fill="#ffffff" ${THIN}/>

      <!-- Monster Truck Suspension Frame & Coil Springs -->
      <rect x="286" y="454" width="424" height="58" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="332" y="492" width="40" height="74" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 332 514 L 372 514 M 332 538 L 372 538" fill="none" ${THIN}/>
      <rect x="632" y="492" width="40" height="74" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 632 514 L 672 514 M 632 538 L 672 538" fill="none" ${THIN}/>

      <!-- Chunky Pickup Monster Truck Body -->
      <path d="M 202 356 L 418 356 L 442 224 L 636 224 L 688 336 L 812 352 C 836 358 844 388 840 426 L 840 470 L 202 470 Z" fill="#ffffff" ${LINE}/>

      <!-- Cab Windows -->
      <path d="M 458 248 L 538 248 L 538 342 L 440 342 Z" fill="#ffffff" ${THIN}/>
      <path d="M 556 248 L 622 248 L 664 342 L 556 342 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Bumper & Headlight -->
      <rect x="812" y="424" width="52" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="802" y="366" width="36" height="36" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Rear Bumper -->
      <rect x="176" y="424" width="46" height="44" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Bold Lightning Bolt Stripe on Truck Side -->
      <polygon points="242,418 394,382 374,412 522,386 436,442 454,416 242,442" fill="#ffffff" ${THIN}/>

      <!-- GIANT Ridged Monster Truck Tires (Left & Right) -->
      <g>
        <!-- Outer tread lugs -->
        <circle cx="348" cy="596" r="130" fill="#ffffff" ${LINE}/>
        <circle cx="348" cy="596" r="96" fill="#ffffff" ${LINE}/>
        <circle cx="348" cy="596" r="56" fill="#ffffff" ${LINE}/>
        <circle cx="348" cy="596" r="22" fill="#ffffff" ${THIN}/>
        <!-- Tread ridge lines connecting outer & inner tire rings -->
        <path d="M 348 466 L 348 500 M 348 692 L 348 726 M 218 596 L 252 596 M 444 596 L 478 596 M 256 504 L 280 528 M 416 664 L 440 688 M 440 504 L 416 528 M 280 664 L 256 688" fill="none" ${THIN}/>
      </g>

      <g>
        <circle cx="654" cy="596" r="130" fill="#ffffff" ${LINE}/>
        <circle cx="654" cy="596" r="96" fill="#ffffff" ${LINE}/>
        <circle cx="654" cy="596" r="56" fill="#ffffff" ${LINE}/>
        <circle cx="654" cy="596" r="22" fill="#ffffff" ${THIN}/>
        <path d="M 654 466 L 654 500 M 654 692 L 654 726 M 524 596 L 558 596 M 750 596 L 784 596 M 562 504 L 586 528 M 722 664 L 746 688 M 746 504 L 722 528 M 586 664 L 562 688" fill="none" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'dg-ice-king',
    theme: 'danny-go',
    title: 'Ice King Freeze!',
    emoji: '🧊',
    accent: '#c4f2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Hanging Frosty Icicles along Top Border -->
      <path d="M -10 -10 L 1010 -10 L 1010 56 L 948 158 L 906 64 L 848 134 L 798 54 L 744 126 L 698 48 L 302 48 L 256 126 L 202 54 L 152 134 L 94 64 L 52 158 L -10 56 Z" fill="#ffffff" ${LINE}/>

      <!-- Snowy Frost Hills at Bottom -->
      <path d="M -10 668 Q 220 606 460 658 Q 740 706 1010 626 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Crystal Snowflakes Left & Right -->
      <path d="M 148 242 L 164 302 L 222 280 L 188 332 L 246 350 L 188 368 L 222 420 L 164 398 L 148 458 L 132 398 L 74 420 L 108 368 L 50 350 L 108 332 L 74 280 L 132 302 Z" fill="#ffffff" ${LINE}/>
      <circle cx="148" cy="350" r="24" fill="#ffffff" ${THIN}/>

      <path d="M 852 242 L 868 302 L 926 280 L 892 332 L 950 350 L 892 368 L 926 420 L 868 398 L 852 458 L 836 398 L 778 420 L 812 368 L 754 350 L 812 332 L 778 280 L 836 302 Z" fill="#ffffff" ${LINE}/>
      <circle cx="852" cy="350" r="24" fill="#ffffff" ${THIN}/>

      <!-- Ice Golem Legs -->
      <path d="M 388 574 L 368 708 L 468 708 L 484 596 Z" fill="#ffffff" ${LINE}/>
      <path d="M 612 574 L 632 708 L 532 708 L 516 596 Z" fill="#ffffff" ${LINE}/>

      <!-- Ice Golem Playful Raised "FREEZE!" Arms -->
      <path d="M 358 438 L 244 486 L 204 556 L 252 586 L 304 522 L 378 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 438 L 756 486 L 796 556 L 748 586 L 696 522 L 622 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Frosty Chunky Hands -->
      <circle cx="216" cy="574" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="784" cy="574" r="38" fill="#ffffff" ${LINE}/>

      <!-- Big Grinning Snow-Monster / Ice-Golem Torso -->
      <path d="M 358 378 C 324 446 332 564 388 604 C 454 636 546 636 612 604 C 668 564 676 446 642 378 Z" fill="#ffffff" ${LINE}/>

      <!-- Icy Shoulder Crystal Spikes -->
      <polygon points="348,408 286,368 326,448" fill="#ffffff" ${LINE}/>
      <polygon points="652,408 714,368 674,448" fill="#ffffff" ${LINE}/>

      <!-- Faceted Ice Crystal Gem on Chest -->
      <polygon points="500,446 546,506 500,566 454,506" fill="#ffffff" ${LINE}/>
      <polygon points="500,470 524,506 500,542 476,506" fill="#ffffff" ${THIN}/>

      <!-- Ice Golem Head -->
      <path d="M 366 266 C 364 198 424 168 500 168 C 576 168 636 198 634 266 C 632 346 574 396 500 396 C 426 396 368 346 366 266 Z" fill="#ffffff" ${LINE}/>

      <!-- Cool Jagged Frosty Ice Crown -->
      <path d="M 392 194 L 368 92 L 440 144 L 500 56 L 560 144 L 632 92 L 608 194 Q 500 218 392 194 Z" fill="#ffffff" ${LINE}/>
      <!-- Crown Crystal Gems -->
      <polygon points="500,118 518,150 500,180 482,150" fill="#ffffff" ${THIN}/>
      <circle cx="428" cy="166" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="572" cy="166" r="14" fill="#ffffff" ${THIN}/>

      <!-- Frosty Eyebrows & Big Happy Eyes -->
      <path d="M 412 246 L 474 236 M 588 246 L 526 236" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="446" cy="274" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="441" cy="267" r="5" fill="#ffffff"/>
      <ellipse cx="554" cy="274" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="549" cy="267" r="5" fill="#ffffff"/>

      <!-- Ice Crystal Nose & Huge Grinning Mouth -->
      <polygon points="500,284 522,312 478,312" fill="#ffffff" ${THIN}/>
      <path d="M 432 330 Q 500 348 568 330 C 558 378 442 378 432 330 Z" fill="#ffffff" ${THIN}/>
      <path d="M 468 338 L 468 366 M 500 340 L 500 368 M 532 338 L 532 366" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-spooky-skeleton',
    theme: 'danny-go',
    title: 'Silly Skeleton Dance',
    emoji: '🦴',
    accent: '#e4dcff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Spooky-Cute Nighttime Hill -->
      <path d="M -10 688 Q 260 638 500 672 Q 760 704 1010 650 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Smiling Crescent Moon top-left -->
      <path d="M 176 74 C 102 82 64 152 84 222 C 104 292 178 326 244 296 C 186 292 146 250 144 192 C 142 138 158 98 176 74 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Friendly Cartoon Bats -->
      <g>
        <path d="M 804 174 C 774 128 712 126 686 168 C 712 174 732 188 742 208 C 760 194 780 194 794 204 Z" fill="#ffffff" ${THIN}/>
        <path d="M 852 174 C 882 128 944 126 970 168 C 944 174 924 188 914 208 C 896 194 876 194 862 204 Z" fill="#ffffff" ${THIN}/>
        <path d="M 796 154 L 788 124 L 814 146 L 842 146 L 868 124 L 860 154 C 874 176 864 212 828 214 C 792 212 782 176 796 154 Z" fill="#ffffff" ${LINE}/>
        <circle cx="814" cy="174" r="7" fill="#2b2236"/>
        <circle cx="842" cy="174" r="7" fill="#2b2236"/>
        <path d="M 818 192 Q 828 202 838 192" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Floating Music Notes & Stars -->
      <path d="M 136 534 L 136 436 L 214 420 L 214 518 L 196 518 L 196 444 L 154 454 L 154 534 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="128" cy="540" rx="22" ry="16" transform="rotate(-18 128 540)" fill="#ffffff" ${THIN}/>
      <ellipse cx="188" cy="524" rx="22" ry="16" transform="rotate(-18 188 524)" fill="#ffffff" ${THIN}/>

      <path d="M 852 448 L 866 482 L 902 486 L 874 508 L 882 544 L 852 524 L 822 544 L 830 508 L 802 486 L 838 482 Z" fill="#ffffff" ${THIN}/>

      <!-- Silly Dancing Skeleton Legs (big rounded chunky bones!) -->
      <rect x="424" y="514" width="36" height="96" rx="18" transform="rotate(14 442 562)" fill="#ffffff" ${LINE}/>
      <circle cx="424" cy="608" r="22" fill="#ffffff" ${LINE}/>
      <rect x="404" y="608" width="36" height="96" rx="18" transform="rotate(6 422 656)" fill="#ffffff" ${LINE}/>
      <ellipse cx="386" cy="708" rx="48" ry="22" fill="#ffffff" ${LINE}/>

      <rect x="546" y="506" width="36" height="96" rx="18" transform="rotate(-24 564 554)" fill="#ffffff" ${LINE}/>
      <circle cx="592" cy="596" r="22" fill="#ffffff" ${LINE}/>
      <rect x="582" y="592" width="36" height="92" rx="18" transform="rotate(14 600 638)" fill="#ffffff" ${LINE}/>
      <ellipse cx="624" cy="692" rx="48" ry="22" transform="rotate(-10 624 692)" fill="#ffffff" ${LINE}/>

      <!-- Rounded Pelvis Bone -->
      <path d="M 412 484 C 412 464 446 458 474 470 L 526 470 C 554 458 588 464 588 484 C 588 524 552 536 516 522 L 484 522 C 448 536 412 524 412 484 Z" fill="#ffffff" ${LINE}/>

      <!-- Spine Bones -->
      <rect x="480" y="302" width="40" height="178" rx="16" fill="#ffffff" ${LINE}/>

      <!-- Chunky Ribcage Bones (3 pairs of rounded ribs!) -->
      <rect x="404" y="324" width="192" height="32" rx="16" fill="#ffffff" ${LINE}/>
      <rect x="414" y="366" width="172" height="32" rx="16" fill="#ffffff" ${LINE}/>
      <rect x="428" y="408" width="144" height="32" rx="16" fill="#ffffff" ${LINE}/>
      <!-- Center Sternum Bone -->
      <rect x="482" y="322" width="36" height="122" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Silly Jazz-Hands Dancing Arms -->
      <circle cx="394" cy="340" r="22" fill="#ffffff" ${LINE}/>
      <rect x="302" y="324" width="96" height="34" rx="17" transform="rotate(18 350 341)" fill="#ffffff" ${LINE}/>
      <circle cx="296" cy="324" r="20" fill="#ffffff" ${LINE}/>
      <rect x="256" y="232" width="34" height="96" rx="17" transform="rotate(-16 273 280)" fill="#ffffff" ${LINE}/>
      <!-- Waving Bony Hand -->
      <path d="M 242 232 C 218 208 232 178 256 196 C 260 172 288 176 284 202 C 304 188 320 214 294 234 C 280 250 256 248 242 232 Z" fill="#ffffff" ${LINE}/>

      <circle cx="606" cy="340" r="22" fill="#ffffff" ${LINE}/>
      <rect x="602" y="324" width="96" height="34" rx="17" transform="rotate(-18 650 341)" fill="#ffffff" ${LINE}/>
      <circle cx="704" cy="324" r="20" fill="#ffffff" ${LINE}/>
      <rect x="710" y="232" width="34" height="96" rx="17" transform="rotate(16 727 280)" fill="#ffffff" ${LINE}/>
      <path d="M 758 232 C 782 208 768 178 744 196 C 740 172 712 176 716 202 C 696 188 680 214 706 234 C 720 250 744 248 758 232 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Cheerful Cartoon Skull -->
      <path d="M 384 204 C 384 126 436 92 500 92 C 564 92 616 126 616 204 C 616 248 594 272 570 282 L 566 314 C 546 330 454 330 434 314 L 430 282 C 406 272 384 248 384 204 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Friendly Eye Sockets with Cute Sparkly Pupils -->
      <circle cx="450" cy="206" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="454" cy="206" r="14" fill="#2b2236"/>
      <circle cx="449" cy="200" r="5" fill="#ffffff"/>

      <circle cx="550" cy="206" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="546" cy="206" r="14" fill="#2b2236"/>
      <circle cx="541" cy="200" r="5" fill="#ffffff"/>

      <!-- Cute Heart-Shaped Nose Hole -->
      <path d="M 484 248 C 484 236 498 234 500 244 C 502 234 516 236 516 248 C 516 260 500 272 500 272 C 500 272 484 260 484 248 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Happy Toothy Skeleton Grin -->
      <path d="M 442 288 Q 500 310 558 288" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 466 292 L 466 322 M 500 298 L 500 326 M 534 292 L 534 322" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-bouncing-time',
    theme: 'danny-go',
    title: 'Bouncing Time!',
    emoji: '🏀',
    accent: '#ffe4b0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Soft Grass Ground -->
      <path d="M -10 670 Q 250 634 500 662 Q 750 690 1010 648 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 88 164 C 64 164 56 130 82 118 C 82 86 124 72 152 94 C 176 70 226 82 230 116 C 258 122 264 156 236 164 Z" fill="#ffffff" ${LINE}/>
      <path d="M 754 158 C 730 158 722 124 748 112 C 748 80 790 66 818 88 C 842 64 892 76 896 110 C 924 116 930 150 902 158 Z" fill="#ffffff" ${LINE}/>

      <!-- Motion-Arc Bounce Trails & Stars -->
      <path d="M 272 528 Q 214 398 282 288" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 18"/>
      <path d="M 718 528 Q 778 398 712 288" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 18"/>

      <path d="M 358 106 L 370 138 L 404 142 L 378 164 L 386 196 L 358 178 L 330 196 L 338 164 L 312 142 L 346 138 Z" fill="#ffffff" ${THIN}/>
      <path d="M 642 106 L 654 138 L 688 142 L 662 164 L 670 196 L 642 178 L 614 196 L 622 164 L 596 142 L 630 138 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT Cartoon Trampoline Legs -->
      <path d="M 244 612 L 244 714 C 244 734 268 742 308 742 L 354 742 L 354 712 L 278 712 L 278 612 Z" fill="#ffffff" ${LINE}/>
      <path d="M 756 612 L 756 714 C 756 734 732 742 692 742 L 646 742 L 646 712 L 722 712 L 722 612 Z" fill="#ffffff" ${LINE}/>
      <rect x="480" y="646" width="40" height="86" rx="10" fill="#ffffff" ${LINE}/>

      <!-- Trampoline Outer Safety Pad & Jumping Mat -->
      <ellipse cx="500" cy="594" rx="340" ry="86" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="588" rx="258" ry="56" fill="#ffffff" ${LINE}/>
      <!-- Trampoline Springs/Pad Segments (edge-to-edge between mat & outer rim!) -->
      <path d="M 242 588 L 160 594 M 758 588 L 840 594 M 500 644 L 500 680 M 346 632 L 316 664 M 654 632 L 684 664 M 346 544 L 316 520 M 654 544 L 684 520" fill="none" ${THIN}/>

      <!-- Bouncing Giant Striped Beach Ball (Left) -->
      <g>
        <circle cx="236" cy="364" r="82" fill="#ffffff" ${LINE}/>
        <path d="M 236 282 C 194 316 194 412 236 446" fill="none" ${THIN}/>
        <path d="M 236 282 C 278 316 278 412 236 446" fill="none" ${THIN}/>
        <path d="M 154 364 Q 236 336 318 364" fill="none" ${THIN}/>
        <circle cx="236" cy="364" r="22" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Bouncing Mini Ball (Right) -->
      <g>
        <circle cx="776" cy="376" r="56" fill="#ffffff" ${LINE}/>
        <path d="M 720 376 Q 776 350 832 376 M 776 320 Q 752 376 776 432" fill="none" ${THIN}/>
      </g>

      <!-- Happy Springy Cartoon Frog Mid-Bounce! -->
      <!-- Outstretched Bouncing Hind Legs -->
      <path d="M 434 398 L 364 460 L 408 504 L 382 528 L 434 516 L 444 472 L 464 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 566 398 L 636 460 L 592 504 L 618 528 L 566 516 L 556 472 L 536 434 Z" fill="#ffffff" ${LINE}/>

      <!-- Joyful Outstretched Front Arms -->
      <path d="M 426 326 L 348 274 C 330 264 344 236 368 248 L 444 294 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 326 L 652 274 C 670 264 656 236 632 248 L 556 294 Z" fill="#ffffff" ${LINE}/>

      <!-- Plump Frog Body -->
      <ellipse cx="500" cy="364" rx="96" ry="84" fill="#ffffff" ${LINE}/>
      <!-- Frog Belly Patch -->
      <ellipse cx="500" cy="378" rx="64" ry="54" fill="#ffffff" ${THIN}/>

      <!-- Frog Head & Giant Happy Eyes on Top -->
      <ellipse cx="500" cy="272" rx="108" ry="74" fill="#ffffff" ${LINE}/>
      <circle cx="444" cy="204" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="444" cy="204" r="16" fill="#2b2236"/>
      <circle cx="438" cy="197" r="6" fill="#ffffff"/>

      <circle cx="556" cy="204" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="556" cy="204" r="16" fill="#2b2236"/>
      <circle cx="550" cy="197" r="6" fill="#ffffff"/>

      <!-- Rosy Frog Cheeks & Huge Grin -->
      <ellipse cx="422" cy="284" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="578" cy="284" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <path d="M 442 292 Q 500 332 558 292" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-digging-dirt',
    theme: 'danny-go',
    title: 'Digging in the Dirt',
    emoji: '🚜',
    accent: '#ffe8b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sky Clouds -->
      <path d="M 104 162 C 80 162 72 128 98 116 C 98 84 140 70 168 92 C 192 68 242 80 246 114 C 274 120 280 154 252 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 156 C 716 156 708 126 732 114 C 732 86 770 74 796 94 C 818 72 862 84 866 114 C 892 120 896 150 870 156 Z" fill="#ffffff" ${LINE}/>

      <!-- Ground & Big Lumpy Dirt Mound on Right -->
      <path d="M 556 664 C 600 546 686 488 792 496 C 892 504 956 572 1010 644 L 1010 810 L 540 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 668 Q 280 646 560 668 Q 780 688 1010 656 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Construction Hard Hat resting on Dirt Mound -->
      <path d="M 776 502 C 776 446 824 416 868 416 C 912 416 958 446 958 502 Z" fill="#ffffff" ${LINE}/>
      <rect x="756" y="496" width="222" height="24" rx="12" fill="#ffffff" ${LINE}/>
      <path d="M 848 416 L 848 496 M 888 416 L 888 496" fill="none" ${THIN}/>

      <!-- Hidden Sparkling Treasure Gems peeking out of Dirt! -->
      <polygon points="736,596 764,564 812,564 840,596 788,650" fill="#ffffff" ${LINE}/>
      <path d="M 736 596 L 840 596 M 764 564 L 788 596 L 812 564" fill="none" ${THIN}/>

      <polygon points="866,642 888,616 926,616 948,642 907,686" fill="#ffffff" ${LINE}/>
      <path d="M 866 642 L 948 642" fill="none" ${THIN}/>

      <polygon points="644,698 676,668 708,698 676,738" fill="#ffffff" ${LINE}/>

      <!-- Articulated Excavator Digging Boom & Dipper Arm -->
      <path d="M 412 442 L 548 228 C 564 206 594 204 612 222 L 732 346 L 692 384 L 584 278 L 468 474 Z" fill="#ffffff" ${LINE}/>
      <!-- Hydraulic Cylinder Piston -->
      <path d="M 472 342 L 542 296 L 558 318 L 488 364 Z" fill="#ffffff" ${THIN}/>
      <!-- Pivot Circles -->
      <circle cx="584" cy="248" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="712" cy="364" r="22" fill="#ffffff" ${LINE}/>

      <!-- Big Curved Digging Scoop Bucket with Teeth -->
      <path d="M 718 358 L 782 426 C 806 456 792 508 752 522 L 656 544 L 680 484 L 644 484 L 668 446 L 638 434 L 684 402 Z" fill="#ffffff" ${LINE}/>

      <!-- Exhaust Pipe & Warning Beacon on Cab Roof -->
      <rect x="194" y="294" width="28" height="82" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 304 282 C 304 252 350 252 350 282 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Cartoon Excavator Cab -->
      <path d="M 152 372 L 246 372 L 270 280 L 424 280 L 460 398 L 460 544 L 152 544 Z" fill="#ffffff" ${LINE}/>
      <!-- Cab Big Window -->
      <path d="M 288 304 L 404 304 L 434 398 L 274 398 Z" fill="#ffffff" ${THIN}/>
      <!-- Cab Stripe Panel -->
      <rect x="152" y="454" width="308" height="44" fill="#ffffff" ${THIN}/>
      <path d="M 218 454 L 194 498 M 286 454 L 262 498 M 354 454 L 330 498 M 422 454 L 398 498" fill="none" ${THIN}/>

      <!-- Rolling Caterpillar Tracks -->
      <rect x="128" y="544" width="376" height="134" rx="67" fill="#ffffff" ${LINE}/>
      <rect x="164" y="576" width="304" height="70" rx="35" fill="#ffffff" ${LINE}/>

      <!-- 4 Chunky Road Wheels inside Track -->
      <circle cx="204" cy="611" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="278" cy="611" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="352" cy="611" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="426" cy="611" r="28" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'dg-pirate-ship',
    theme: 'danny-go',
    title: 'Pirate Ship Adventure',
    emoji: '🏴‍☠️',
    accent: '#c8e8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Bright Cartoon Sun top-left -->
      <circle cx="130" cy="126" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 130 50 L 130 62 M 130 190 L 130 202 M 54 126 L 66 126 M 194 126 L 206 126 M 76 72 L 86 82 M 174 170 L 184 180 M 184 72 L 174 82 M 86 170 L 76 180" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Fluffy Cloud -->
      <path d="M 656 146 C 632 146 624 114 650 102 C 650 72 690 58 716 80 C 740 58 788 70 792 102 C 818 108 824 140 796 146 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Island & Leaning Palm Tree on Right -->
      <path d="M 852 572 C 838 498 852 426 894 374 L 924 388 C 890 434 880 500 894 572 Z" fill="#ffffff" ${LINE}/>
      <path d="M 848 520 L 888 518 M 850 472 L 892 474 M 866 426 L 906 436" fill="none" ${THIN}/>
      <!-- Palm Fronds -->
      <path d="M 906 382 C 858 344 806 350 778 386 C 818 378 860 382 902 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 906 382 C 884 328 842 308 804 322 C 842 336 874 354 902 386 Z" fill="#ffffff" ${LINE}/>
      <path d="M 906 382 C 934 334 976 326 998 352 C 968 358 938 370 912 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 906 382 C 950 368 986 392 990 430 C 962 412 934 400 908 394 Z" fill="#ffffff" ${LINE}/>
      <circle cx="894" cy="398" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="918" cy="402" r="14" fill="#ffffff" ${THIN}/>
      <!-- Sandy Island Mound -->
      <path d="M 758 634 C 776 558 864 532 1010 546 L 1010 666 L 750 666 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Ocean Wave -->
      <path d="M -10 598 Q 110 546 230 598 T 470 598 T 710 598 T 1010 588 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Pirate Ship Tall Masts -->
      <rect x="444" y="96" width="28" height="396" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="278" y="182" width="24" height="310" rx="8" fill="#ffffff" ${LINE}/>
      <!-- Bowsprit at Front -->
      <path d="M 214 484 L 78 408 L 90 386 L 234 464 Z" fill="#ffffff" ${LINE}/>

      <!-- Crow's Nest -->
      <path d="M 418 164 L 498 164 L 488 212 L 428 212 Z" fill="#ffffff" ${LINE}/>

      <!-- Pirate Treasure Star Flag at Top -->
      <path d="M 472 102 Q 542 82 612 114 L 584 146 L 612 180 Q 542 156 472 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 534 114 L 542 134 L 564 136 L 548 150 L 552 170 L 534 158 L 516 170 L 520 150 L 504 136 L 526 134 Z" fill="#ffffff" ${THIN}/>

      <!-- Billowing Striped Sails -->
      <!-- Main Sail -->
      <path d="M 358 228 Q 458 210 572 228 C 606 300 604 378 566 446 Q 458 426 350 446 C 382 378 386 300 358 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 374 300 Q 478 284 592 300 M 372 374 Q 476 358 588 374" fill="none" ${THIN}/>

      <!-- Front Sail -->
      <path d="M 206 254 Q 288 240 364 254 C 388 312 384 374 358 428 Q 282 414 200 428 C 226 374 228 312 206 254 Z" fill="#ffffff" ${LINE}/>
      <path d="M 218 314 Q 296 302 376 314 M 214 374 Q 294 362 372 374" fill="none" ${THIN}/>

      <!-- Cute Cartoon Parrot perched on Front Railing -->
      <g>
        <path d="M 204 468 C 194 422 224 396 254 406 C 276 414 282 444 274 476 L 210 476 Z" fill="#ffffff" ${LINE}/>
        <path d="M 210 422 C 188 422 184 446 206 448 Z" fill="#ffffff" ${THIN}/>
        <path d="M 232 436 C 254 434 268 452 260 474 C 242 474 228 456 232 436 Z" fill="#ffffff" ${THIN}/>
        <circle cx="228" cy="424" r="6" fill="#2b2236"/>
      </g>

      <!-- Pirate Galleon Curved Wooden Hull -->
      <path d="M 164 472 L 584 472 L 604 422 L 732 422 L 690 644 L 222 644 C 184 594 166 534 164 472 Z" fill="#ffffff" ${LINE}/>
      <!-- Deck Trim Stripe -->
      <path d="M 172 518 L 716 518" fill="none" ${THIN}/>
      <!-- 3 Round Portholes -->
      <circle cx="310" cy="574" r="30" fill="#ffffff" ${LINE}/>
      <circle cx="436" cy="574" r="30" fill="#ffffff" ${LINE}/>
      <circle cx="562" cy="574" r="30" fill="#ffffff" ${LINE}/>

      <!-- Big Layered Foreground Ocean Waves -->
      <path d="M -10 646 Q 120 584 250 646 T 510 646 T 770 646 T 1010 636 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 732 Q 160 680 330 732 T 670 732 T 1010 724 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'dg-dino-stomp',
    theme: 'danny-go',
    title: 'Dinosaur Stomp!',
    emoji: '🦖',
    accent: '#c8f5c8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Friendly Prehistoric Volcano in Back-Right -->
      <path d="M 738 228 C 714 228 706 198 730 186 C 730 158 768 144 794 164 C 818 144 862 156 866 188 C 892 194 894 226 868 232 Z" fill="#ffffff" ${LINE}/>
      <path d="M 678 584 L 774 282 L 864 282 L 964 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 774 282 Q 819 304 864 282 L 880 334 C 860 352 844 334 832 362 C 818 394 798 378 788 344 C 778 326 768 344 756 334 Z" fill="#ffffff" ${THIN}/>

      <!-- Prehistoric Rolling Ground -->
      <path d="M -10 598 Q 250 554 500 584 Q 750 614 1010 568 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Leafy Jungle Ferns Left -->
      <path d="M 76 646 C 34 562 42 464 114 402 C 134 484 128 576 106 646 Z" fill="#ffffff" ${LINE}/>
      <path d="M 102 646 C 98 552 138 476 218 450 C 204 524 176 594 134 646 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant 3-Toed Dinosaur Footprints on Foreground Ground -->
      <g>
        <ellipse cx="186" cy="726" rx="44" ry="26" fill="#ffffff" ${THIN}/>
        <circle cx="144" cy="692" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="186" cy="680" r="15" fill="#ffffff" ${THIN}/>
        <circle cx="228" cy="692" r="14" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="838" cy="718" rx="44" ry="26" fill="#ffffff" ${THIN}/>
        <circle cx="796" cy="684" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="838" cy="672" r="15" fill="#ffffff" ${THIN}/>
        <circle cx="880" cy="684" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Back Ridge Spines along T-Rex Back & Tail -->
      <polygon points="440,296 476,256 492,310" fill="#ffffff" ${THIN}/>
      <polygon points="496,326 544,296 548,354" fill="#ffffff" ${THIN}/>
      <polygon points="554,370 608,352 598,410" fill="#ffffff" ${THIN}/>
      <polygon points="604,424 656,416 638,468" fill="#ffffff" ${THIN}/>
      <polygon points="658,476 704,462 692,508" fill="#ffffff" ${THIN}/>

      <!-- T-Rex Planted Back Leg -->
      <path d="M 484 522 L 478 674 L 444 686 C 430 694 434 720 456 720 L 552 720 C 570 720 576 702 572 678 L 560 524 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Grinning T-Rex Body & Sweeping Tail -->
      <path d="M 332 320 C 294 416 308 538 394 584 C 468 622 574 606 654 574 C 742 540 818 480 848 416 C 788 456 722 486 656 482 C 620 404 548 336 456 302 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Striped Belly Patch -->
      <path d="M 336 376 C 312 454 328 536 392 574 C 434 558 454 484 436 404 Z" fill="#ffffff" ${THIN}/>
      <path d="M 326 446 L 436 446 M 332 504 L 426 504" fill="none" ${THIN}/>

      <!-- Cute Tiny T-Rex Arms waving happily! -->
      <path d="M 358 384 L 274 398 C 258 402 260 426 280 426 L 366 420 Z" fill="#ffffff" ${LINE}/>
      <path d="M 418 408 L 336 426 C 320 432 324 456 344 454 L 426 442 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Lifted STOMPING Front Leg -->
      <path d="M 366 484 C 328 504 316 558 342 596 L 294 614 C 276 626 286 656 314 656 L 408 656 C 432 656 444 634 436 606 L 434 516 Z" fill="#ffffff" ${LINE}/>

      <!-- Stomp Puff Dust Clouds beneath Lifted Foot -->
      <path d="M 272 698 C 252 698 248 668 270 660 C 278 638 314 638 326 658 C 348 646 382 658 380 682 C 398 692 390 714 366 714 L 284 714 C 274 714 270 708 272 698 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Grinning Cartoon T-Rex Head -->
      <path d="M 444 294 C 452 216 406 132 316 128 C 232 124 166 178 168 244 C 170 280 198 300 236 304 L 210 338 C 250 374 334 380 398 352 C 428 338 442 316 444 294 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Happy Toothy Smile & Rounded Teeth -->
      <path d="M 206 284 C 254 298 326 294 374 268" fill="none" ${LINE}/>
      <polygon points="228,288 244,322 262,292" fill="#ffffff" ${THIN}/>
      <polygon points="266,292 282,326 300,292" fill="#ffffff" ${THIN}/>
      <polygon points="304,292 320,322 338,284" fill="#ffffff" ${THIN}/>

      <!-- Sparkly T-Rex Eye, Nostril & Rosy Cheek -->
      <circle cx="332" cy="196" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="326" cy="196" r="14" fill="#2b2236"/>
      <circle cx="320" cy="189" r="5" fill="#ffffff"/>
      <circle cx="212" cy="212" r="9" fill="#2b2236"/>
      <ellipse cx="386" cy="248" rx="22" ry="14" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'dg-rainbow-racer',
    theme: 'danny-go',
    title: 'Rainbow Race Car',
    emoji: '🏎️',
    accent: '#ffd8e8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Grand Checkered Finish Arch in Background -->
      <rect x="118" y="210" width="52" height="390" fill="#ffffff" ${LINE}/>
      <rect x="830" y="210" width="52" height="390" fill="#ffffff" ${LINE}/>
      <path d="M 102 214 Q 500 54 898 214 L 898 286 Q 500 126 102 286 Z" fill="#ffffff" ${LINE}/>
      <!-- Checkered Banner Dividers -->
      <path d="M 102 250 Q 500 90 898 250" fill="none" ${THIN}/>
      <path d="M 210 184 L 210 256 M 306 154 L 306 226 M 404 138 L 404 210 M 500 134 L 500 206 M 596 138 L 596 210 M 694 154 L 694 226 M 790 184 L 790 256" fill="none" ${THIN}/>

      <!-- Racetrack Road -->
      <path d="M -10 584 L 1010 584 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Road Dashed Center Stripe -->
      <rect x="64" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="318" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="572" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="826" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Speed Flame & Star Trail zooming behind Car -->
      <path d="M 232 456 C 164 434 94 452 46 492 C 98 486 136 496 156 516 C 110 526 78 552 60 586 C 122 574 176 566 232 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 118 332 L 130 362 L 164 366 L 138 386 L 146 418 L 118 400 L 90 418 L 98 386 L 72 366 L 106 362 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 316 L 896 346 L 930 350 L 904 370 L 912 402 L 884 384 L 856 402 L 864 370 L 838 350 L 872 346 Z" fill="#ffffff" ${THIN}/>

      <!-- Tall Rear Spoiler Wing -->
      <path d="M 236 456 L 204 362 L 246 362 L 274 456 Z" fill="#ffffff" ${LINE}/>
      <path d="M 152 332 L 278 346 L 268 386 L 144 372 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Racing Driver Helmet peeking out of Cockpit -->
      <path d="M 414 416 C 414 334 484 314 532 346 C 556 362 562 394 556 426 Z" fill="#ffffff" ${LINE}/>
      <!-- Helmet Visor -->
      <path d="M 484 362 C 516 358 544 370 554 394 L 490 404 C 480 392 478 372 484 362 Z" fill="#ffffff" ${THIN}/>

      <!-- Sleek Chunky Cartoon Race Car Body -->
      <path d="M 206 454 L 386 422 C 440 412 528 408 594 432 L 818 474 C 874 486 908 526 906 574 L 906 604 L 194 604 L 194 494 C 194 470 198 458 206 454 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Aerodynamic Nose Wing -->
      <path d="M 832 560 L 940 568 C 954 574 954 606 934 612 L 824 612 Z" fill="#ffffff" ${LINE}/>

      <!-- Bold Rainbow Racing Stripe Band along Car -->
      <path d="M 196 512 L 896 534 L 902 568 L 196 554 Z" fill="#ffffff" ${THIN}/>

      <!-- Big #1 Race Number Circle Badge -->
      <circle cx="548" cy="512" r="56" fill="#ffffff" ${LINE}/>
      <!-- Chunky Closed Polygon Numeral "1" -->
      <path d="M 526 488 L 552 474 L 564 474 L 564 536 L 578 536 L 578 552 L 526 552 L 526 536 L 542 536 L 542 496 L 526 504 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Wide Racing Slick Tires with Star Alloy Rims -->
      <g>
        <circle cx="316" cy="604" r="90" fill="#ffffff" ${LINE}/>
        <circle cx="316" cy="604" r="52" fill="#ffffff" ${LINE}/>
        <path d="M 316 562 L 328 590 L 358 594 L 336 614 L 342 642 L 316 626 L 290 642 L 296 614 L 274 594 L 304 590 Z" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="746" cy="604" r="90" fill="#ffffff" ${LINE}/>
        <circle cx="746" cy="604" r="52" fill="#ffffff" ${LINE}/>
        <path d="M 746 562 L 758 590 L 788 594 L 766 614 L 772 642 L 746 626 L 720 642 L 726 614 L 704 594 L 734 590 Z" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'dg-rocket-blast',
    theme: 'danny-go',
    title: 'Blast Off Rocket!',
    emoji: '🚀',
    accent: '#cce0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Smiling Crescent Moon Upper-Left -->
      <path d="M 192 78 C 118 86 80 156 100 226 C 120 296 194 330 260 300 C 202 296 162 254 160 196 C 158 142 174 102 192 78 Z" fill="#ffffff" ${LINE}/>

      <!-- Ringed Planet (Saturn) Upper-Right -->
      <g>
        <!-- Back Ring Arc -->
        <path d="M 712 204 C 718 172 786 156 842 162 C 896 168 946 192 940 222 L 910 220 C 912 204 878 188 836 184 C 794 180 750 190 742 208 Z" fill="#ffffff" ${LINE}/>
        <!-- Planet Sphere -->
        <circle cx="826" cy="204" r="70" fill="#ffffff" ${LINE}/>
        <!-- Front Ring Band -->
        <path d="M 712 204 C 704 238 770 256 836 250 C 902 244 950 220 940 194 L 912 198 C 916 212 882 226 832 230 C 782 234 742 222 742 206 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Small Cratered Moon / Asteroid Bottom-Left & Right -->
      <circle cx="152" cy="482" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="138" cy="468" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="168" cy="496" r="9" fill="#ffffff" ${THIN}/>

      <!-- Chunky 5-Point & 4-Point Space Stars -->
      <path d="M 274 344 L 288 378 L 324 382 L 296 404 L 304 440 L 274 420 L 244 440 L 252 404 L 224 382 L 260 378 Z" fill="#ffffff" ${LINE}/>
      <path d="M 762 396 L 776 430 L 812 434 L 784 456 L 792 492 L 762 472 L 732 492 L 740 456 L 712 434 L 748 430 Z" fill="#ffffff" ${LINE}/>
      <path d="M 884 494 L 896 528 L 930 540 L 896 552 L 884 586 L 872 552 L 838 540 L 872 528 Z" fill="#ffffff" ${THIN}/>
      <path d="M 322 126 L 332 154 L 360 164 L 332 174 L 322 202 L 312 174 L 284 164 L 312 154 Z" fill="#ffffff" ${THIN}/>

      <!-- Billowing Launch Smoke Puff Clouds at Bottom -->
      <path d="M 118 764 C 90 764 80 720 112 702 C 110 656 164 636 202 664 C 234 624 304 638 312 686 C 344 692 348 748 314 764 Z" fill="#ffffff" ${LINE}/>
      <path d="M 686 764 C 652 748 656 692 688 686 C 696 638 766 624 798 664 C 836 636 890 656 888 702 C 920 720 910 764 882 764 Z" fill="#ffffff" ${LINE}/>

      <!-- Roaring Layered Rocket Flame Plume -->
      <path d="M 432 544 C 392 612 414 704 500 764 C 586 704 608 612 568 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 460 548 C 440 604 456 668 500 708 C 544 668 560 604 540 548 Z" fill="#ffffff" ${THIN}/>

      <!-- Rocket Engine Nozzle Bell -->
      <path d="M 442 504 L 558 504 L 578 552 L 422 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Swept Side Stabilizer Fins -->
      <path d="M 388 378 C 322 412 292 486 308 560 C 344 528 376 512 414 506 Z" fill="#ffffff" ${LINE}/>
      <path d="M 612 378 C 678 412 708 486 692 560 C 656 528 624 512 586 506 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Retro Rocket Ship Body -->
      <path d="M 500 66 C 588 152 630 272 616 404 C 612 448 598 486 580 512 L 420 512 C 402 486 388 448 384 404 C 370 272 412 152 500 66 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointed Nose Cone Divider & Trim Stripes -->
      <path d="M 418 192 Q 500 212 582 192" fill="none" ${LINE}/>
      <path d="M 392 432 Q 500 452 608 432" fill="none" ${LINE}/>

      <!-- Center Stabilizer Fin -->
      <path d="M 484 426 L 516 426 L 522 544 L 478 544 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Brass-Rimmed Porthole Window -->
      <circle cx="500" cy="316" r="72" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="316" r="46" fill="#ffffff" ${LINE}/>
      <!-- Cute Smiling Star inside Porthole -->
      <path d="M 500 282 L 510 304 L 534 306 L 516 322 L 522 346 L 500 334 L 478 346 L 484 322 L 466 306 L 490 304 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  }
];
