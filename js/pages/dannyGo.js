// Original hand-crafted SVG coloring pages (1000x800) for the Danny Go! theme
// Factually accurate to Danny Go! cast & iconic dance-adventure videos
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

      <!-- Dance stage floor & spotlight glow ring -->
      <path d="M -10 694 Q 500 636 1010 694 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="744" rx="250" ry="30" fill="#ffffff" ${THIN}/>

      <!-- Dynamic Starbursts & Lightning Bolts -->
      <polygon points="154,96 98,214 148,214 114,316 220,188 168,188 208,96" fill="#ffffff" ${LINE}/>
      <polygon points="852,100 800,214 848,214 816,314 918,188 866,188 906,100" fill="#ffffff" ${LINE}/>

      <!-- Comic Action Starbursts -->
      <polygon points="152,438 170,476 212,470 184,502 214,536 172,530 156,570 138,530 96,536 124,502 98,470 138,476" fill="#ffffff" ${THIN}/>
      <polygon points="848,432 866,470 908,464 880,496 910,530 868,524 852,564 834,524 792,530 820,496 794,464 834,470" fill="#ffffff" ${THIN}/>

      <!-- Beamed Music Note top-left (cleanly clear of raised fist) -->
      <path d="M 220 144 L 220 62 L 296 46 L 296 128 L 280 128 L 280 68 L 236 78 L 236 144 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="212" cy="150" rx="22" ry="16" transform="rotate(-18 212 150)" fill="#ffffff" ${THIN}/>
      <ellipse cx="272" cy="134" rx="22" ry="16" transform="rotate(-18 272 134)" fill="#ffffff" ${THIN}/>

      <!-- Single Eighth Note right (cleanly clear of raised arm) -->
      <path d="M 792 384 L 792 288 C 818 294 844 308 842 338 C 826 324 812 322 808 326 L 808 384 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="784" cy="390" rx="22" ry="16" transform="rotate(-18 784 390)" fill="#ffffff" ${THIN}/>

      <!-- Dynamic Jumping Legs (athletic joggers, one knee high, one kicked out!) -->
      <path d="M 416 510 L 336 566 L 372 642 L 424 622 L 404 576 L 478 542 Z" fill="#ffffff" ${LINE}/>
      <path d="M 578 506 L 668 552 L 642 634 L 588 618 L 606 572 L 522 544 Z" fill="#ffffff" ${LINE}/>
      <!-- Jogger Ankle Cuffs -->
      <path d="M 366 626 L 422 606 L 430 626 L 374 646 Z" fill="#ffffff" ${THIN}/>
      <path d="M 590 604 L 646 620 L 638 640 L 582 624 Z" fill="#ffffff" ${THIN}/>

      <!-- Chunky Athletic Dance Sneakers -->
      <path d="M 284 654 C 284 622 326 606 364 614 L 428 624 C 436 650 422 680 392 682 L 302 682 C 288 680 284 668 284 654 Z" fill="#ffffff" ${LINE}/>
      <path d="M 286 662 L 424 660 C 422 674 410 684 390 684 L 302 684 C 290 684 284 674 286 662 Z" fill="#ffffff" ${THIN}/>
      <path d="M 332 624 L 360 632 M 348 638 L 376 644" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <path d="M 718 652 C 718 620 676 604 638 612 L 574 622 C 566 648 580 678 610 680 L 700 680 C 714 678 718 666 718 652 Z" fill="#ffffff" ${LINE}/>
      <path d="M 578 658 L 716 660 C 718 672 712 682 700 682 L 612 682 C 592 682 580 672 578 658 Z" fill="#ffffff" ${THIN}/>
      <path d="M 670 622 L 642 630 M 654 636 L 626 642" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Energetic Pumping Dance Arms -->
      <path d="M 412 386 L 316 348 L 270 264 L 316 244 L 356 310 L 428 338 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 386 L 684 342 L 732 254 L 686 234 L 646 304 L 572 338 Z" fill="#ffffff" ${LINE}/>

      <!-- Expressive Open-Fist Hands -->
      <circle cx="286" cy="240" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="258" cy="250" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="716" cy="230" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="744" cy="240" r="14" fill="#ffffff" ${THIN}/>

      <!-- Athletic Raglan Tee Sleeves & Torso -->
      <path d="M 418 332 L 352 362 L 378 416 L 428 398 Z" fill="#ffffff" ${LINE}/>
      <path d="M 582 332 L 648 362 L 622 416 L 572 398 Z" fill="#ffffff" ${LINE}/>
      <path d="M 416 332 Q 500 358 584 332 L 598 518 Q 500 540 402 518 Z" fill="#ffffff" ${LINE}/>
      <!-- Raglan Shoulder Collar Trim -->
      <path d="M 454 338 Q 500 374 546 338 L 538 358 Q 500 388 462 358 Z" fill="#ffffff" ${THIN}/>

      <!-- Athletic Waistband / Belt -->
      <path d="M 404 494 Q 500 512 596 494 L 592 544 Q 500 562 408 544 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Danny Go! Lightning Bolt on Shirt -->
      <polygon points="514,376 468,436 504,436 486,492 544,424 508,424 532,376" fill="#ffffff" ${THIN}/>

      <!-- Neck -->
      <rect x="472" y="294" width="56" height="52" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Ears -->
      <circle cx="388" cy="224" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="612" cy="224" r="24" fill="#ffffff" ${LINE}/>

      <!-- Head -->
      <ellipse cx="500" cy="224" rx="112" ry="104" fill="#ffffff" ${LINE}/>

      <!-- Styled Swept-Up Spiky Hair (Danny Go!'s signature faux-hawk/quiff!) -->
      <path d="M 388 202 C 380 144 414 106 452 114 L 468 72 L 502 104 L 542 66 L 552 108 L 598 86 L 594 134 C 618 148 622 178 612 204 C 584 168 544 152 500 154 C 454 152 414 170 388 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 452 138 Q 500 116 554 132" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Iconic Cool Sporty Sunglasses (separate left & right frames + nose bridge!) -->
      <!-- Glasses Side Temples -->
      <path d="M 384 202 L 406 202 M 594 202 L 616 202" fill="none" ${LINE}/>
      <!-- Center Nose Bridge -->
      <path d="M 484 206 Q 500 198 516 206 L 516 222 Q 500 214 484 222 Z" fill="#ffffff" ${THIN}/>
      <!-- Left Sporty Frame & Lens -->
      <path d="M 400 192 C 422 184 468 186 488 198 C 492 222 482 250 446 252 C 414 252 396 232 400 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 202 C 430 196 462 198 476 206 C 478 224 470 240 446 240 C 422 240 410 226 412 202 Z" fill="#ffffff" ${THIN}/>
      <!-- Right Sporty Frame & Lens -->
      <path d="M 600 192 C 578 184 532 186 512 198 C 508 222 518 250 554 252 C 586 252 604 232 600 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 202 C 570 196 538 198 524 206 C 522 224 530 240 554 240 C 578 240 590 226 588 202 Z" fill="#ffffff" ${THIN}/>
      <!-- Cool Diagonal Lens Shine Streaks -->
      <path d="M 426 208 L 444 232 M 538 208 L 556 232" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Cheerful Nose & Big Charismatic Open Grin -->
      <path d="M 493 254 Q 500 264 507 254" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 448 272 Q 500 286 552 272 C 546 312 454 312 448 272 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 284 Q 500 292 536 284" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <!-- Jump-Motion Bounce Arcs under Sneakers -->
      <path d="M 294 708 Q 354 730 414 708 M 586 708 Q 646 730 706 708" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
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

      <!-- Bright Sun top-left -->
      <circle cx="128" cy="120" r="48" fill="#ffffff" ${LINE}/>
      <path d="M 128 48 L 128 60 M 128 180 L 128 192 M 56 120 L 68 120 M 188 120 L 200 120 M 78 70 L 88 80 M 168 160 L 178 170 M 178 70 L 168 80 M 88 160 L 78 170" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Billowing Volcanic Smoke Puff Clouds -->
      <path d="M 318 148 C 290 148 280 112 308 98 C 310 66 356 54 382 78 C 408 52 462 64 464 102 C 492 110 492 150 460 158 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 156 C 518 154 512 118 540 106 C 542 76 586 66 610 88 C 636 66 682 80 682 114 C 708 124 704 160 672 164 Z" fill="#ffffff" ${LINE}/>

      <!-- Dramatic Erupting Lava Plumes & Droplets -->
      <path d="M 438 242 C 396 174 338 160 302 200 C 282 222 306 248 326 228 C 346 208 384 214 406 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 562 242 C 604 174 662 160 698 200 C 718 222 694 248 674 228 C 654 208 616 214 594 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 238 C 464 180 476 126 500 120 C 524 126 536 180 520 238 Z" fill="#ffffff" ${LINE}/>
      <path d="M 244 248 C 232 278 264 290 270 264 C 272 250 254 236 244 248 Z" fill="#ffffff" ${THIN}/>
      <path d="M 754 252 C 742 282 774 294 780 268 C 782 254 764 240 754 252 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant Volcano Mountain -->
      <path d="M 156 552 C 260 462 344 354 396 232 L 604 232 C 656 354 740 462 844 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Dripping Molten Lava Cap -->
      <path d="M 396 232 Q 500 258 604 232 L 630 298 C 610 322 590 304 578 342 C 564 388 536 386 524 340 C 514 300 494 312 482 362 C 468 412 436 406 430 352 C 424 308 402 328 370 298 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Palm Tree on Right Cliff -->
      <path d="M 818 486 C 808 422 834 370 874 338 L 898 350 C 864 384 848 430 854 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 820 448 L 852 448 M 824 410 L 860 414 M 840 376 L 874 386" fill="none" ${THIN}/>
      <path d="M 886 342 C 838 308 788 316 764 350 C 802 344 842 348 882 354 Z" fill="#ffffff" ${LINE}/>
      <path d="M 886 342 C 860 290 814 272 778 286 C 816 298 850 316 880 348 Z" fill="#ffffff" ${LINE}/>
      <path d="M 886 342 C 914 288 960 278 984 304 C 952 310 920 324 892 350 Z" fill="#ffffff" ${LINE}/>
      <path d="M 886 342 C 930 320 968 344 974 384 C 944 366 916 356 888 354 Z" fill="#ffffff" ${LINE}/>
      <circle cx="880" cy="352" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 762 538 C 774 482 834 460 914 466 L 1010 486 L 1010 578 L 752 578 Z" fill="#ffffff" ${LINE}/>

      <!-- Back & Front Wavy Lava Rivers -->
      <path d="M -10 530 Q 115 490 240 530 T 490 530 T 740 530 T 1010 530 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 644 Q 125 604 260 644 T 530 644 T 800 644 T 1010 634 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bubbling Lava Bubbles -->
      <circle cx="88" cy="586" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="468" cy="588" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="712" cy="592" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="316" cy="744" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="678" cy="748" r="22" fill="#ffffff" ${THIN}/>

      <!-- Bold Flat-Topped Stepping-Stone Rocks across the Lava -->
      <path d="M 68 696 L 106 644 L 210 642 L 244 692 L 216 730 L 96 730 Z" fill="#ffffff" ${LINE}/>
      <path d="M 106 644 L 126 682 L 198 682 L 210 642 Z" fill="#ffffff" ${THIN}/>

      <path d="M 284 612 L 320 564 L 414 564 L 444 610 L 420 644 L 312 644 Z" fill="#ffffff" ${LINE}/>
      <path d="M 320 564 L 336 598 L 400 598 L 414 564 Z" fill="#ffffff" ${THIN}/>

      <path d="M 476 702 L 512 650 L 614 650 L 646 698 L 618 736 L 502 736 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 650 L 528 688 L 600 688 L 614 650 Z" fill="#ffffff" ${THIN}/>

      <path d="M 738 666 L 774 616 L 878 616 L 912 664 L 884 704 L 764 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 774 616 L 792 652 L 864 652 L 878 616 Z" fill="#ffffff" ${THIN}/>

      <!-- Curved Cartoon JUMP Arrows hopping cleanly from rock to rock! -->
      <path d="M 164 624 C 188 544 258 514 314 532 L 306 516 L 348 548 L 298 558 L 308 544 C 262 532 204 558 180 630 Z" fill="#ffffff" ${THIN}/>
      <path d="M 398 546 C 458 498 532 522 562 604 L 578 594 L 564 638 L 530 606 L 546 606 C 520 542 458 520 412 558 Z" fill="#ffffff" ${THIN}/>
      <path d="M 610 628 C 644 544 716 524 778 572 L 786 554 L 808 602 L 760 594 L 770 584 C 716 546 656 564 626 634 Z" fill="#ffffff" ${THIN}/>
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
      <circle cx="860" cy="128" r="54" fill="#ffffff" ${LINE}/>
      <path d="M 860 50 L 860 62 M 860 194 L 860 206 M 782 128 L 794 128 M 926 128 L 938 128 M 804 72 L 814 82 M 906 174 L 916 184 M 916 72 L 906 82 M 814 174 L 804 184" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Fluffy Cloud top-left -->
      <path d="M 92 178 C 66 178 58 142 84 128 C 84 92 128 76 158 98 C 182 72 238 84 242 122 C 272 128 278 168 248 178 Z" fill="#ffffff" ${LINE}/>

      <!-- Ocean Bubbles & Splash Droplets -->
      <circle cx="288" cy="242" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="246" cy="296" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="718" cy="248" r="20" fill="#ffffff" ${THIN}/>

      <!-- Back Ocean Wave -->
      <path d="M -10 540 Q 110 478 230 540 T 470 540 T 710 540 T 1010 528 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Beach Surfboard bobbing on left wave -->
      <g transform="rotate(-24 166 516)">
        <path d="M 166 364 C 222 418 228 548 198 638 L 134 638 C 104 548 110 418 166 364 Z" fill="#ffffff" ${LINE}/>
        <path d="M 166 366 L 166 638" fill="none" ${THIN}/>
        <path d="M 122 468 L 210 468 M 118 534 L 214 534" fill="none" ${THIN}/>
      </g>

      <!-- Great White Shark Tail Fin (curved dynamically) -->
      <path d="M 654 472 C 734 464 810 404 844 328 C 824 414 816 468 874 522 C 802 538 724 544 654 522 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Tall Dorsal Fin -->
      <path d="M 484 218 C 534 134 614 114 652 152 C 624 192 618 238 626 276 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Pectoral Fin -->
      <path d="M 382 396 C 320 422 288 468 308 498 C 344 494 388 474 422 446 Z" fill="#ffffff" ${LINE}/>

      <!-- Huge Energetic Leaping Great White Shark Body -->
      <path d="M 272 288 C 304 186 442 162 564 224 C 660 272 716 382 694 526 L 462 552 C 428 480 392 426 316 404 C 266 390 256 340 272 288 Z" fill="#ffffff" ${LINE}/>

      <!-- Great White Contrasting Belly Patch -->
      <path d="M 332 398 C 420 388 496 426 536 544 L 456 552 C 426 480 392 424 332 398 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Pectoral Fin -->
      <path d="M 528 380 C 590 400 650 448 640 490 C 592 490 542 468 502 434 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Goofy Toothy Grin Mouth -->
      <path d="M 294 330 C 358 322 448 332 478 372 C 454 420 382 428 326 404 C 296 392 282 360 294 330 Z" fill="#ffffff" ${LINE}/>
      <!-- Chunky Triangular Cartoon Teeth (upper & lower!) -->
      <path d="M 316 332 L 332 366 L 352 332 Z" fill="#ffffff" ${THIN}/>
      <path d="M 354 332 L 372 370 L 392 336 Z" fill="#ffffff" ${THIN}/>
      <path d="M 394 336 L 412 372 L 432 346 Z" fill="#ffffff" ${THIN}/>
      <path d="M 434 348 L 448 378 L 464 362 Z" fill="#ffffff" ${THIN}/>
      <path d="M 336 404 Q 388 382 436 402" fill="none" ${THIN}/>

      <!-- Gill Slits -->
      <path d="M 502 308 Q 490 338 502 366 M 526 314 Q 514 342 526 368 M 550 322 Q 540 346 550 370" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Expressive Goofy Eyes & Eyebrows -->
      <circle cx="380" cy="272" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="374" cy="270" r="13" fill="#2b2236"/>
      <circle cx="369" cy="264" r="5" fill="#ffffff"/>
      <circle cx="444" cy="278" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="438" cy="276" r="12" fill="#2b2236"/>
      <circle cx="433" cy="270" r="4" fill="#ffffff"/>

      <!-- Dramatic Splash Crown & Flying Droplets -->
      <path d="M 264 612 C 276 534 334 494 374 522 C 384 466 448 460 472 516 C 520 482 578 504 590 548 C 638 502 720 518 736 590 L 736 660 L 264 660 Z" fill="#ffffff" ${LINE}/>
      <path d="M 218 446 C 202 476 234 492 244 466 C 246 454 228 436 218 446 Z" fill="#ffffff" ${THIN}/>
      <path d="M 768 466 C 756 496 788 510 798 484 C 800 472 780 456 768 466 Z" fill="#ffffff" ${THIN}/>

      <!-- Curling Foreground Ocean Waves -->
      <path d="M -10 634 C 76 560 198 564 270 634 C 350 568 470 568 550 634 C 630 568 750 568 830 634 C 896 580 960 582 1010 620 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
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

      <!-- Fun Dance Stars, Paw Print & Comic Motion Lines (well clear of waving hands!) -->
      <path d="M 122 128 L 136 162 L 172 166 L 144 188 L 152 224 L 122 204 L 92 224 L 100 188 L 72 166 L 108 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 878 128 L 892 162 L 928 166 L 900 188 L 908 224 L 878 204 L 848 224 L 856 188 L 828 166 L 864 162 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Bear Paw Badges Left & Right -->
      <g>
        <ellipse cx="152" cy="482" rx="34" ry="26" fill="#ffffff" ${THIN}/>
        <circle cx="118" cy="446" r="13" fill="#ffffff" ${THIN}/>
        <circle cx="152" cy="434" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="186" cy="446" r="13" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="848" cy="488" rx="34" ry="26" fill="#ffffff" ${THIN}/>
        <circle cx="814" cy="452" r="13" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="440" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="882" cy="452" r="13" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Human Body: Jeans / Joggers Legs in Goofy Stance -->
      <path d="M 420 568 L 388 678 L 466 678 L 494 590 L 506 590 L 534 678 L 612 678 L 580 568 Z" fill="#ffffff" ${LINE}/>
      <!-- Jeans Cuffs -->
      <rect x="386" y="658" width="82" height="22" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="532" y="658" width="82" height="22" rx="6" fill="#ffffff" ${THIN}/>

      <!-- Chunky Human Sneakers -->
      <path d="M 326 708 C 326 672 370 662 410 666 L 474 674 L 476 726 L 342 726 C 330 726 326 718 326 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 328 708 L 474 708 L 474 726 L 340 726 Z" fill="#ffffff" ${THIN}/>
      <path d="M 674 708 C 674 672 630 662 590 666 L 526 674 L 524 726 L 658 726 C 670 726 674 718 674 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 708 L 672 708 L 660 726 L 526 726 Z" fill="#ffffff" ${THIN}/>

      <!-- Enthusiastic Waving Human Arms (in Hoodie Sleeves) -->
      <path d="M 404 446 L 288 386 L 244 300 L 294 278 L 334 350 L 424 398 Z" fill="#ffffff" ${LINE}/>
      <path d="M 596 446 L 712 386 L 756 300 L 706 278 L 666 350 L 576 398 Z" fill="#ffffff" ${LINE}/>
      <!-- Sleeve Cuffs -->
      <path d="M 244 300 L 294 278 L 304 298 L 254 320 Z" fill="#ffffff" ${THIN}/>
      <path d="M 756 300 L 706 278 L 696 298 L 746 320 Z" fill="#ffffff" ${THIN}/>

      <!-- Friendly Human Waving Hands -->
      <circle cx="262" cy="272" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="232" cy="284" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="738" cy="272" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="768" cy="284" r="14" fill="#ffffff" ${THIN}/>

      <!-- Waving Motion Arcs -->
      <path d="M 210 236 Q 198 264 212 294 M 790 236 Q 802 264 788 294" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Striped Casual Hoodie / Tee Torso (human proportions under GIANT mascot head!) -->
      <path d="M 402 392 Q 500 422 598 392 L 614 574 Q 500 598 386 574 Z" fill="#ffffff" ${LINE}/>
      <!-- Bold Horizontal Hoodie Stripes -->
      <path d="M 396 448 Q 500 468 604 448 L 608 486 Q 500 506 392 486 Z" fill="#ffffff" ${THIN}/>
      <!-- Kangaroo Hoodie Pocket -->
      <path d="M 434 510 L 566 510 L 578 566 L 422 566 Z" fill="#ffffff" ${THIN}/>
      <!-- Waistband -->
      <path d="M 388 564 Q 500 584 612 564 L 608 592 Q 500 612 392 592 Z" fill="#ffffff" ${THIN}/>
      <!-- Drawstrings -->
      <path d="M 476 410 L 470 462 M 524 410 L 530 462" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- GIANT Oversized Fuzzy Mascot Bear-Head Costume (slightly tilted for goofy charm!) -->
      <g transform="rotate(-4 500 246)">
        <!-- Giant Round Bear Ears -->
        <circle cx="338" cy="130" r="64" fill="#ffffff" ${LINE}/>
        <circle cx="342" cy="134" r="34" fill="#ffffff" ${THIN}/>
        <circle cx="662" cy="130" r="64" fill="#ffffff" ${LINE}/>
        <circle cx="658" cy="134" r="34" fill="#ffffff" ${THIN}/>

        <!-- Giant Plush Mascot Bear Head with Fluffy Cheek Tufts -->
        <path d="M 326 244 C 318 144 396 86 500 86 C 604 86 682 144 674 244 L 696 268 L 672 288 C 668 362 594 406 500 406 C 406 406 332 362 328 288 L 304 268 Z" fill="#ffffff" ${LINE}/>

        <!-- Fuzzy Top Head Tuft -->
        <path d="M 472 90 C 484 58 508 58 514 84 C 530 66 548 78 536 96 Q 504 102 472 90 Z" fill="#ffffff" ${THIN}/>

        <!-- Big Plush Mascot Snout / Muzzle -->
        <ellipse cx="500" cy="306" rx="92" ry="68" fill="#ffffff" ${LINE}/>

        <!-- Big Cute Bear Button Nose -->
        <path d="M 466 274 C 466 254 534 254 534 274 C 534 294 514 306 500 306 C 486 306 466 294 466 274 Z" fill="#ffffff" ${THIN}/>

        <!-- Goofy Wide Open Bear Grin -->
        <path d="M 500 306 L 500 326" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
        <path d="M 452 324 Q 476 350 500 326 Q 524 350 548 324" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

        <!-- Plush Cheeks -->
        <ellipse cx="378" cy="292" rx="26" ry="18" fill="#ffffff" ${THIN}/>
        <ellipse cx="622" cy="292" rx="26" ry="18" fill="#ffffff" ${THIN}/>

        <!-- Big Goofy Mascot Eyes with High Eyebrows -->
        <path d="M 402 184 Q 430 168 458 184 M 542 184 Q 570 168 598 184" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
        <circle cx="430" cy="224" r="30" fill="#ffffff" ${THIN}/>
        <circle cx="434" cy="224" r="15" fill="#2b2236"/>
        <circle cx="428" cy="217" r="5" fill="#ffffff"/>

        <circle cx="570" cy="224" r="30" fill="#ffffff" ${THIN}/>
        <circle cx="566" cy="224" r="15" fill="#2b2236"/>
        <circle cx="560" cy="217" r="5" fill="#ffffff"/>
      </g>
    </svg>`
  },

  {
    id: 'dg-mindy-mango',
    theme: 'danny-go',
    title: 'Mindy Mango',
    emoji: '🌻',
    accent: '#ffe8a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sunny Garden Sky Cloud -->
      <path d="M 86 154 C 62 154 54 122 80 110 C 80 80 120 66 146 88 C 170 66 218 76 222 108 C 248 114 252 148 226 154 Z" fill="#ffffff" ${LINE}/>
      <circle cx="876" cy="116" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 876 48 L 876 60 M 876 172 L 876 184 M 808 116 L 820 116 M 932 116 L 944 116 M 828 68 L 838 78 M 914 154 L 924 164 M 924 68 L 914 78 M 838 154 L 828 164" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Rolling Garden Ground Hill -->
      <path d="M -10 668 Q 250 624 500 658 Q 750 690 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Smiling Sunflower Left -->
      <g>
        <path d="M 142 664 Q 134 520 156 392 L 182 396 Q 162 520 170 664 Z" fill="#ffffff" ${LINE}/>
        <path d="M 146 544 C 92 536 74 494 114 482 C 138 486 152 512 152 542 Z" fill="#ffffff" ${THIN}/>
        <path d="M 168 504 C 222 490 236 446 196 438 C 174 446 164 474 166 502 Z" fill="#ffffff" ${THIN}/>
        <!-- Sunflower Petals -->
        <ellipse cx="168" cy="272" rx="22" ry="44" fill="#ffffff" ${THIN}/>
        <ellipse cx="168" cy="436" rx="22" ry="44" fill="#ffffff" ${THIN}/>
        <ellipse cx="86" cy="354" rx="44" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="250" cy="354" rx="44" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="110" cy="296" rx="22" ry="42" transform="rotate(-45 110 296)" fill="#ffffff" ${THIN}/>
        <ellipse cx="226" cy="296" rx="22" ry="42" transform="rotate(45 226 296)" fill="#ffffff" ${THIN}/>
        <ellipse cx="110" cy="412" rx="22" ry="42" transform="rotate(45 110 412)" fill="#ffffff" ${THIN}/>
        <ellipse cx="226" cy="412" rx="22" ry="42" transform="rotate(-45 226 412)" fill="#ffffff" ${THIN}/>
        <circle cx="168" cy="354" r="54" fill="#ffffff" ${LINE}/>
        <circle cx="150" cy="344" r="8" fill="#2b2236"/>
        <circle cx="186" cy="344" r="8" fill="#2b2236"/>
        <path d="M 148 368 Q 168 388 188 368" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Giant Smiling Sunflower Right -->
      <g>
        <path d="M 832 664 Q 844 530 824 410 L 850 406 Q 870 530 860 664 Z" fill="#ffffff" ${LINE}/>
        <path d="M 836 538 C 784 528 770 488 808 478 C 830 484 842 508 840 536 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="836" cy="298" rx="20" ry="40" fill="#ffffff" ${THIN}/>
        <ellipse cx="836" cy="446" rx="20" ry="40" fill="#ffffff" ${THIN}/>
        <ellipse cx="762" cy="372" rx="40" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="910" cy="372" rx="40" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="784" cy="320" rx="20" ry="38" transform="rotate(-45 784 320)" fill="#ffffff" ${THIN}/>
        <ellipse cx="888" cy="320" rx="20" ry="38" transform="rotate(45 888 320)" fill="#ffffff" ${THIN}/>
        <ellipse cx="784" cy="424" rx="20" ry="38" transform="rotate(45 784 424)" fill="#ffffff" ${THIN}/>
        <ellipse cx="888" cy="424" rx="20" ry="38" transform="rotate(-45 888 424)" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="372" r="48" fill="#ffffff" ${LINE}/>
        <circle cx="820" cy="364" r="7" fill="#2b2236"/>
        <circle cx="852" cy="364" r="7" fill="#2b2236"/>
        <path d="M 818 386 Q 836 404 854 386" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Garden Leafy Plants on Ground -->
      <path d="M 70 704 C 54 668 90 644 122 664 C 142 634 196 644 198 682 C 228 688 228 724 196 728 L 86 728 C 70 728 66 716 70 704 Z" fill="#ffffff" ${THIN}/>
      <path d="M 792 710 C 776 676 812 652 842 670 C 864 640 916 650 918 688 C 948 694 948 730 916 734 L 808 734 C 792 734 788 722 792 710 Z" fill="#ffffff" ${THIN}/>

      <!-- Mindy's Side Braids (behind shoulders) -->
      <path d="M 382 280 C 350 302 346 340 368 362 C 344 386 352 424 380 434 C 398 418 408 382 406 340 Z" fill="#ffffff" ${LINE}/>
      <circle cx="372" cy="434" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 618 280 C 650 302 654 340 632 362 C 656 386 648 424 620 434 C 602 418 592 382 594 340 Z" fill="#ffffff" ${LINE}/>
      <circle cx="628" cy="434" r="14" fill="#ffffff" ${THIN}/>

      <!-- Denim Overall Legs & Garden Boots -->
      <path d="M 418 564 L 404 680 L 474 680 L 494 590 L 506 590 L 526 680 L 596 680 L 582 564 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Garden Boots -->
      <path d="M 358 708 C 358 674 394 666 432 670 L 478 676 L 478 726 L 372 726 C 362 726 358 718 358 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 360 708 L 476 708 L 476 726 L 370 726 Z" fill="#ffffff" ${THIN}/>
      <path d="M 642 708 C 642 674 606 666 568 670 L 522 676 L 522 726 L 628 726 C 638 726 642 718 642 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 524 708 L 640 708 L 630 726 L 524 726 Z" fill="#ffffff" ${THIN}/>

      <!-- Shirt Torso & Sleeves -->
      <path d="M 420 364 L 352 396 L 376 448 L 428 428 Z" fill="#ffffff" ${LINE}/>
      <path d="M 580 364 L 648 396 L 624 448 L 572 428 Z" fill="#ffffff" ${LINE}/>
      <path d="M 418 364 Q 500 384 582 364 L 594 570 Q 500 590 406 570 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Denim Gardening Overalls (Bib, Straps & Buttons!) -->
      <path d="M 432 368 L 460 372 L 458 434 L 430 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 540 372 L 568 368 L 570 434 L 542 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 428 L 576 428 L 594 570 Q 500 590 406 570 Z" fill="#ffffff" ${LINE}/>
      <circle cx="444" cy="444" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="556" cy="444" r="11" fill="#ffffff" ${THIN}/>
      <rect x="466" y="454" width="68" height="44" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Arms Reaching Forward to Hold Harvest Basket -->
      <path d="M 372 438 L 348 504 L 398 526 L 418 462 Z" fill="#ffffff" ${LINE}/>
      <path d="M 628 438 L 652 504 L 602 526 L 582 462 Z" fill="#ffffff" ${LINE}/>

      <!-- Fresh Fruits & Veggies Overflowing from Harvest Basket! -->
      <!-- Leafy Greens -->
      <path d="M 418 498 C 394 460 426 434 452 462 C 470 434 510 442 504 476 Z" fill="#ffffff" ${THIN}/>
      <!-- Plump Tomato / Apple -->
      <circle cx="436" cy="500" r="30" fill="#ffffff" ${LINE}/>
      <!-- Fresh Mango -->
      <path d="M 504 456 C 534 458 548 494 532 522 L 478 522 C 466 494 478 456 504 456 Z" fill="#ffffff" ${LINE}/>
      <!-- Big Garden Carrot peeking right -->
      <path d="M 538 516 L 588 454 C 602 462 608 480 596 496 L 558 526 Z" fill="#ffffff" ${LINE}/>
      <path d="M 594 460 C 608 436 630 444 614 466 C 632 458 638 478 612 480 Z" fill="#ffffff" ${THIN}/>

      <!-- Wooden Woven Harvest Basket -->
      <path d="M 366 516 L 634 516 L 604 616 Q 500 634 396 616 Z" fill="#ffffff" ${LINE}/>
      <rect x="356" y="504" width="288" height="28" rx="12" fill="#ffffff" ${LINE}/>
      <!-- Basket Weave Lines -->
      <path d="M 380 568 L 620 568 M 446 532 L 454 622 M 500 532 L 500 624 M 554 532 L 546 622" fill="none" ${THIN}/>

      <!-- Mindy's Hands gripping Basket Rim -->
      <circle cx="386" cy="522" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="614" cy="522" r="24" fill="#ffffff" ${LINE}/>

      <!-- Neck & Ears -->
      <rect x="476" y="324" width="48" height="48" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="390" cy="252" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="610" cy="252" r="22" fill="#ffffff" ${LINE}/>

      <!-- Head -->
      <ellipse cx="500" cy="248" rx="110" ry="100" fill="#ffffff" ${LINE}/>

      <!-- Soft Framing Bangs under Sun Hat -->
      <path d="M 392 238 C 398 184 446 160 500 164 C 554 160 602 184 608 238 C 578 212 544 198 500 202 C 456 198 422 212 392 238 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Woven Straw Sun Hat with Ribbon & Daisy! -->
      <ellipse cx="500" cy="172" rx="188" ry="44" fill="#ffffff" ${LINE}/>
      <path d="M 394 168 C 398 86 446 64 500 64 C 554 64 602 86 606 168 Q 500 192 394 168 Z" fill="#ffffff" ${LINE}/>
      <!-- Hat Ribbon Band -->
      <path d="M 396 144 Q 500 168 604 144 L 606 168 Q 500 192 394 168 Z" fill="#ffffff" ${THIN}/>
      <!-- Little Hat Flower -->
      <circle cx="426" cy="144" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="408" cy="134" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="442" cy="134" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="426" cy="126" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="426" cy="142" r="9" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Sparkling Eyes & Warm Smile -->
      <ellipse cx="424" cy="284" rx="22" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="576" cy="284" rx="22" ry="13" fill="#ffffff" ${THIN}/>

      <ellipse cx="454" cy="252" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="448" cy="244" r="5" fill="#ffffff"/>
      <path d="M 436 238 L 424 230 M 446 232 L 438 222" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <ellipse cx="546" cy="252" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="540" cy="244" r="5" fill="#ffffff"/>
      <path d="M 564 238 L 576 230 M 554 232 L 562 222" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <path d="M 494 274 Q 500 284 506 274" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 458 298 Q 500 330 542 298" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-pap-pap',
    theme: 'danny-go',
    title: 'Scientist Pap Pap',
    emoji: '🧪',
    accent: '#d8e4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Lab Floor -->
      <path d="M -10 704 Q 500 668 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Glowing Lightbulb Idea floating upper-left! -->
      <g>
        <path d="M 152 178 C 122 162 114 114 146 92 C 176 72 220 90 226 126 C 232 152 214 170 202 184 L 200 208 L 154 208 Z" fill="#ffffff" ${LINE}/>
        <rect x="156" y="208" width="42" height="16" rx="6" fill="#ffffff" ${THIN}/>
        <rect x="162" y="224" width="30" height="14" rx="6" fill="#ffffff" ${THIN}/>
        <path d="M 177 52 L 177 68 M 96 126 L 112 126 M 242 126 L 258 126 M 114 74 L 126 86 M 240 74 L 228 86" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      </g>

      <!-- Floating Science Atom / Gear Accent bottom-left -->
      <g>
        <path d="M 148 498 L 168 498 L 172 518 L 190 524 L 204 512 L 218 526 L 206 540 L 212 558 L 232 562 L 232 582 L 212 586 L 206 604 L 218 618 L 204 632 L 190 620 L 172 626 L 168 646 L 148 646 L 144 626 L 126 620 L 112 632 L 98 618 L 110 604 L 104 586 L 84 582 L 84 562 L 104 558 L 110 540 L 98 526 L 112 512 L 126 524 L 144 518 Z" fill="#ffffff" ${THIN}/>
        <circle cx="158" cy="572" r="28" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Rising Potion Bubbles above Flask on Right -->
      <circle cx="806" cy="242" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="852" cy="186" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="776" cy="164" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="844" cy="296" r="16" fill="#ffffff" ${THIN}/>

      <!-- Lab Pants Legs & Chunky Shoes -->
      <path d="M 416 588 L 398 688 L 468 688 L 486 592 Z" fill="#ffffff" ${LINE}/>
      <path d="M 514 592 L 532 688 L 602 688 L 584 588 Z" fill="#ffffff" ${LINE}/>
      <path d="M 340 712 C 340 678 378 668 416 674 L 474 680 L 474 726 L 354 726 C 344 726 340 720 340 712 Z" fill="#ffffff" ${LINE}/>
      <path d="M 660 712 C 660 678 622 668 584 674 L 526 680 L 526 726 L 646 726 C 656 726 660 720 660 712 Z" fill="#ffffff" ${LINE}/>

      <!-- Lab Coat Arms (left hand raised in "Eureka!", right hand holding bubbling Erlenmeyer flask!) -->
      <path d="M 398 414 L 296 364 L 258 290 L 306 270 L 340 330 L 418 368 Z" fill="#ffffff" ${LINE}/>
      <circle cx="276" cy="268" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="248" cy="280" r="13" fill="#ffffff" ${THIN}/>

      <!-- Bubbling Conical Erlenmeyer Potion Flask held cleanly by the neck! -->
      <path d="M 602 414 L 692 430 L 762 384 L 784 426 L 702 480 L 588 460 Z" fill="#ffffff" ${LINE}/>

      <g>
        <path d="M 786 338 L 834 338 L 834 396 L 892 496 C 902 514 890 534 868 534 L 752 534 C 730 534 718 514 728 496 L 786 396 Z" fill="#ffffff" ${LINE}/>
        <rect x="774" y="324" width="72" height="22" rx="10" fill="#ffffff" ${LINE}/>
        <!-- Bubbling Liquid Level inside Flask -->
        <path d="M 756 448 Q 786 434 810 448 Q 834 462 864 448 L 892 496 C 902 514 890 534 868 534 L 752 534 C 730 534 718 514 728 496 Z" fill="#ffffff" ${THIN}/>
        <circle cx="786" cy="494" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="834" cy="486" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="812" cy="462" r="10" fill="#ffffff" ${THIN}/>
      </g>
      <!-- Right Hand cleanly gripping Flask Neck -->
      <circle cx="798" cy="390" r="28" fill="#ffffff" ${LINE}/>

      <!-- Buttoned Scientist Lab Coat Torso -->
      <path d="M 402 356 Q 500 378 598 356 L 634 612 L 508 612 L 500 584 L 492 612 L 366 612 Z" fill="#ffffff" ${LINE}/>
      <!-- Center Coat Split & Buttons -->
      <path d="M 500 376 L 500 584" fill="none" ${LINE}/>
      <circle cx="476" cy="446" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="476" cy="494" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="476" cy="542" r="12" fill="#ffffff" ${THIN}/>

      <!-- Lab Coat Lapel Collars -->
      <path d="M 426 358 L 498 416 L 434 446 L 406 392 Z" fill="#ffffff" ${THIN}/>
      <path d="M 574 358 L 502 416 L 566 446 L 594 392 Z" fill="#ffffff" ${THIN}/>

      <!-- Lab Coat Chest Pocket with Test Tube & Pen -->
      <rect x="536" y="454" width="16" height="44" rx="8" fill="#ffffff" ${THIN}/>
      <rect x="560" y="462" width="14" height="36" rx="6" fill="#ffffff" ${THIN}/>
      <path d="M 526 488 L 588 488 L 588 538 C 588 548 578 554 557 554 C 536 554 526 548 526 538 Z" fill="#ffffff" ${THIN}/>
      <!-- Left Hip Lab Coat Pocket -->
      <rect x="394" y="528" width="60" height="52" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Fun Scientist Bowtie -->
      <path d="M 442 340 L 492 362 L 442 392 C 430 374 430 356 442 340 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 340 L 508 362 L 558 392 C 570 374 570 356 558 340 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="366" r="18" fill="#ffffff" ${LINE}/>

      <!-- WILD Tufted Mad-Scientist Einstein Hair (huge & fun!) -->
      <path d="M 386 220 C 330 226 312 180 342 156 C 314 128 346 86 386 106 C 398 62 454 54 476 92 C 504 52 558 58 564 102 C 608 78 652 110 634 148 C 674 156 680 206 636 226 C 658 252 642 288 602 282 L 398 282 C 358 288 342 252 386 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Ears -->
      <circle cx="386" cy="242" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="614" cy="242" r="22" fill="#ffffff" ${LINE}/>

      <!-- Pap Pap's Friendly Head -->
      <ellipse cx="500" cy="238" rx="110" ry="104" fill="#ffffff" ${LINE}/>

      <!-- Wild Hair Bangs across Forehead -->
      <path d="M 392 198 C 414 156 460 144 494 166 C 514 138 564 142 586 174 C 602 162 612 184 608 202 C 574 176 534 172 500 176 C 464 172 424 178 392 198 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Round Scientist Glasses / Goggles -->
      <circle cx="448" cy="232" r="40" fill="#ffffff" ${LINE}/>
      <circle cx="552" cy="232" r="40" fill="#ffffff" ${LINE}/>
      <path d="M 488 230 Q 500 220 512 230 M 388 232 L 408 232 M 592 232 L 612 232" fill="none" ${LINE}/>

      <!-- Excited Goofy Scientist Eyes -->
      <circle cx="450" cy="232" r="14" fill="#2b2236"/>
      <circle cx="444" cy="226" r="5" fill="#ffffff"/>
      <circle cx="550" cy="232" r="14" fill="#2b2236"/>
      <circle cx="544" cy="226" r="5" fill="#ffffff"/>

      <!-- Goofy Round Nose & Big Excited Grin -->
      <ellipse cx="500" cy="264" rx="20" ry="15" fill="#ffffff" ${THIN}/>
      <path d="M 454 290 Q 500 304 546 290 C 540 330 460 330 454 290 Z" fill="#ffffff" ${THIN}/>
      <path d="M 476 314 Q 500 302 524 314" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dg-gerald',
    theme: 'danny-go',
    title: "Gerald's Drum Groove",
    emoji: '🥁',
    accent: '#d4d8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Music Stage Floor -->
      <path d="M -10 688 Q 500 650 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bouncing Music Notes & Beat Starbursts -->
      <path d="M 118 228 L 118 124 L 204 106 L 204 208 L 184 208 L 184 132 L 136 142 L 136 228 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="110" cy="234" rx="24" ry="18" transform="rotate(-18 110 234)" fill="#ffffff" ${THIN}/>
      <ellipse cx="176" cy="214" rx="24" ry="18" transform="rotate(-18 176 214)" fill="#ffffff" ${THIN}/>

      <path d="M 852 214 L 852 108 C 882 114 910 130 908 164 C 890 150 874 148 870 152 L 870 214 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="844" cy="220" rx="26" ry="19" transform="rotate(-18 844 220)" fill="#ffffff" ${THIN}/>

      <path d="M 284 102 L 296 134 L 330 138 L 304 160 L 312 192 L 284 174 L 256 192 L 264 160 L 238 138 L 272 134 Z" fill="#ffffff" ${THIN}/>
      <path d="M 732 104 L 744 136 L 778 140 L 752 162 L 760 194 L 732 176 L 704 194 L 712 162 L 686 140 L 720 136 Z" fill="#ffffff" ${THIN}/>

      <!-- Gerald's Torso & Hoodie behind the Drum Kit -->
      <path d="M 384 358 Q 500 384 616 358 L 634 516 L 366 516 Z" fill="#ffffff" ${LINE}/>
      <!-- Hoodie Collar & Drawstrings -->
      <path d="M 432 362 Q 500 404 568 362" fill="none" ${THIN}/>
      <path d="M 476 388 L 472 442 M 524 388 L 528 442" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Gerald's Rocking-Out Arms holding Drumsticks! -->
      <path d="M 392 386 L 288 432 L 260 382 L 306 356 L 326 388 L 398 358 Z" fill="#ffffff" ${LINE}/>
      <path d="M 608 386 L 712 432 L 740 382 L 694 356 L 674 388 L 602 358 Z" fill="#ffffff" ${LINE}/>

      <!-- Gerald's Head, Cool Cap & Studio Headphones! -->
      <rect x="474" y="316" width="52" height="48" rx="16" fill="#ffffff" ${LINE}/>
      <!-- Over-Ear Studio Headphones Band & Cushions -->
      <path d="M 378 242 C 370 116 426 84 500 84 C 574 84 630 116 622 242" fill="none" stroke="#2b2236" stroke-width="18" stroke-linecap="round"/>
      <rect x="358" y="210" width="38" height="72" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="604" y="210" width="38" height="72" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Gerald's Face -->
      <ellipse cx="500" cy="242" rx="108" ry="102" fill="#ffffff" ${LINE}/>

      <!-- Stylish Backward / Front-Tilted Cool Musician Cap -->
      <path d="M 396 200 C 398 124 446 98 500 98 C 554 98 602 124 604 200 Q 500 184 396 200 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Brim sweeping right -->
      <path d="M 394 196 Q 500 170 618 196 C 656 206 664 228 634 232 Q 528 214 394 210 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="100" r="10" fill="#ffffff" ${THIN}/>

      <!-- Big Friendly Eyes, Eyebrows & Huge Musical Grin! -->
      <path d="M 424 214 Q 452 200 478 214 M 522 214 Q 548 200 576 214" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="452" cy="244" rx="15" ry="18" fill="#2b2236"/>
      <circle cx="447" cy="238" r="5" fill="#ffffff"/>
      <ellipse cx="548" cy="244" rx="15" ry="18" fill="#2b2236"/>
      <circle cx="543" cy="238" r="5" fill="#ffffff"/>

      <path d="M 490 266 Q 500 278 510 266" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <!-- Big Joyful Grin -->
      <path d="M 446 286 Q 500 302 554 286 C 546 328 454 328 446 286 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 298 Q 500 306 536 298" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <!-- Cymbal Stands (Left Crash & Right Ride) -->
      <rect x="176" y="346" width="18" height="352" rx="6" fill="#ffffff" ${LINE}/>
      <path d="M 185 660 L 122 722 M 185 660 L 248 722" fill="none" ${LINE}/>
      <rect x="806" y="346" width="18" height="352" rx="6" fill="#ffffff" ${LINE}/>
      <path d="M 815 660 L 752 722 M 815 660 L 878 722" fill="none" ${LINE}/>

      <!-- Left & Right Shiny Crash Cymbals -->
      <g transform="rotate(-12 185 336)">
        <ellipse cx="185" cy="340" rx="108" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="185" cy="332" rx="36" ry="12" fill="#ffffff" ${THIN}/>
      </g>
      <g transform="rotate(12 815 336)">
        <ellipse cx="815" cy="340" rx="108" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="815" cy="332" rx="36" ry="12" fill="#ffffff" ${THIN}/>
      </g>
      <!-- Crash Action Sparks above Cymbals -->
      <path d="M 118 282 L 138 298 M 185 264 L 185 288 M 252 282 L 232 298" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 748 282 L 768 298 M 815 264 L 815 288 M 882 282 L 862 298" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Left Snare Drum & Right Floor Tom -->
      <g>
        <rect x="206" y="512" width="154" height="122" rx="14" fill="#ffffff" ${LINE}/>
        <ellipse cx="283" cy="512" rx="77" ry="22" fill="#ffffff" ${LINE}/>
        <path d="M 206 554 Q 283 576 360 554 M 206 594 Q 283 616 360 594" fill="none" ${THIN}/>
        <path d="M 234 634 L 220 712 M 332 634 L 346 712" fill="none" ${LINE}/>
      </g>
      <g>
        <rect x="640" y="512" width="154" height="122" rx="14" fill="#ffffff" ${LINE}/>
        <ellipse cx="717" cy="512" rx="77" ry="22" fill="#ffffff" ${LINE}/>
        <path d="M 640 554 Q 717 576 794 554 M 640 594 Q 717 616 794 594" fill="none" ${THIN}/>
        <path d="M 668 634 L 654 712 M 766 634 L 780 712" fill="none" ${LINE}/>
      </g>

      <!-- Twin Mounted Tom-Toms above Bass Drum -->
      <g>
        <path d="M 358 432 L 478 432 L 472 522 Q 418 536 364 522 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="418" cy="432" rx="60" ry="18" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 522 432 L 642 432 L 636 522 Q 582 536 528 522 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="582" cy="432" rx="60" ry="18" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Drumsticks in Gerald's Hands! -->
      <path d="M 284 374 L 408 424 L 400 438 L 276 388 Z" fill="#ffffff" ${THIN}/>
      <circle cx="408" cy="432" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="282" cy="382" r="28" fill="#ffffff" ${LINE}/>

      <path d="M 716 374 L 592 424 L 600 438 L 724 388 Z" fill="#ffffff" ${THIN}/>
      <circle cx="592" cy="432" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="718" cy="382" r="28" fill="#ffffff" ${LINE}/>

      <!-- GIANT Center Kick / Bass Drum with Star Emblem! -->
      <circle cx="500" cy="614" r="134" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="614" r="106" fill="#ffffff" ${LINE}/>
      <!-- Big Musical Star on Bass Drum Head -->
      <path d="M 500 538 L 520 584 L 570 590 L 532 624 L 544 674 L 500 648 L 456 674 L 468 624 L 430 590 L 480 584 Z" fill="#ffffff" ${LINE}/>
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

      <!-- LEFT SIDE: FIRE ADVENTURE (Glowing Sun + Roaring Layered Flame Wave!) -->
      <!-- Glowing Blazing Sun upper-left -->
      <circle cx="152" cy="144" r="64" fill="#ffffff" ${LINE}/>
      <polygon points="152,44 166,74 138,74" fill="#ffffff" ${THIN}/>
      <polygon points="152,244 166,214 138,214" fill="#ffffff" ${THIN}/>
      <polygon points="52,144 82,130 82,158" fill="#ffffff" ${THIN}/>
      <polygon points="252,144 222,130 222,158" fill="#ffffff" ${THIN}/>
      <polygon points="82,74 110,88 94,104" fill="#ffffff" ${THIN}/>
      <polygon points="222,74 206,104 190,88" fill="#ffffff" ${THIN}/>
      <polygon points="82,214 94,184 110,200" fill="#ffffff" ${THIN}/>
      <polygon points="222,214 190,200 206,184" fill="#ffffff" ${THIN}/>

      <!-- Floating Fire Sparks -->
      <path d="M 358 128 C 344 164 380 182 390 152 C 394 136 372 112 358 128 Z" fill="#ffffff" ${THIN}/>
      <path d="M 314 234 C 304 260 330 272 338 250 C 340 238 324 222 314 234 Z" fill="#ffffff" ${THIN}/>

      <!-- Fiery Lava Ground -->
      <path d="M -10 644 Q 130 598 260 634 Q 380 666 490 624 L 484 680 L 500 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Roaring Layered Cartoon Flame Wave surging right! -->
      <path d="M 38 644 C 24 510 88 370 198 308 C 176 364 194 402 228 408 C 218 334 268 258 344 228 C 322 292 342 342 384 358 C 430 412 444 520 402 642 Z" fill="#ffffff" ${LINE}/>
      <!-- Mid Flame Layer -->
      <path d="M 96 644 C 86 544 142 444 234 398 C 224 446 244 474 274 476 C 276 424 316 376 362 368 C 378 446 378 552 346 644 Z" fill="#ffffff" ${LINE}/>
      <!-- Inner Bright Flame Core -->
      <path d="M 160 644 C 154 574 196 508 258 486 C 276 530 306 568 294 644 Z" fill="#ffffff" ${THIN}/>

      <!-- Mini Bouncing Fire Flames -->
      <path d="M 86 588 C 114 622 126 668 106 704 C 92 726 56 726 44 704 C 26 672 46 622 86 588 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 594 C 424 626 436 668 416 704 C 402 726 368 726 356 704 C 338 672 358 626 398 594 Z" fill="#ffffff" ${LINE}/>

      <!-- RIGHT SIDE: ICE ADVENTURE (Crystal Ice Castle, Glacier Peaks & Intricate Snowflakes!) -->
      <!-- Jagged Glacier Peaks Behind Castle -->
      <polygon points="512,638 606,368 708,638" fill="#ffffff" ${LINE}/>
      <polygon points="814,638 914,352 1010,638" fill="#ffffff" ${LINE}/>

      <!-- Crystal Ice Castle in Center-Right! -->
      <g>
        <!-- Left & Right Ice Spires -->
        <polygon points="622,636 622,424 654,328 686,424 686,636" fill="#ffffff" ${LINE}/>
        <polygon points="816,636 816,424 848,328 880,424 880,636" fill="#ffffff" ${LINE}/>
        <!-- Main Tall Crystal Center Tower -->
        <polygon points="682,636 682,382 751,246 820,382 820,636" fill="#ffffff" ${LINE}/>
        <!-- Castle Battlements & Facet Lines -->
        <path d="M 622 424 L 686 424 M 816 424 L 880 424 M 682 382 L 820 382 M 751 246 L 751 382" fill="none" ${THIN}/>
        <!-- Ice Castle Arched Doorway -->
        <path d="M 716 636 L 716 534 C 716 492 786 492 786 534 L 786 636 Z" fill="#ffffff" ${LINE}/>
        <!-- Crystal Diamond Windows -->
        <polygon points="751,416 770,446 751,476 732,446" fill="#ffffff" ${THIN}/>
        <polygon points="654,462 668,486 654,510 640,486" fill="#ffffff" ${THIN}/>
        <polygon points="848,462 862,486 848,510 834,486" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Snowy Ice Drifts Ground -->
      <path d="M 490 624 Q 630 594 760 634 Q 885 668 1010 618 L 1010 810 L 500 810 L 484 680 Z" fill="#ffffff" ${LINE}/>

      <!-- Faceted Ice Crystals on Foreground -->
      <polygon points="564,742 548,654 584,600 620,654 604,742" fill="#ffffff" ${LINE}/>
      <path d="M 584 600 L 584 742" fill="none" ${THIN}/>
      <polygon points="866,746 850,664 886,612 922,664 906,746" fill="#ffffff" ${LINE}/>
      <path d="M 886 612 L 886 746" fill="none" ${THIN}/>

      <!-- Intricate Geometric 8-Point Snowflakes -->
      <path d="M 656 64 L 672 126 L 732 104 L 696 156 L 758 174 L 696 192 L 732 244 L 672 222 L 656 284 L 640 222 L 580 244 L 616 192 L 554 174 L 616 156 L 580 104 L 640 126 Z" fill="#ffffff" ${LINE}/>
      <circle cx="656" cy="174" r="24" fill="#ffffff" ${THIN}/>

      <path d="M 882 106 L 894 152 L 938 136 L 912 174 L 956 188 L 912 202 L 938 240 L 894 224 L 882 270 L 870 224 L 826 240 L 852 202 L 808 188 L 852 174 L 826 136 L 870 152 Z" fill="#ffffff" ${THIN}/>
      <circle cx="882" cy="188" r="18" fill="#ffffff" ${THIN}/>

      <!-- Center Energy Star bridging Fire & Ice -->
      <path d="M 500 334 L 520 386 L 574 392 L 532 428 L 544 482 L 500 452 L 456 482 L 468 428 L 426 392 L 480 386 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'dg-robot-dance',
    theme: 'danny-go',
    title: 'Robot Dance Party',
    emoji: '🤖',
    accent: '#e0ccff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Disco Light Beams radiating from Disco Ball -->
      <polygon points="418,108 20,16 20,148 412,146" fill="#ffffff" ${THIN}/>
      <polygon points="582,108 980,16 980,148 588,146" fill="#ffffff" ${THIN}/>

      <!-- Disco Dance Floor with Grid Tiles -->
      <path d="M -10 676 L 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M 220 676 L 130 810 M 400 676 L 360 810 M 600 676 L 640 810 M 780 676 L 870 810 M -10 742 L 1010 742" fill="none" ${THIN}/>

      <!-- Hanging Giant Sparkling Disco Ball (cleanly above robot!) -->
      <rect x="490" y="-10" width="20" height="46" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="116" r="82" fill="#ffffff" ${LINE}/>
      <path d="M 432 72 L 568 72 M 418 116 L 582 116 M 432 160 L 568 160" fill="none" ${THIN}/>
      <path d="M 500 34 L 500 198" fill="none" ${THIN}/>
      <path d="M 500 34 C 460 66 460 166 500 198" fill="none" ${THIN}/>
      <path d="M 500 34 C 540 66 540 166 500 198" fill="none" ${THIN}/>

      <!-- Lightning Bolts & Musical Notes -->
      <polygon points="154,230 112,318 150,318 124,398 206,298 166,298 196,230" fill="#ffffff" ${LINE}/>
      <polygon points="862,226 820,314 858,314 832,394 914,294 874,294 904,226" fill="#ffffff" ${LINE}/>

      <path d="M 250 326 L 250 236 L 322 220 L 322 310 L 304 310 L 304 244 L 268 252 L 268 326 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="242" cy="332" rx="22" ry="16" transform="rotate(-18 242 332)" fill="#ffffff" ${THIN}/>
      <ellipse cx="298" cy="316" rx="22" ry="16" transform="rotate(-18 298 316)" fill="#ffffff" ${THIN}/>

      <!-- Retro Boombox Speaker on Left Floor -->
      <g>
        <path d="M 102 544 L 102 508 C 102 496 114 490 128 490 L 244 490 C 258 490 270 496 270 508 L 270 544 L 248 544 L 248 512 L 124 512 L 124 544 Z" fill="#ffffff" ${LINE}/>
        <rect x="64" y="538" width="244" height="156" rx="22" fill="#ffffff" ${LINE}/>
        <circle cx="122" cy="624" r="42" fill="#ffffff" ${LINE}/>
        <circle cx="122" cy="624" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="250" cy="624" r="42" fill="#ffffff" ${LINE}/>
        <circle cx="250" cy="624" r="18" fill="#ffffff" ${THIN}/>
        <rect x="166" y="564" width="40" height="30" rx="6" fill="#ffffff" ${THIN}/>
        <rect x="164" y="608" width="44" height="58" rx="8" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Floating Star Right -->
      <path d="M 862 514 L 876 548 L 912 552 L 884 574 L 892 610 L 862 590 L 832 610 L 840 574 L 812 552 L 848 548 Z" fill="#ffffff" ${LINE}/>

      <!-- COOL FUNKY DANCING ROBOT DOING THE ROBOT DANCE! (Centered under Disco Ball!) -->
      <!-- Accordion Robot Legs -->
      <rect x="414" y="576" width="54" height="34" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="408" y="610" width="54" height="34" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 364 684 C 364 656 394 644 424 644 L 470 644 L 470 712 L 364 712 Z" fill="#ffffff" ${LINE}/>

      <rect x="530" y="572" width="54" height="34" rx="14" transform="rotate(-14 557 589)" fill="#ffffff" ${LINE}/>
      <rect x="548" y="604" width="54" height="34" rx="14" transform="rotate(-14 575 621)" fill="#ffffff" ${LINE}/>
      <path d="M 656 674 C 656 646 626 634 596 634 L 550 634 L 550 702 L 656 702 Z" fill="#ffffff" ${LINE}/>

      <!-- Classic 90-Degree "Robot Dance" Bent Arms! -->
      <rect x="336" y="458" width="76" height="40" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="336" cy="478" r="24" fill="#ffffff" ${LINE}/>
      <rect x="316" y="384" width="40" height="84" rx="16" fill="#ffffff" ${LINE}/>
      <path d="M 320 382 C 290 364 300 318 336 316 C 372 318 382 364 352 382 L 344 356 C 348 344 324 344 328 356 Z" fill="#ffffff" ${LINE}/>

      <rect x="590" y="458" width="76" height="40" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="666" cy="478" r="24" fill="#ffffff" ${LINE}/>
      <rect x="646" y="484" width="40" height="72" rx="16" fill="#ffffff" ${LINE}/>
      <path d="M 650 556 C 620 574 630 620 666 622 C 702 620 712 574 682 556 L 674 582 C 678 594 654 594 658 582 Z" fill="#ffffff" ${LINE}/>

      <!-- Retro-Futuristic Robot Torso -->
      <rect x="396" y="422" width="208" height="162" rx="30" fill="#ffffff" ${LINE}/>
      <rect x="428" y="446" width="144" height="72" rx="16" fill="#ffffff" ${THIN}/>
      <rect x="444" y="482" width="20" height="36" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="474" y="464" width="20" height="54" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="504" y="476" width="20" height="42" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="534" y="458" width="20" height="60" rx="4" fill="#ffffff" ${THIN}/>
      <circle cx="452" cy="548" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="548" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="548" cy="548" r="15" fill="#ffffff" ${THIN}/>

      <!-- Robot Neck -->
      <rect x="471" y="388" width="58" height="40" rx="12" fill="#ffffff" ${LINE}/>

      <!-- Robot Antenna & Side Ear Dials (cleanly separated from Disco Ball!) -->
      <path d="M 500 282 L 500 252" fill="none" ${LINE}/>
      <circle cx="500" cy="244" r="16" fill="#ffffff" ${LINE}/>
      <rect x="378" y="314" width="32" height="54" rx="12" fill="#ffffff" ${LINE}/>
      <rect x="590" y="314" width="32" height="54" rx="12" fill="#ffffff" ${LINE}/>

      <!-- Funky Retro Robot Head -->
      <rect x="405" y="274" width="190" height="126" rx="32" fill="#ffffff" ${LINE}/>
      <rect x="429" y="298" width="142" height="46" rx="20" fill="#ffffff" ${THIN}/>
      <circle cx="467" cy="321" r="14" fill="#2b2236"/>
      <circle cx="462" cy="316" r="4" fill="#ffffff"/>
      <circle cx="533" cy="321" r="14" fill="#2b2236"/>
      <circle cx="528" cy="316" r="4" fill="#ffffff"/>
      <rect x="449" y="356" width="102" height="26" rx="12" fill="#ffffff" ${THIN}/>
      <path d="M 475 356 L 475 382 M 500 356 L 500 382 M 525 356 L 525 382" fill="none" ${THIN}/>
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

      <!-- Hanging Jungle Vines cleanly framing Gorilla -->
      <path d="M 294 -10 C 276 74 316 144 286 228 L 308 236 C 340 146 300 74 318 -10 Z" fill="#ffffff" ${THIN}/>
      <path d="M 294 110 C 254 96 238 126 266 144 C 284 146 296 130 294 110 Z" fill="#ffffff" ${THIN}/>
      <path d="M 706 -10 C 724 74 684 144 714 228 L 692 236 C 660 146 700 74 682 -10 Z" fill="#ffffff" ${THIN}/>
      <path d="M 706 110 C 746 96 762 126 734 144 C 716 146 704 130 706 110 Z" fill="#ffffff" ${THIN}/>

      <!-- Jungle Floor Mound -->
      <path d="M -10 664 Q 250 622 500 652 Q 750 682 1010 638 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Jungle Leaves in Upper Corners -->
      <path d="M -10 92 C 86 70 184 96 238 164 C 166 162 88 172 -10 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 190 C 74 192 152 228 190 296 C 122 282 58 282 -10 304 Z" fill="#ffffff" ${LINE}/>
      <path d="M 1010 92 C 914 70 816 96 762 164 C 834 162 912 172 1010 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 1010 190 C 926 192 848 228 810 296 C 878 282 942 282 1010 304 Z" fill="#ffffff" ${LINE}/>

      <!-- Comic SMASH Starbursts around Drumming Arms -->
      <polygon points="244,296 274,330 318,314 294,354 328,386 280,382 266,428 244,386 198,394 224,356 194,320 240,332" fill="#ffffff" ${THIN}/>
      <polygon points="756,296 786,330 830,314 806,354 840,386 792,382 778,428 756,386 710,394 736,356 706,320 752,332" fill="#ffffff" ${THIN}/>

      <!-- Bunch of Big Cartoon Bananas Bottom-Left -->
      <g>
        <path d="M 118 574 C 94 632 112 692 172 718 C 200 730 218 708 196 690 C 160 660 148 620 154 582 Z" fill="#ffffff" ${LINE}/>
        <path d="M 144 562 C 132 624 160 682 222 702 C 250 710 264 686 240 670 C 202 644 182 606 180 568 Z" fill="#ffffff" ${LINE}/>
        <path d="M 172 558 C 172 614 208 662 264 672 C 292 676 300 650 276 638 C 238 618 214 588 204 556 Z" fill="#ffffff" ${LINE}/>
        <rect x="130" y="538" width="66" height="32" rx="12" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Jungle Bush Bottom-Right -->
      <path d="M 754 704 C 736 664 776 624 818 642 C 840 604 904 612 912 654 C 950 658 962 706 926 724 L 774 724 C 756 724 750 714 754 704 Z" fill="#ffffff" ${LINE}/>

      <!-- Gorilla Stomping Legs & Big Feet -->
      <path d="M 382 562 L 352 678 C 344 712 376 734 426 734 L 466 734 C 488 734 494 708 486 678 L 468 580 Z" fill="#ffffff" ${LINE}/>
      <path d="M 618 562 L 648 678 C 656 712 624 734 574 734 L 534 734 C 512 734 506 708 514 678 L 532 580 Z" fill="#ffffff" ${LINE}/>

      <!-- Gorilla Huge Muscular Torso -->
      <path d="M 330 390 C 312 484 334 584 404 618 C 464 646 536 646 596 618 C 666 584 688 484 670 390 C 654 316 586 286 500 286 C 414 286 346 316 330 390 Z" fill="#ffffff" ${LINE}/>

      <!-- Broad Chest & Belly Patch -->
      <ellipse cx="500" cy="488" rx="118" ry="110" fill="#ffffff" ${THIN}/>

      <!-- Muscular Bent Arms Pounding Chest! -->
      <path d="M 358 344 C 264 364 232 452 288 514 C 318 548 378 552 432 522 L 424 468 C 386 482 346 474 336 452 C 326 428 348 400 378 394 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 344 C 736 364 768 452 712 514 C 682 548 622 552 568 522 L 576 468 C 614 482 654 474 664 452 C 674 428 652 400 622 394 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Chunky Pounding Fists -->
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

      <!-- Wavy Rainbow Soundwaves sweeping across background -->
      <path d="M -10 396 Q 170 288 350 396 T 710 396 T 1010 360 L 1010 412 T 710 448 T 350 448 Q 170 340 -10 448 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 448 Q 170 340 350 448 T 710 448 T 1010 412 L 1010 464 T 710 500 T 350 500 Q 170 392 -10 500 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 500 Q 170 392 350 500 T 710 500 T 1010 464 L 1010 516 T 710 552 T 350 552 Q 170 444 -10 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Retro Boombox top-center! -->
      <g>
        <path d="M 386 156 L 386 106 C 386 92 400 84 418 84 L 582 84 C 600 84 614 92 614 106 L 614 156 L 586 156 L 586 112 L 414 112 L 414 156 Z" fill="#ffffff" ${LINE}/>
        <rect x="292" y="148" width="416" height="194" rx="26" fill="#ffffff" ${LINE}/>
        <rect x="332" y="130" width="32" height="18" rx="6" fill="#ffffff" ${THIN}/>
        <rect x="378" y="130" width="32" height="18" rx="6" fill="#ffffff" ${THIN}/>
        <rect x="590" y="130" width="32" height="18" rx="6" fill="#ffffff" ${THIN}/>
        <rect x="636" y="130" width="32" height="18" rx="6" fill="#ffffff" ${THIN}/>
        <!-- Left & Right Stereo Speakers -->
        <circle cx="378" cy="248" r="64" fill="#ffffff" ${LINE}/>
        <circle cx="378" cy="248" r="36" fill="#ffffff" ${THIN}/>
        <circle cx="378" cy="248" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="622" cy="248" r="64" fill="#ffffff" ${LINE}/>
        <circle cx="622" cy="248" r="36" fill="#ffffff" ${THIN}/>
        <circle cx="622" cy="248" r="14" fill="#ffffff" ${THIN}/>
        <!-- Cassette Deck & Equalizer -->
        <rect x="458" y="172" width="84" height="36" rx="8" fill="#ffffff" ${THIN}/>
        <path d="M 480 172 L 480 208 M 500 172 L 500 208 M 520 172 L 520 208" fill="none" ${THIN}/>
        <rect x="456" y="224" width="88" height="84" rx="12" fill="#ffffff" ${LINE}/>
        <circle cx="480" cy="266" r="13" fill="#ffffff" ${THIN}/>
        <circle cx="520" cy="266" r="13" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Big Smiling Disco Star top-left -->
      <path d="M 152 94 L 180 156 L 246 164 L 196 208 L 210 274 L 152 240 L 94 274 L 108 208 L 58 164 L 124 156 Z" fill="#ffffff" ${LINE}/>
      <circle cx="132" cy="186" r="9" fill="#2b2236"/>
      <circle cx="172" cy="186" r="9" fill="#2b2236"/>
      <path d="M 134 208 Q 152 226 170 208" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Big Chunky Musical Notes top-right -->
      <path d="M 762 276 L 762 132 L 892 108 L 892 252 L 862 252 L 862 146 L 792 160 L 792 276 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="750" cy="284" rx="36" ry="25" transform="rotate(-18 750 284)" fill="#ffffff" ${LINE}/>
      <ellipse cx="852" cy="260" rx="36" ry="25" transform="rotate(-18 852 260)" fill="#ffffff" ${LINE}/>

      <!-- Extra Floating Stars -->
      <path d="M 910 472 L 922 502 L 954 506 L 930 526 L 936 558 L 910 540 L 884 558 L 890 526 L 866 506 L 898 502 Z" fill="#ffffff" ${THIN}/>
      <path d="M 90 476 L 102 506 L 134 510 L 110 530 L 116 562 L 90 544 L 64 562 L 70 530 L 46 510 L 78 506 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT Bouncing High-Top Dance Sneakers Mid-Boogie! -->
      <g transform="rotate(-14 298 628)">
        <path d="M 176 520 L 296 520 L 320 584 L 418 606 C 452 618 456 668 424 688 L 166 688 C 150 688 148 666 154 646 Z" fill="#ffffff" ${LINE}/>
        <path d="M 154 654 L 444 654 C 446 676 436 692 418 692 L 168 692 C 154 692 150 676 154 654 Z" fill="#ffffff" ${LINE}/>
        <path d="M 382 598 L 418 606 C 442 614 448 638 444 654 L 372 654 C 370 628 374 608 382 598 Z" fill="#ffffff" ${THIN}/>
        <circle cx="232" cy="596" r="30" fill="#ffffff" ${THIN}/>
        <path d="M 294 552 L 324 544 M 306 576 L 336 568 M 320 598 L 352 592" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      </g>

      <g transform="rotate(14 704 628)">
        <path d="M 824 520 L 704 520 L 680 584 L 582 606 C 548 618 544 668 576 688 L 834 688 C 850 688 852 666 846 646 Z" fill="#ffffff" ${LINE}/>
        <path d="M 556 654 L 846 654 C 850 676 846 692 832 692 L 582 692 C 564 692 554 676 556 654 Z" fill="#ffffff" ${LINE}/>
        <path d="M 618 598 L 582 606 C 558 614 552 638 556 654 L 628 654 C 630 628 626 608 618 598 Z" fill="#ffffff" ${THIN}/>
        <circle cx="768" cy="596" r="30" fill="#ffffff" ${THIN}/>
        <path d="M 706 552 L 676 544 M 694 576 L 664 568 M 680 598 L 648 592" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      </g>

      <!-- Wiggle Motion Arcs under Shoes -->
      <path d="M 224 744 Q 308 772 392 734 M 608 734 Q 692 772 776 744" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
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
        <path d="M 756 266 L 832 102 L 848 110 L 772 274 Z" fill="#ffffff" ${THIN}/>
        <path d="M 904 266 L 828 102 L 812 110 L 888 274 Z" fill="#ffffff" ${THIN}/>
        <path d="M 838 112 Q 888 92 940 120 L 916 186 Q 866 160 816 180 Z" fill="#ffffff" ${LINE}/>
        <path d="M 876 108 L 854 174 M 908 112 L 886 178 M 828 146 Q 876 126 928 152" fill="none" ${THIN}/>
        <path d="M 822 112 Q 772 92 720 120 L 744 186 Q 794 160 844 180 Z" fill="#ffffff" ${LINE}/>
        <path d="M 784 108 L 806 174 M 752 112 L 774 178 M 832 146 Q 784 126 732 152" fill="none" ${THIN}/>
      </g>

      <!-- Bumpy Dirt Track Ground -->
      <path d="M -10 662 Q 200 626 420 656 Q 680 688 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Exhaust Smoke Puffs & Vertical Stacks -->
      <circle cx="386" cy="118" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="344" cy="100" r="24" fill="#ffffff" ${THIN}/>
      <path d="M 406 270 L 406 158 L 438 158 L 438 270 Z" fill="#ffffff" ${LINE}/>

      <!-- Mud Splash Clouds behind back tire -->
      <path d="M 76 654 C 50 646 42 608 70 596 C 60 560 98 534 128 554 C 148 518 200 530 204 570 L 216 654 Z" fill="#ffffff" ${LINE}/>
      <circle cx="88" cy="496" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="140" cy="468" r="14" fill="#ffffff" ${THIN}/>

      <!-- Lifted Suspension Frame & Tall Heavy Coil Shocks (clearly visible above tires!) -->
      <rect x="282" y="424" width="436" height="50" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="324" y="458" width="42" height="82" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 324 480 L 366 480 M 324 504 L 366 504 M 324 528 L 366 528" fill="none" ${THIN}/>
      <rect x="636" y="458" width="42" height="82" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 636 480 L 678 480 M 636 504 L 678 504 M 636 528 L 678 528" fill="none" ${THIN}/>

      <!-- Chunky Badass Pickup Monster Truck Cab (lifted high!) -->
      <path d="M 196 326 L 416 326 L 442 192 L 638 192 L 692 306 L 818 322 C 842 328 850 358 846 396 L 846 440 L 196 440 Z" fill="#ffffff" ${LINE}/>
      <!-- Cab Windows -->
      <path d="M 458 216 L 538 216 L 538 310 L 440 310 Z" fill="#ffffff" ${THIN}/>
      <path d="M 556 216 L 624 216 L 666 310 L 556 310 Z" fill="#ffffff" ${THIN}/>
      <!-- Front & Rear Bumpers + Headlight -->
      <rect x="818" y="394" width="54" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="808" y="336" width="36" height="36" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="170" y="394" width="46" height="44" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Bold Flame / Lightning Cab Stripe -->
      <path d="M 226 392 L 382 348 L 364 378 L 536 346 L 494 386 L 642 358 L 534 416 L 556 392 L 226 416 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT Deep-Tread Oversized Monster Tires (true chunky lugged outer tread!) -->
      <!-- Left Monster Tire -->
      <g>
        <path d="M 328 454 L 368 454 L 376 474 L 408 466 L 440 486 L 434 508 L 464 516 L 484 550 L 468 568 L 488 584 L 488 624 L 468 632 L 478 664 L 456 696 L 436 690 L 428 720 L 392 738 L 374 722 L 358 742 L 318 742 L 310 722 L 278 730 L 246 708 L 252 688 L 222 680 L 204 644 L 220 626 L 200 610 L 200 570 L 220 562 L 210 530 L 232 498 L 252 504 L 260 474 L 296 456 L 314 472 Z" fill="#ffffff" ${LINE}/>
        <circle cx="344" cy="598" r="102" fill="#ffffff" ${LINE}/>
        <circle cx="344" cy="598" r="60" fill="#ffffff" ${LINE}/>
        <circle cx="344" cy="598" r="24" fill="#ffffff" ${THIN}/>
        <path d="M 344 538 L 344 574 M 344 622 L 344 658 M 284 598 L 320 598 M 368 598 L 404 598" fill="none" ${THIN}/>
      </g>

      <!-- Right Monster Tire -->
      <g>
        <path d="M 640 454 L 680 454 L 688 474 L 720 466 L 752 486 L 746 508 L 776 516 L 796 550 L 780 568 L 800 584 L 800 624 L 780 632 L 790 664 L 768 696 L 748 690 L 740 720 L 704 738 L 686 722 L 670 742 L 630 742 L 622 722 L 590 730 L 558 708 L 564 688 L 534 680 L 516 644 L 532 626 L 512 610 L 512 570 L 532 562 L 522 530 L 544 498 L 564 504 L 572 474 L 608 456 L 626 472 Z" fill="#ffffff" ${LINE}/>
        <circle cx="656" cy="598" r="102" fill="#ffffff" ${LINE}/>
        <circle cx="656" cy="598" r="60" fill="#ffffff" ${LINE}/>
        <circle cx="656" cy="598" r="24" fill="#ffffff" ${THIN}/>
        <path d="M 656 538 L 656 574 M 656 622 L 656 658 M 596 598 L 632 598 M 680 598 L 716 598" fill="none" ${THIN}/>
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

      <!-- Jagged Icebergs in Background -->
      <polygon points="-10,676 114,412 248,676" fill="#ffffff" ${LINE}/>
      <polygon points="752,676 888,396 1010,676" fill="#ffffff" ${LINE}/>

      <!-- Snowy Ice Ground -->
      <path d="M -10 668 Q 220 618 500 662 Q 760 704 1010 634 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Faceted Crystal Snowflakes Left & Right (cleanly spaced from staff & frost burst!) -->
      <path d="M 122 86 L 135 134 L 182 116 L 154 158 L 202 174 L 154 190 L 182 232 L 135 214 L 122 262 L 109 214 L 62 232 L 90 190 L 42 174 L 90 158 L 62 116 L 109 134 Z" fill="#ffffff" ${LINE}/>
      <circle cx="122" cy="174" r="18" fill="#ffffff" ${THIN}/>

      <path d="M 896 76 L 908 118 L 948 102 L 924 140 L 966 154 L 924 168 L 948 206 L 908 190 L 896 232 L 884 190 L 844 206 L 868 168 L 826 154 L 868 140 L 844 102 L 884 118 Z" fill="#ffffff" ${LINE}/>
      <circle cx="896" cy="154" r="16" fill="#ffffff" ${THIN}/>

      <!-- Sweeping Frosty Royal Cape (behind Ice King!) -->
      <path d="M 384 374 C 288 424 234 548 222 688 Q 360 718 500 698 Q 640 718 778 688 C 766 548 712 424 616 374 Z" fill="#ffffff" ${LINE}/>

      <!-- Ice King Boots peeking under Robe -->
      <path d="M 378 676 L 464 676 L 464 726 L 352 726 C 344 704 356 676 378 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 622 676 L 536 676 L 536 726 L 648 726 C 656 704 644 676 622 676 Z" fill="#ffffff" ${LINE}/>

      <!-- Mighty Friendly Ice King Royal Tunic / Robe -->
      <path d="M 392 374 Q 500 404 608 374 L 646 686 Q 500 712 354 686 Z" fill="#ffffff" ${LINE}/>
      <!-- Fluffy Frosty Cape Fur Trim Collar & Robe Hem -->
      <path d="M 352 652 Q 500 676 648 652 L 652 690 Q 500 716 348 690 Z" fill="#ffffff" ${THIN}/>
      <!-- Royal Belt with Faceted Ice Buckle -->
      <path d="M 378 516 Q 500 538 622 516 L 626 554 Q 500 576 374 554 Z" fill="#ffffff" ${LINE}/>
      <polygon points="500,506 534,536 500,566 466,536" fill="#ffffff" ${LINE}/>

      <!-- Ice King Arms (left raised casting freeze wave, right holding glowing Icicle Staff!) -->
      <path d="M 392 412 L 296 364 L 266 296 L 314 278 L 342 336 L 414 374 Z" fill="#ffffff" ${LINE}/>
      <circle cx="282" cy="276" r="32" fill="#ffffff" ${LINE}/>
      <!-- Freeze Frost Burst from Left Hand -->
      <polygon points="222,208 242,232 212,248 242,262 224,286 254,264 268,288 262,256" fill="#ffffff" ${THIN}/>

      <path d="M 608 412 L 702 448 L 758 416 L 780 462 L 704 504 L 594 460 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Glowing Crystal ICICLE STAFF in Right Hand! -->
      <g>
        <rect x="758" y="346" width="28" height="366" rx="12" fill="#ffffff" ${LINE}/>
        <!-- Giant Faceted Ice Crystal Head on Staff -->
        <polygon points="772,174 824,262 794,354 750,354 720,262" fill="#ffffff" ${LINE}/>
        <polygon points="772,216 798,266 772,324 746,266" fill="#ffffff" ${THIN}/>
        <polygon points="720,262 688,236 732,296" fill="#ffffff" ${THIN}/>
        <polygon points="824,262 856,236 812,296" fill="#ffffff" ${THIN}/>
      </g>
      <!-- Right Hand gripping Staff -->
      <circle cx="772" cy="434" r="32" fill="#ffffff" ${LINE}/>

      <!-- Fluffy White Fur Shoulder Collar -->
      <path d="M 366 376 C 362 346 402 338 428 358 C 452 340 486 346 500 364 C 514 346 548 340 572 358 C 598 338 638 346 634 376 C 636 410 584 426 500 426 C 416 426 364 410 366 376 Z" fill="#ffffff" ${LINE}/>

      <!-- Ice King Head -->
      <ellipse cx="500" cy="244" rx="108" ry="104" fill="#ffffff" ${LINE}/>

      <!-- Jagged Crystal Ice Crown! -->
      <path d="M 390 190 L 366 88 L 438 142 L 500 54 L 562 142 L 634 88 L 610 190 Q 500 214 390 190 Z" fill="#ffffff" ${LINE}/>
      <polygon points="500,114 518,148 500,178 482,148" fill="#ffffff" ${THIN}/>
      <circle cx="428" cy="162" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="572" cy="162" r="14" fill="#ffffff" ${THIN}/>

      <!-- Mighty Friendly Frosty Beard! -->
      <path d="M 396 274 C 392 344 436 392 500 420 C 564 392 608 344 604 274 C 578 298 544 304 500 304 C 456 304 422 298 396 274 Z" fill="#ffffff" ${LINE}/>

      <!-- Friendly Frosty Eyes, Bushy Eyebrows & Big Royal Smile -->
      <path d="M 416 218 Q 448 202 478 218 M 522 218 Q 552 202 584 218" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="450" cy="246" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="445" cy="240" r="5" fill="#ffffff"/>
      <ellipse cx="550" cy="246" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="545" cy="240" r="5" fill="#ffffff"/>

      <ellipse cx="500" cy="272" rx="18" ry="14" fill="#ffffff" ${THIN}/>
      <path d="M 454 304 Q 500 318 546 304 C 540 340 460 340 454 304 Z" fill="#ffffff" ${THIN}/>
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

      <!-- Cute Tiny Friendly Bat top-right (cleanly spaced from skeleton jazz hand!) -->
      <g>
        <path d="M 824 144 C 798 102 742 100 718 138 C 742 144 760 156 768 174 C 784 162 802 162 814 170 Z" fill="#ffffff" ${THIN}/>
        <path d="M 868 144 C 894 102 950 100 974 138 C 950 144 932 156 924 174 C 908 162 890 162 878 170 Z" fill="#ffffff" ${THIN}/>
        <path d="M 818 126 L 810 98 L 834 118 L 858 118 L 882 98 L 874 126 C 888 146 878 180 846 182 C 814 180 804 146 818 126 Z" fill="#ffffff" ${LINE}/>
        <circle cx="834" cy="144" r="6" fill="#2b2236"/>
        <circle cx="858" cy="144" r="6" fill="#2b2236"/>
        <path d="M 838 160 Q 846 170 854 160" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Floating Music Notes & Stars -->
      <path d="M 118 468 L 118 372 L 194 356 L 194 452 L 176 452 L 176 380 L 136 390 L 136 468 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="110" cy="474" rx="22" ry="16" transform="rotate(-18 110 474)" fill="#ffffff" ${THIN}/>
      <ellipse cx="170" cy="458" rx="22" ry="16" transform="rotate(-18 170 458)" fill="#ffffff" ${THIN}/>

      <path d="M 862 396 L 876 430 L 912 434 L 884 456 L 892 492 L 862 472 L 832 492 L 840 456 L 812 434 L 848 430 Z" fill="#ffffff" ${THIN}/>

      <!-- Cheerful Grinning Jack-O'-Lantern Pumpkin Bottom-Right! -->
      <g>
        <path d="M 814 548 C 818 518 844 508 852 522 C 846 532 842 542 842 552 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="776" cy="634" rx="54" ry="80" fill="#ffffff" ${LINE}/>
        <ellipse cx="878" cy="634" rx="54" ry="80" fill="#ffffff" ${LINE}/>
        <ellipse cx="827" cy="634" rx="58" ry="84" fill="#ffffff" ${LINE}/>
        <!-- Jack-o'-lantern Triangle Eyes, Nose & Happy Grin -->
        <polygon points="790,618 806,590 820,618" fill="#ffffff" ${THIN}/>
        <polygon points="834,618 850,590 864,618" fill="#ffffff" ${THIN}/>
        <polygon points="818,644 827,628 836,644" fill="#ffffff" ${THIN}/>
        <path d="M 784 656 Q 827 678 870 656 C 862 694 792 694 784 656 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Cute Little Jack-o'-Lantern / Candy Bucket Bottom-Left -->
      <g>
        <path d="M 156 592 C 160 568 182 560 188 572 C 184 580 180 588 180 596 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="136" cy="656" rx="40" ry="58" fill="#ffffff" ${LINE}/>
        <ellipse cx="204" cy="656" rx="40" ry="58" fill="#ffffff" ${LINE}/>
        <ellipse cx="170" cy="656" rx="44" ry="62" fill="#ffffff" ${LINE}/>
        <circle cx="152" cy="642" r="8" fill="#2b2236"/>
        <circle cx="188" cy="642" r="8" fill="#2b2236"/>
        <path d="M 148 668 Q 170 690 192 668" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      </g>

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

      <!-- Chunky Ribcage Bones -->
      <rect x="404" y="324" width="192" height="32" rx="16" fill="#ffffff" ${LINE}/>
      <rect x="414" y="366" width="172" height="32" rx="16" fill="#ffffff" ${LINE}/>
      <rect x="428" y="408" width="144" height="32" rx="16" fill="#ffffff" ${LINE}/>
      <rect x="482" y="322" width="36" height="122" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Silly Jazz-Hands Dancing Arms -->
      <circle cx="394" cy="340" r="22" fill="#ffffff" ${LINE}/>
      <rect x="302" y="324" width="96" height="34" rx="17" transform="rotate(18 350 341)" fill="#ffffff" ${LINE}/>
      <circle cx="296" cy="324" r="20" fill="#ffffff" ${LINE}/>
      <rect x="256" y="232" width="34" height="96" rx="17" transform="rotate(-16 273 280)" fill="#ffffff" ${LINE}/>
      <path d="M 242 232 C 218 208 232 178 256 196 C 260 172 288 176 284 202 C 304 188 320 214 294 234 C 280 250 256 248 242 232 Z" fill="#ffffff" ${LINE}/>

      <circle cx="606" cy="340" r="22" fill="#ffffff" ${LINE}/>
      <rect x="602" y="324" width="96" height="34" rx="17" transform="rotate(-18 650 341)" fill="#ffffff" ${LINE}/>
      <circle cx="704" cy="324" r="20" fill="#ffffff" ${LINE}/>
      <rect x="710" y="232" width="34" height="96" rx="17" transform="rotate(16 727 280)" fill="#ffffff" ${LINE}/>
      <path d="M 758 232 C 782 208 768 178 744 196 C 740 172 712 176 716 202 C 696 188 680 214 706 234 C 720 250 744 248 758 232 Z" fill="#ffffff" ${LINE}/>

      <!-- Adorable Grinning Cartoon Skull -->
      <path d="M 384 204 C 384 126 436 92 500 92 C 564 92 616 126 616 204 C 616 248 594 272 570 282 L 566 314 C 546 330 454 330 434 314 L 430 282 C 406 272 384 248 384 204 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Friendly Eye Sockets -->
      <circle cx="450" cy="206" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="454" cy="206" r="14" fill="#2b2236"/>
      <circle cx="449" cy="200" r="5" fill="#ffffff"/>

      <circle cx="550" cy="206" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="546" cy="206" r="14" fill="#2b2236"/>
      <circle cx="541" cy="200" r="5" fill="#ffffff"/>

      <!-- Cute Heart-Shaped Nose Hole -->
      <path d="M 484 248 C 484 236 498 234 500 244 C 502 234 516 236 516 248 C 516 260 500 272 500 272 C 500 272 484 260 484 248 Z" fill="#ffffff" ${THIN}/>

      <!-- Happy Toothy Skeleton Grin -->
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

      <!-- Backyard Grass Ground -->
      <path d="M -10 670 Q 250 634 500 662 Q 750 690 1010 648 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 88 164 C 64 164 56 130 82 118 C 82 86 124 72 152 94 C 176 70 226 82 230 116 C 258 122 264 156 236 164 Z" fill="#ffffff" ${LINE}/>
      <path d="M 754 158 C 730 158 722 124 748 112 C 748 80 790 66 818 88 C 842 64 892 76 896 110 C 924 116 930 150 902 158 Z" fill="#ffffff" ${LINE}/>

      <!-- Swooshing Bounce Arcs & Stars -->
      <path d="M 272 528 Q 212 396 278 286" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 18"/>
      <path d="M 728 528 Q 788 396 722 286" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 18"/>

      <path d="M 358 106 L 370 138 L 404 142 L 378 164 L 386 196 L 358 178 L 330 196 L 338 164 L 312 142 L 346 138 Z" fill="#ffffff" ${THIN}/>
      <path d="M 642 106 L 654 138 L 688 142 L 662 164 L 670 196 L 642 178 L 614 196 L 622 164 L 596 142 L 630 138 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Backyard Spring Trampoline -->
      <path d="M 244 612 L 244 714 C 244 734 268 742 308 742 L 354 742 L 354 712 L 278 712 L 278 612 Z" fill="#ffffff" ${LINE}/>
      <path d="M 756 612 L 756 714 C 756 734 732 742 692 742 L 646 742 L 646 712 L 722 712 L 722 612 Z" fill="#ffffff" ${LINE}/>
      <rect x="480" y="646" width="40" height="86" rx="10" fill="#ffffff" ${LINE}/>

      <ellipse cx="500" cy="594" rx="340" ry="86" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="588" rx="258" ry="56" fill="#ffffff" ${LINE}/>
      <path d="M 242 588 L 160 594 M 758 588 L 840 594 M 500 644 L 500 680 M 346 632 L 316 664 M 654 632 L 684 664 M 346 544 L 316 520 M 654 544 L 684 520" fill="none" ${THIN}/>

      <!-- Bouncing Striped Beach Ball (Left) -->
      <g>
        <circle cx="216" cy="364" r="78" fill="#ffffff" ${LINE}/>
        <path d="M 216 286 C 176 318 176 410 216 442" fill="none" ${THIN}/>
        <path d="M 216 286 C 256 318 256 410 216 442" fill="none" ${THIN}/>
        <path d="M 138 364 Q 216 338 294 364" fill="none" ${THIN}/>
        <circle cx="216" cy="364" r="20" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Bouncing Classic Basketball with Real Seams (Right)! -->
      <g>
        <circle cx="786" cy="366" r="74" fill="#ffffff" ${LINE}/>
        <path d="M 712 366 L 860 366 M 786 292 L 786 440" fill="none" ${THIN}/>
        <path d="M 744 304 C 766 336 766 396 744 428" fill="none" ${THIN}/>
        <path d="M 828 304 C 806 336 806 396 828 428" fill="none" ${THIN}/>
      </g>

      <!-- Happy Springy Cartoon Frog Mid-Bounce! -->
      <path d="M 434 398 L 364 460 L 408 504 L 382 528 L 434 516 L 444 472 L 464 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 566 398 L 636 460 L 592 504 L 618 528 L 566 516 L 556 472 L 536 434 Z" fill="#ffffff" ${LINE}/>

      <path d="M 426 326 L 348 274 C 330 264 344 236 368 248 L 444 294 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 326 L 652 274 C 670 264 656 236 632 248 L 556 294 Z" fill="#ffffff" ${LINE}/>

      <ellipse cx="500" cy="364" rx="96" ry="84" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="378" rx="64" ry="54" fill="#ffffff" ${THIN}/>

      <ellipse cx="500" cy="272" rx="108" ry="74" fill="#ffffff" ${LINE}/>
      <circle cx="444" cy="204" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="444" cy="204" r="16" fill="#2b2236"/>
      <circle cx="438" cy="197" r="6" fill="#ffffff"/>

      <circle cx="556" cy="204" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="556" cy="204" r="16" fill="#2b2236"/>
      <circle cx="550" cy="197" r="6" fill="#ffffff"/>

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

      <!-- Construction Hard Hat resting on Dirt Mound -->
      <path d="M 776 502 C 776 446 824 416 868 416 C 912 416 958 446 958 502 Z" fill="#ffffff" ${LINE}/>
      <rect x="756" y="496" width="222" height="24" rx="12" fill="#ffffff" ${LINE}/>
      <path d="M 848 416 L 848 496 M 888 416 L 888 496" fill="none" ${THIN}/>

      <!-- Buried Sparkling Treasure Gems peeking out of Dirt! -->
      <polygon points="736,596 764,564 812,564 840,596 788,650" fill="#ffffff" ${LINE}/>
      <path d="M 736 596 L 840 596 M 764 564 L 788 596 L 812 564" fill="none" ${THIN}/>

      <polygon points="866,642 888,616 926,616 948,642 907,686" fill="#ffffff" ${LINE}/>
      <path d="M 866 642 L 948 642" fill="none" ${THIN}/>

      <polygon points="644,698 676,668 708,698 676,738" fill="#ffffff" ${LINE}/>
      <!-- Sparkle stars near gems -->
      <path d="M 702 544 L 708 560 L 724 566 L 708 572 L 702 588 L 696 572 L 680 566 L 696 560 Z" fill="#ffffff" ${THIN}/>

      <!-- Articulated Excavator Boom & Dipper Arm -->
      <path d="M 412 442 L 548 228 C 564 206 594 204 612 222 L 732 346 L 692 384 L 584 278 L 468 474 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 342 L 542 296 L 558 318 L 488 364 Z" fill="#ffffff" ${THIN}/>
      <circle cx="584" cy="248" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="712" cy="364" r="22" fill="#ffffff" ${LINE}/>

      <!-- Big Curved Toothed Digging Bucket scooping dirt clods -->
      <path d="M 718 358 L 782 426 C 806 456 792 508 752 522 L 656 544 L 680 484 L 644 484 L 668 446 L 638 434 L 684 402 Z" fill="#ffffff" ${LINE}/>
      <circle cx="624" cy="542" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="592" cy="572" r="10" fill="#ffffff" ${THIN}/>

      <!-- Exhaust Pipe & Flashing Beacon on Cab Roof -->
      <rect x="194" y="294" width="28" height="82" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 304 282 C 304 252 350 252 350 282 Z" fill="#ffffff" ${LINE}/>

      <!-- Detailed Chunky Cartoon Excavator Cab -->
      <path d="M 152 372 L 246 372 L 270 280 L 424 280 L 460 398 L 460 544 L 152 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 288 304 L 404 304 L 434 398 L 274 398 Z" fill="#ffffff" ${THIN}/>
      <rect x="152" y="454" width="308" height="44" fill="#ffffff" ${THIN}/>
      <path d="M 218 454 L 194 498 M 286 454 L 262 498 M 354 454 L 330 498 M 422 454 L 398 498" fill="none" ${THIN}/>

      <!-- Rolling Caterpillar Tracks -->
      <rect x="128" y="544" width="376" height="134" rx="67" fill="#ffffff" ${LINE}/>
      <rect x="164" y="576" width="304" height="70" rx="35" fill="#ffffff" ${LINE}/>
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
      <circle cx="126" cy="120" r="50" fill="#ffffff" ${LINE}/>
      <path d="M 126 46 L 126 58 M 126 182 L 126 194 M 52 120 L 64 120 M 188 120 L 200 120 M 74 68 L 84 78 M 168 162 L 178 172 M 178 68 L 168 78 M 84 162 L 74 172" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Fluffy Cloud -->
      <path d="M 656 140 C 632 140 624 108 650 96 C 650 66 690 52 716 74 C 740 52 788 64 792 96 C 818 102 824 134 796 140 Z" fill="#ffffff" ${LINE}/>

      <!-- Treasure Palm Island on Right -->
      <path d="M 852 572 C 838 498 852 426 894 374 L 924 388 C 890 434 880 500 894 572 Z" fill="#ffffff" ${LINE}/>
      <path d="M 848 520 L 888 518 M 850 472 L 892 474 M 866 426 L 906 436" fill="none" ${THIN}/>
      <path d="M 906 382 C 858 344 806 350 778 386 C 818 378 860 382 902 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 906 382 C 884 328 842 308 804 322 C 842 336 874 354 902 386 Z" fill="#ffffff" ${LINE}/>
      <path d="M 906 382 C 934 334 976 326 998 352 C 968 358 938 370 912 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 906 382 C 950 368 986 392 990 430 C 962 412 934 400 908 394 Z" fill="#ffffff" ${LINE}/>
      <circle cx="894" cy="398" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="918" cy="402" r="14" fill="#ffffff" ${THIN}/>
      <!-- Sandy Treasure Island Mound -->
      <path d="M 744 634 C 762 554 854 528 1010 542 L 1010 666 L 736 666 Z" fill="#ffffff" ${LINE}/>
      <!-- Little Treasure Chest on the Island! -->
      <g>
        <path d="M 792 544 C 792 518 824 510 854 510 C 884 510 914 518 914 544 Z" fill="#ffffff" ${LINE}/>
        <rect x="792" y="544" width="122" height="54" rx="8" fill="#ffffff" ${LINE}/>
        <rect x="842" y="534" width="22" height="28" rx="6" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Back Ocean Wave -->
      <path d="M -10 598 Q 110 546 230 598 T 470 598 T 710 598 T 1010 588 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Pirate Ship Tall Masts & Bowsprit -->
      <rect x="444" y="90" width="28" height="402" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="278" y="178" width="24" height="314" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 214 484 L 78 408 L 90 386 L 234 464 Z" fill="#ffffff" ${LINE}/>

      <!-- Crow's Nest -->
      <path d="M 416 164 L 500 164 L 490 212 L 426 212 Z" fill="#ffffff" ${LINE}/>

      <!-- Pirate Flag with Happy Cute Skull! -->
      <path d="M 472 96 Q 544 76 616 108 L 588 140 L 616 174 Q 544 150 472 172 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Friendly Skull Emblem on Flag -->
      <circle cx="536" cy="130" r="20" fill="#ffffff" ${THIN}/>
      <rect x="524" y="144" width="24" height="12" rx="4" fill="#ffffff" ${THIN}/>
      <circle cx="529" cy="128" r="4" fill="#2b2236"/>
      <circle cx="543" cy="128" r="4" fill="#2b2236"/>

      <!-- Billowing Striped Sails -->
      <path d="M 358 226 Q 458 208 572 226 C 606 298 604 376 566 444 Q 458 424 350 444 C 382 376 386 298 358 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 374 298 Q 478 282 592 298 M 372 372 Q 476 356 588 372" fill="none" ${THIN}/>

      <path d="M 206 252 Q 288 238 364 252 C 388 310 384 372 358 426 Q 282 412 200 426 C 226 372 228 310 206 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 218 312 Q 296 300 376 312 M 214 372 Q 294 360 372 372" fill="none" ${THIN}/>

      <!-- Pirate Galleon Curved Wooden Hull -->
      <path d="M 164 472 L 584 472 L 604 422 L 732 422 L 690 644 L 222 644 C 184 594 166 534 164 472 Z" fill="#ffffff" ${LINE}/>
      <path d="M 172 518 L 716 518" fill="none" ${THIN}/>
      <!-- 3 Round Portholes -->
      <circle cx="310" cy="574" r="30" fill="#ffffff" ${LINE}/>
      <circle cx="436" cy="574" r="30" fill="#ffffff" ${LINE}/>
      <circle cx="562" cy="574" r="30" fill="#ffffff" ${LINE}/>

      <!-- Chunky Hanging Ship Anchor on Front Bow! -->
      <g>
        <path d="M 186 488 L 186 544" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
        <circle cx="186" cy="552" r="14" fill="#ffffff" ${THIN}/>
        <rect x="156" y="572" width="60" height="16" rx="8" fill="#ffffff" ${THIN}/>
        <path d="M 178 564 L 194 564 L 194 632 C 212 630 226 616 232 598 L 246 604 C 236 634 214 652 186 652 C 158 652 136 634 126 604 L 140 598 C 146 616 160 630 178 632 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Big Curled Foreground Ocean Waves -->
      <path d="M -10 646 C 70 578 180 578 250 646 C 324 578 436 578 510 646 C 584 578 696 578 770 646 C 844 584 940 584 1010 636 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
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

      <!-- Smoking Prehistoric Volcano in Back-Right -->
      <path d="M 738 224 C 714 224 706 194 730 182 C 730 154 768 140 794 160 C 818 140 862 152 866 184 C 892 190 894 222 868 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 678 584 L 774 280 L 864 280 L 964 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 774 280 Q 819 302 864 280 L 880 332 C 860 350 844 332 832 360 C 818 392 798 376 788 342 C 778 324 768 342 756 332 Z" fill="#ffffff" ${THIN}/>

      <!-- Prehistoric Rolling Ground -->
      <path d="M -10 598 Q 250 554 500 584 Q 750 614 1010 568 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Leafy Prehistoric Ferns Left -->
      <path d="M 76 646 C 34 562 42 464 114 402 C 134 484 128 576 106 646 Z" fill="#ffffff" ${LINE}/>
      <path d="M 102 646 C 98 552 138 476 218 450 C 204 524 176 594 134 646 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant 3-Toed Dinosaur Footprints on Ground -->
      <g>
        <ellipse cx="164" cy="726" rx="44" ry="26" fill="#ffffff" ${THIN}/>
        <circle cx="122" cy="692" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="164" cy="680" r="15" fill="#ffffff" ${THIN}/>
        <circle cx="206" cy="692" r="14" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="838" cy="718" rx="44" ry="26" fill="#ffffff" ${THIN}/>
        <circle cx="796" cy="684" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="838" cy="672" r="15" fill="#ffffff" ${THIN}/>
        <circle cx="880" cy="684" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- GIANT Ground-Shake STOMP Starbursts under Stomping Foot! -->
      <polygon points="346,646 392,664 438,636 414,686 456,718 398,718 380,762 346,724 304,760 296,716 244,714 282,684 256,642 308,664" fill="#ffffff" ${LINE}/>

      <!-- Back Ridge Spines along T-Rex Back & Tail -->
      <polygon points="440,296 476,256 492,310" fill="#ffffff" ${THIN}/>
      <polygon points="496,326 544,296 548,354" fill="#ffffff" ${THIN}/>
      <polygon points="554,370 608,352 598,410" fill="#ffffff" ${THIN}/>
      <polygon points="604,424 656,416 638,468" fill="#ffffff" ${THIN}/>
      <polygon points="658,476 704,462 692,508" fill="#ffffff" ${THIN}/>

      <!-- T-Rex Planted Back Leg -->
      <path d="M 484 522 L 478 674 L 444 686 C 430 694 434 720 456 720 L 552 720 C 570 720 576 702 572 678 L 560 524 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Friendly Roaring T-Rex Body & Tail -->
      <path d="M 332 320 C 294 416 308 538 394 584 C 468 622 574 606 654 574 C 742 540 818 480 848 416 C 788 456 722 486 656 482 C 620 404 548 336 456 302 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Striped Belly Patch -->
      <path d="M 336 376 C 312 454 328 536 392 574 C 434 558 454 484 436 404 Z" fill="#ffffff" ${THIN}/>
      <path d="M 326 446 L 436 446 M 332 504 L 426 504" fill="none" ${THIN}/>

      <!-- Tiny Waving T-Rex Arms -->
      <path d="M 358 384 L 274 398 C 258 402 260 426 280 426 L 366 420 Z" fill="#ffffff" ${LINE}/>
      <path d="M 418 408 L 336 426 C 320 432 324 456 344 454 L 426 442 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Lifted STOMPING Front Leg -->
      <path d="M 366 484 C 328 504 316 558 342 596 L 294 614 C 276 626 286 656 314 656 L 408 656 C 432 656 444 634 436 606 L 434 516 Z" fill="#ffffff" ${LINE}/>

      <!-- Roaring Comic Sound Bursts near Mouth -->
      <path d="M 116 244 L 154 256 M 104 290 L 148 290 M 120 338 L 158 324" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Big Roaring Friendly T-Rex Head -->
      <path d="M 444 294 C 452 216 406 132 316 128 C 232 124 166 178 168 244 C 170 280 198 300 236 304 L 210 338 C 250 374 334 380 398 352 C 428 338 442 316 444 294 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Roaring Toothy Mouth -->
      <path d="M 206 284 C 254 298 326 294 374 268" fill="none" ${LINE}/>
      <polygon points="228,288 244,322 262,292" fill="#ffffff" ${THIN}/>
      <polygon points="266,292 282,326 300,292" fill="#ffffff" ${THIN}/>
      <polygon points="304,292 320,322 338,284" fill="#ffffff" ${THIN}/>

      <!-- Sparkly Eye, Nostril & Rosy Cheek -->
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

      <!-- Grand Checkered Finish Arch Banner -->
      <rect x="118" y="210" width="52" height="390" fill="#ffffff" ${LINE}/>
      <rect x="830" y="210" width="52" height="390" fill="#ffffff" ${LINE}/>
      <path d="M 102 214 Q 500 54 898 214 L 898 286 Q 500 126 102 286 Z" fill="#ffffff" ${LINE}/>
      <path d="M 102 250 Q 500 90 898 250" fill="none" ${THIN}/>
      <path d="M 210 184 L 210 256 M 306 154 L 306 226 M 404 138 L 404 210 M 500 134 L 500 206 M 596 138 L 596 210 M 694 154 L 694 226 M 790 184 L 790 256" fill="none" ${THIN}/>

      <!-- Racetrack Road -->
      <path d="M -10 584 L 1010 584 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <rect x="64" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="318" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="572" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="826" y="716" width="136" height="24" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Speed-Flame Trails zooming behind Formula Car! -->
      <path d="M 224 468 C 156 446 86 462 36 502 C 88 496 128 506 148 526 C 102 536 68 562 50 596 C 114 584 168 576 224 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 220 500 C 170 492 126 504 94 532 C 134 532 166 544 196 552 Z" fill="#ffffff" ${THIN}/>
      <path d="M 118 332 L 130 362 L 164 366 L 138 386 L 146 418 L 118 400 L 90 418 L 98 386 L 72 366 L 106 362 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 316 L 896 346 L 930 350 L 904 370 L 912 402 L 884 384 L 856 402 L 864 370 L 838 350 L 872 346 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant Formula Rear Wing Spoiler -->
      <path d="M 226 472 L 196 364 L 238 364 L 268 472 Z" fill="#ffffff" ${LINE}/>
      <path d="M 142 328 L 274 342 L 264 388 L 134 374 Z" fill="#ffffff" ${LINE}/>

      <!-- Formula Airbox Roll-Hoop & Helmeted Driver in Open Cockpit! -->
      <path d="M 350 448 L 414 358 L 468 358 L 468 448 Z" fill="#ffffff" ${LINE}/>
      <path d="M 442 426 C 442 348 508 328 552 358 C 576 374 582 404 576 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 370 C 538 366 566 378 574 402 L 512 412 C 504 400 502 380 508 370 Z" fill="#ffffff" ${THIN}/>

      <!-- Sleek Formula-Style Cartoon Race Car Chassis -->
      <path d="M 196 472 L 382 436 C 436 426 520 426 592 444 L 828 492 C 888 504 926 538 926 582 L 926 606 L 194 606 L 194 504 C 194 484 196 476 196 472 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Aerodynamic Formula Nose Wing -->
      <path d="M 838 564 L 948 572 C 962 578 962 608 942 614 L 832 614 Z" fill="#ffffff" ${LINE}/>

      <!-- Multi-Stripe Rainbow Racing Band along Sidepod -->
      <path d="M 194 514 L 888 538 L 896 564 L 194 548 Z" fill="#ffffff" ${THIN}/>
      <path d="M 194 548 L 896 564 L 900 586 L 194 578 Z" fill="#ffffff" ${THIN}/>

      <!-- Big #1 Nose Badge! -->
      <circle cx="654" cy="512" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 634 490 L 658 476 L 670 476 L 670 536 L 682 536 L 682 550 L 634 550 L 634 536 L 648 536 L 648 498 L 634 506 Z" fill="#ffffff" ${THIN}/>

      <!-- Wide Racing Slick Tires with Star Alloy Rims -->
      <g>
        <circle cx="312" cy="604" r="92" fill="#ffffff" ${LINE}/>
        <circle cx="312" cy="604" r="52" fill="#ffffff" ${LINE}/>
        <path d="M 312 562 L 324 590 L 354 594 L 332 614 L 338 642 L 312 626 L 286 642 L 292 614 L 270 594 L 300 590 Z" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="758" cy="604" r="88" fill="#ffffff" ${LINE}/>
        <circle cx="758" cy="604" r="50" fill="#ffffff" ${LINE}/>
        <path d="M 758 564 L 770 590 L 798 594 L 776 614 L 782 640 L 758 626 L 734 640 L 740 614 L 718 594 L 746 590 Z" fill="#ffffff" ${THIN}/>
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
      <path d="M 192 76 C 118 84 80 154 100 224 C 120 294 194 328 260 298 C 202 294 162 252 160 194 C 158 140 174 100 192 76 Z" fill="#ffffff" ${LINE}/>

      <!-- Ringed Planet (Saturn) Upper-Right -->
      <g>
        <path d="M 712 204 C 718 172 786 156 842 162 C 896 168 946 192 940 222 L 910 220 C 912 204 878 188 836 184 C 794 180 750 190 742 208 Z" fill="#ffffff" ${LINE}/>
        <circle cx="826" cy="204" r="70" fill="#ffffff" ${LINE}/>
        <path d="M 712 204 C 704 238 770 256 836 250 C 902 244 950 220 940 194 L 912 198 C 916 212 882 226 832 230 C 782 234 742 222 742 206 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Cratered Asteroid Left -->
      <circle cx="150" cy="480" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="136" cy="466" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="166" cy="494" r="9" fill="#ffffff" ${THIN}/>

      <!-- Big Sparkling Space Stars -->
      <path d="M 274 344 L 288 378 L 324 382 L 296 404 L 304 440 L 274 420 L 244 440 L 252 404 L 224 382 L 260 378 Z" fill="#ffffff" ${LINE}/>
      <path d="M 762 396 L 776 430 L 812 434 L 784 456 L 792 492 L 762 472 L 732 492 L 740 456 L 712 434 L 748 430 Z" fill="#ffffff" ${LINE}/>
      <path d="M 884 494 L 896 528 L 930 540 L 896 552 L 884 586 L 872 552 L 838 540 L 872 528 Z" fill="#ffffff" ${THIN}/>
      <path d="M 322 126 L 332 154 L 360 164 L 332 174 L 322 202 L 312 174 L 284 164 L 312 154 Z" fill="#ffffff" ${THIN}/>

      <!-- Billowing Exhaust Clouds at Bottom -->
      <path d="M 98 764 C 68 764 58 718 92 700 C 90 652 146 632 186 660 C 218 618 292 632 302 682 C 336 688 342 748 306 764 Z" fill="#ffffff" ${LINE}/>
      <path d="M 694 764 C 658 748 664 688 698 682 C 708 632 782 618 814 660 C 854 632 910 652 908 700 C 942 718 932 764 902 764 Z" fill="#ffffff" ${LINE}/>

      <!-- Roaring Layered Rocket Flame Plume -->
      <path d="M 432 544 C 388 612 412 708 500 768 C 588 708 612 612 568 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 460 548 C 440 604 456 668 500 710 C 544 668 560 604 540 548 Z" fill="#ffffff" ${THIN}/>

      <!-- Rocket Engine Nozzle Bell -->
      <path d="M 442 504 L 558 504 L 578 552 L 422 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Swept Retro Side Stabilizer Fins -->
      <path d="M 388 378 C 320 412 290 486 306 560 C 344 528 376 512 414 506 Z" fill="#ffffff" ${LINE}/>
      <path d="M 612 378 C 680 412 710 486 694 560 C 656 528 624 512 586 506 Z" fill="#ffffff" ${LINE}/>

      <!-- Detailed Retro Spaceship Body -->
      <path d="M 500 64 C 588 150 630 270 616 404 C 612 448 598 486 580 512 L 420 512 C 402 486 388 448 384 404 C 370 270 412 150 500 64 Z" fill="#ffffff" ${LINE}/>

      <!-- Nose Cone & Hull Trim Stripes -->
      <path d="M 418 190 Q 500 210 582 190" fill="none" ${LINE}/>
      <path d="M 392 432 Q 500 452 608 432" fill="none" ${LINE}/>

      <!-- Center Stabilizer Fin -->
      <path d="M 484 426 L 516 426 L 522 544 L 478 544 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Riveted Brass Porthole Window -->
      <circle cx="500" cy="316" r="74" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="316" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="256" r="5" fill="#2b2236"/>
      <circle cx="500" cy="376" r="5" fill="#2b2236"/>
      <circle cx="440" cy="316" r="5" fill="#2b2236"/>
      <circle cx="560" cy="316" r="5" fill="#2b2236"/>
      <!-- Star inside Porthole -->
      <path d="M 500 282 L 510 304 L 534 306 L 516 322 L 522 346 L 500 334 L 478 346 L 484 322 L 466 306 L 490 304 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  }
];
