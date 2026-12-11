// Original hand-crafted Gabby's Dollhouse SVG coloring pages (1000x800) with crisp closed shapes and painter-order occlusion

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const GABBY_PAGES = [
  {
    id: 'gabby-girl',
    theme: 'gabby',
    title: 'Gabby with Cat Ears',
    emoji: '👧',
    accent: '#ffc4e8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Decorative hearts and sparkles -->
      <path d="M 118 208 C 118 182 154 178 162 202 C 170 178 206 182 206 208 C 206 238 162 268 162 268 C 162 268 118 238 118 208 Z" fill="#ffffff" ${LINE}/>
      <path d="M 812 186 C 812 166 840 162 846 180 C 852 162 880 166 880 186 C 880 210 846 232 846 232 C 846 232 812 210 812 186 Z" fill="#ffffff" ${LINE}/>
      <path d="M 164 402 L 176 434 L 210 442 L 176 452 L 164 484 L 152 452 L 118 442 L 152 434 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 444 L 864 474 L 896 482 L 864 492 L 852 522 L 840 492 L 808 482 L 840 474 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy floor mat -->
      <ellipse cx="500" cy="734" rx="280" ry="38" fill="#ffffff" ${LINE}/>

      <!-- Big curly hair puffs behind head -->
      <path d="M 332 232 C 268 202 214 252 234 316 C 194 344 210 412 268 418 C 282 458 346 462 376 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 668 232 C 732 202 786 252 766 316 C 806 344 790 412 732 418 C 718 458 654 462 624 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Waving right arm and left arm (striped sleeves) -->
      <path d="M 594 460 C 668 442 720 398 750 338 L 798 364 C 758 442 692 496 604 514 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 442 L 664 492 M 686 414 L 718 456 M 724 378 L 764 410" fill="none" ${THIN}/>
      <path d="M 754 332 C 742 300 762 276 782 288 C 792 268 820 276 818 302 C 836 300 842 326 822 338 C 828 358 806 376 786 368 L 750 348 Z" fill="#ffffff" ${LINE}/>

      <path d="M 406 460 C 336 480 288 522 254 574 L 298 604 C 332 558 366 530 412 512 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 474 L 386 524 M 326 502 L 354 544 M 288 536 L 322 572" fill="none" ${THIN}/>
      <circle cx="266" cy="596" r="30" fill="#ffffff" ${LINE}/>

      <!-- Legs and sneakers -->
      <path d="M 416 616 L 408 706 L 478 706 L 484 616 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 616 L 522 706 L 592 706 L 584 616 Z" fill="#ffffff" ${LINE}/>
      <path d="M 390 704 C 378 704 372 738 394 742 L 480 742 C 492 742 494 704 476 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 382 726 L 488 726" fill="none" ${THIN}/>
      <path d="M 524 704 C 506 704 508 742 520 742 L 606 742 C 628 738 622 704 610 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 726 L 618 726" fill="none" ${THIN}/>

      <!-- Striped shirt torso -->
      <path d="M 400 442 C 436 426 564 426 600 442 L 614 624 C 556 640 444 640 386 624 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 486 L 602 486 M 394 526 L 606 526" fill="none" ${THIN}/>

      <!-- Denim overalls over shirt -->
      <path d="M 426 436 L 456 436 L 456 506 L 426 506 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 436 L 574 436 L 574 506 L 544 506 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 500 L 588 500 L 604 626 C 550 640 450 640 396 626 Z" fill="#ffffff" ${LINE}/>
      <circle cx="441" cy="518" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="559" cy="518" r="10" fill="#ffffff" ${THIN}/>

      <!-- Cute cat pocket on overalls -->
      <path d="M 464 552 L 468 532 L 486 544 L 514 544 L 532 532 L 536 552 L 536 594 C 536 608 464 608 464 594 Z" fill="#ffffff" ${THIN}/>
      <circle cx="486" cy="568" r="5" fill="#2b2236"/>
      <circle cx="514" cy="568" r="5" fill="#2b2236"/>
      <path d="M 490 582 Q 500 590 510 582" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <!-- Neck -->
      <rect x="470" y="394" width="60" height="52" rx="20" fill="#ffffff" ${LINE}/>

      <!-- Iconic Cat-Ear Headband -->
      <path d="M 358 258 C 362 152 638 152 642 258 L 616 266 C 612 184 388 184 384 266 Z" fill="#ffffff" ${LINE}/>
      <path d="M 362 204 L 336 92 L 444 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 372 186 L 358 124 L 420 166 Z" fill="#ffffff" ${THIN}/>
      <path d="M 638 204 L 664 92 L 556 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 628 186 L 642 124 L 580 166 Z" fill="#ffffff" ${THIN}/>

      <!-- Gabby's Head -->
      <ellipse cx="500" cy="306" rx="134" ry="122" fill="#ffffff" ${LINE}/>

      <!-- Curly bangs -->
      <path d="M 374 274 C 378 214 432 186 488 192 C 516 176 576 184 608 220 C 626 240 632 266 626 286 C 594 268 564 276 536 254 C 504 272 470 250 442 268 C 414 278 392 282 374 274 Z" fill="#ffffff" ${LINE}/>

      <!-- Expressive Kawaii Face -->
      <ellipse cx="412" cy="346" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="588" cy="346" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="446" cy="316" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="440" cy="308" r="6" fill="#ffffff"/>
      <ellipse cx="554" cy="316" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="548" cy="308" r="6" fill="#ffffff"/>
      <path d="M 426 296 L 414 286 M 574 296 L 586 286" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 464 360 Q 500 398 536 360 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'gabby-dollhouse',
    theme: 'gabby',
    title: 'Cat-Ear Dollhouse',
    emoji: '🏠',
    accent: '#ffd0f0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy clouds and sparkle stars -->
      <path d="M 76 182 C 56 182 48 152 72 140 C 70 108 110 92 138 110 C 160 88 210 98 214 130 C 240 134 248 168 226 182 Z" fill="#ffffff" ${LINE}/>
      <path d="M 776 196 C 756 196 748 166 772 154 C 770 122 810 106 838 124 C 860 102 910 112 914 144 C 940 148 948 182 926 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 142 320 L 154 352 L 188 358 L 154 368 L 142 400 L 130 368 L 96 358 L 130 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 862 326 L 874 358 L 908 364 L 874 374 L 862 406 L 850 374 L 816 364 L 850 358 Z" fill="#ffffff" ${THIN}/>

      <!-- Rolling garden hill -->
      <path d="M -10 694 Q 250 650 500 684 Q 750 716 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Chimney and heart smoke -->
      <rect x="652" y="182" width="66" height="92" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 664 132 C 664 114 686 112 692 126 C 698 112 720 114 720 132 C 720 152 692 170 692 170 C 692 170 664 152 664 132 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant Pointy Cat Ears on Roof -->
      <path d="M 284 264 L 254 76 L 424 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 304 234 L 284 120 L 392 194 Z" fill="#ffffff" ${THIN}/>
      <path d="M 716 264 L 746 76 L 576 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 696 234 L 716 120 L 608 194 Z" fill="#ffffff" ${THIN}/>

      <!-- Dollhouse Main Walls with Rainbow Stripes -->
      <rect x="230" y="346" width="540" height="366" rx="22" fill="#ffffff" ${LINE}/>
      <path d="M 230 436 L 770 436 M 230 526 L 770 526 M 230 616 L 770 616" fill="none" ${THIN}/>

      <!-- Cat-Head Roof Dome -->
      <path d="M 206 364 C 216 218 336 164 500 164 C 664 164 784 218 794 364 Z" fill="#ffffff" ${LINE}/>

      <!-- Scalloped Roof Trim -->
      <path d="M 196 352 Q 246 392 296 352 Q 346 392 396 352 Q 446 392 496 352 Q 546 392 596 352 Q 646 392 696 352 Q 746 392 804 352 L 804 334 L 196 334 Z" fill="#ffffff" ${LINE}/>

      <!-- Cozy Attic Window and Cat Face Details on Roof -->
      <circle cx="500" cy="250" r="56" fill="#ffffff" ${LINE}/>
      <path d="M 500 194 L 500 306 M 444 250 L 556 250" fill="none" ${THIN}/>
      <polygon points="482,316 518,316 500,334" fill="#ffffff" ${THIN}/>
      <path d="M 294 252 L 384 264 M 286 286 L 382 288 M 706 252 L 616 264 M 714 286 L 618 288" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Upper Floor Windows -->
      <path d="M 280 510 L 280 430 A 48 48 0 0 1 376 430 L 376 510 Z" fill="#ffffff" ${LINE}/>
      <path d="M 328 382 L 328 510 M 280 448 L 376 448" fill="none" ${THIN}/>
      <path d="M 624 510 L 624 430 A 48 48 0 0 1 720 430 L 720 510 Z" fill="#ffffff" ${LINE}/>
      <path d="M 672 382 L 672 510 M 624 448 L 720 448" fill="none" ${THIN}/>

      <!-- Center Balcony Window -->
      <rect x="444" y="408" width="112" height="96" rx="16" fill="#ffffff" ${LINE}/>
      <path d="M 500 408 L 500 504 M 444 456 L 556 456" fill="none" ${THIN}/>

      <!-- Lower Side Windows with Flower Boxes -->
      <rect x="282" y="564" width="92" height="86" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 328 564 L 328 650 M 282 607 L 374 607" fill="none" ${THIN}/>
      <rect x="272" y="644" width="112" height="28" rx="8" fill="#ffffff" ${THIN}/>

      <rect x="626" y="564" width="92" height="86" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 672 564 L 672 650 M 626 607 L 718 607" fill="none" ${THIN}/>
      <rect x="616" y="644" width="112" height="28" rx="8" fill="#ffffff" ${THIN}/>

      <!-- Big Arched Front Door with Heart Window -->
      <path d="M 436 712 L 436 592 A 64 64 0 0 1 564 592 L 564 712 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 598 C 472 580 496 576 500 592 C 504 576 528 580 528 598 C 528 618 500 638 500 638 C 500 638 472 618 472 598 Z" fill="#ffffff" ${THIN}/>
      <circle cx="540" cy="654" r="10" fill="#ffffff" ${THIN}/>

      <!-- Stepping Stone Path -->
      <ellipse cx="500" cy="744" rx="82" ry="22" fill="#ffffff" ${LINE}/>

      <!-- Cute Garden Flowers -->
      <g>
        <circle cx="116" cy="718" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="718" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="133" cy="696" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="133" cy="740" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="133" cy="718" r="14" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="850" cy="718" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="884" cy="718" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="867" cy="696" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="867" cy="740" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="867" cy="718" r="14" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'gabby-pandy',
    theme: 'gabby',
    title: 'Pandy Paws',
    emoji: '🐼',
    accent: '#e2d8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating stars and hearts -->
      <path d="M 156 170 L 172 212 L 216 218 L 182 246 L 192 290 L 156 266 L 120 290 L 130 246 L 96 218 L 140 212 Z" fill="#ffffff" ${LINE}/>
      <path d="M 838 164 L 854 206 L 898 212 L 864 240 L 874 284 L 838 260 L 802 284 L 812 240 L 778 212 L 822 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 792 436 C 792 414 824 410 830 430 C 836 410 868 414 868 436 C 868 462 830 488 830 488 C 830 488 792 462 792 436 Z" fill="#ffffff" ${LINE}/>

      <!-- Ground cushion -->
      <ellipse cx="500" cy="726" rx="260" ry="38" fill="#ffffff" ${LINE}/>

      <!-- Curled Cat Tail -->
      <path d="M 612 612 C 696 610 762 560 756 500 C 750 452 702 448 696 486 C 692 512 718 518 712 544 C 706 568 666 574 614 570 Z" fill="#ffffff" ${LINE}/>

      <!-- Waving Paws (Hug Attack!) -->
      <path d="M 384 468 C 308 446 254 402 224 340 C 204 300 248 274 278 308 C 306 340 342 384 398 416 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="246" cy="316" rx="18" ry="14" fill="#ffffff" ${THIN}/>
      <path d="M 616 468 C 692 446 746 402 776 340 C 796 300 752 274 722 308 C 694 340 658 384 602 416 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="754" cy="316" rx="18" ry="14" fill="#ffffff" ${THIN}/>

      <!-- Chubby Legs and Feet -->
      <path d="M 404 618 C 386 672 396 728 446 728 C 482 728 492 692 486 626 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="442" cy="694" rx="24" ry="18" fill="#ffffff" ${THIN}/>
      <path d="M 596 618 C 614 672 604 728 554 728 C 518 728 508 692 514 626 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="558" cy="694" rx="24" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Plush Panda-Cat Body -->
      <path d="M 380 426 C 346 508 352 624 416 664 C 468 684 532 684 584 664 C 648 624 654 508 620 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Heart Tummy Patch -->
      <path d="M 442 522 C 442 490 492 484 500 514 C 508 484 558 490 558 522 C 558 564 500 606 500 606 C 500 606 442 564 442 522 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Satchel Strap Across Chest and Pouch -->
      <path d="M 398 426 L 434 426 L 622 574 L 604 612 Z" fill="#ffffff" ${LINE}/>
      <rect x="576" y="544" width="106" height="94" rx="24" fill="#ffffff" ${LINE}/>
      <path d="M 576 572 Q 629 606 682 572 L 682 564 C 682 550 670 544 656 544 L 602 544 C 588 544 576 550 576 564 Z" fill="#ffffff" ${LINE}/>
      <circle cx="629" cy="596" r="14" fill="#ffffff" ${THIN}/>

      <!-- Cute Panda-Cat Ears -->
      <path d="M 346 254 C 314 176 346 118 416 144 C 442 154 452 184 444 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 362 232 C 344 184 362 152 402 166 C 418 172 424 190 418 208 Z" fill="#ffffff" ${THIN}/>
      <path d="M 654 254 C 686 176 654 118 584 144 C 558 154 548 184 556 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 638 232 C 656 184 638 152 598 166 C 582 172 576 190 582 208 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Round Panda-Cat Head -->
      <ellipse cx="500" cy="302" rx="164" ry="138" fill="#ffffff" ${LINE}/>

      <!-- Iconic Panda Eye Patches -->
      <ellipse cx="430" cy="296" rx="46" ry="52" transform="rotate(-14 430 296)" fill="#ffffff" ${LINE}/>
      <ellipse cx="570" cy="296" rx="46" ry="52" transform="rotate(14 570 296)" fill="#ffffff" ${LINE}/>

      <!-- Big Kawaii Eyes, Nose, Cheeks, Smile & Whiskers -->
      <ellipse cx="436" cy="296" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="430" cy="288" r="6" fill="#ffffff"/>
      <ellipse cx="564" cy="296" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="558" cy="288" r="6" fill="#ffffff"/>
      <ellipse cx="386" cy="348" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="614" cy="348" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <polygon points="482,326 518,326 500,348" fill="#ffffff" ${THIN}/>
      <path d="M 468 364 Q 484 384 500 364 Q 516 384 532 364" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 322 318 L 368 326 M 318 348 L 366 348 M 678 318 L 632 326 M 682 348 L 634 348" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-cakey',
    theme: 'gabby',
    title: 'Cakey Cat',
    emoji: '🧁',
    accent: '#ffd6ee',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating candy sprinkles and stars -->
      <rect x="136" y="168" width="56" height="22" rx="11" transform="rotate(-28 164 179)" fill="#ffffff" ${THIN}/>
      <rect x="816" y="176" width="56" height="22" rx="11" transform="rotate(24 844 187)" fill="#ffffff" ${THIN}/>
      <rect x="122" y="458" width="52" height="20" rx="10" transform="rotate(32 148 468)" fill="#ffffff" ${THIN}/>
      <rect x="826" y="472" width="52" height="20" rx="10" transform="rotate(-30 852 482)" fill="#ffffff" ${THIN}/>
      <path d="M 196 292 L 208 322 L 240 328 L 208 338 L 196 368 L 184 338 L 152 328 L 184 322 Z" fill="#ffffff" ${THIN}/>
      <path d="M 812 310 L 824 340 L 856 346 L 824 356 L 812 386 L 800 356 L 768 346 L 800 340 Z" fill="#ffffff" ${THIN}/>

      <!-- Scalloped dessert plate -->
      <ellipse cx="500" cy="716" rx="286" ry="44" fill="#ffffff" ${LINE}/>

      <!-- Tiny joyful arms and little feet -->
      <path d="M 332 522 C 272 496 244 456 266 432 C 288 408 326 440 354 476 Z" fill="#ffffff" ${LINE}/>
      <path d="M 668 522 C 728 496 756 456 734 432 C 712 408 674 440 646 476 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="430" cy="708" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="570" cy="708" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Striped Cupcake Wrapper Body -->
      <path d="M 326 472 L 674 472 L 630 698 Q 500 726 370 698 Z" fill="#ffffff" ${LINE}/>
      <path d="M 388 472 L 414 705 M 446 472 L 458 710 M 500 472 L 500 712 M 554 472 L 542 710 M 612 472 L 586 705" fill="none" ${THIN}/>

      <!-- Pointy Cat Ears peeking from frosting -->
      <path d="M 342 290 L 314 156 L 434 224 Z" fill="#ffffff" ${LINE}/>
      <path d="M 356 266 L 340 194 L 408 232 Z" fill="#ffffff" ${THIN}/>
      <path d="M 658 290 L 686 156 L 566 224 Z" fill="#ffffff" ${LINE}/>
      <path d="M 644 266 L 660 194 L 592 232 Z" fill="#ffffff" ${THIN}/>

      <!-- Swirled Frosting Top Tuft -->
      <path d="M 410 218 C 396 154 468 134 500 94 C 522 140 600 144 590 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Cupcake-Frosting Head -->
      <path d="M 324 388 C 282 372 286 306 332 292 C 338 228 410 196 500 196 C 590 196 662 228 668 292 C 714 306 718 372 676 388 C 708 424 688 486 632 486 C 598 486 582 472 562 484 C 534 500 466 500 438 484 C 418 472 402 486 368 486 C 312 486 292 424 324 388 Z" fill="#ffffff" ${LINE}/>

      <!-- Candy Sprinkles on Frosting Head -->
      <rect x="442" y="218" width="44" height="18" rx="9" transform="rotate(-18 464 227)" fill="#ffffff" ${THIN}/>
      <rect x="520" y="220" width="44" height="18" rx="9" transform="rotate(20 542 229)" fill="#ffffff" ${THIN}/>
      <rect x="476" y="152" width="42" height="16" rx="8" transform="rotate(-10 497 160)" fill="#ffffff" ${THIN}/>
      <rect x="364" y="274" width="40" height="16" rx="8" transform="rotate(34 384 282)" fill="#ffffff" ${THIN}/>
      <rect x="598" y="274" width="40" height="16" rx="8" transform="rotate(-34 618 282)" fill="#ffffff" ${THIN}/>

      <!-- Super Kawaii Cakey Face -->
      <ellipse cx="394" cy="396" rx="26" ry="16" fill="#ffffff" ${THIN}/>
      <ellipse cx="606" cy="396" rx="26" ry="16" fill="#ffffff" ${THIN}/>
      <ellipse cx="436" cy="354" rx="20" ry="24" fill="#2b2236"/>
      <circle cx="429" cy="345" r="7" fill="#ffffff"/>
      <circle cx="442" cy="364" r="4" fill="#ffffff"/>
      <ellipse cx="564" cy="354" rx="20" ry="24" fill="#2b2236"/>
      <circle cx="557" cy="345" r="7" fill="#ffffff"/>
      <circle cx="570" cy="364" r="4" fill="#ffffff"/>
      <polygon points="484,380 516,380 500,400" fill="#ffffff" ${THIN}/>
      <path d="M 466 414 Q 484 434 500 414 Q 516 434 534 414" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 326 362 L 372 372 M 320 392 L 368 394 M 674 362 L 628 372 M 680 392 L 632 394" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-mercat',
    theme: 'gabby',
    title: 'MerCat',
    emoji: '🧜‍♀️',
    accent: '#a9f0e4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Underwater bubbles -->
      <circle cx="152" cy="184" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="216" cy="134" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="132" cy="276" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="838" cy="176" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="776" cy="128" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="868" cy="268" r="24" fill="#ffffff" ${THIN}/>

      <!-- Sandy ocean floor -->
      <path d="M -10 694 Q 260 656 500 688 Q 740 720 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Swaying seaweed -->
      <path d="M 118 712 C 88 648 136 588 104 516 C 148 544 166 614 150 712 Z" fill="#ffffff" ${LINE}/>
      <path d="M 862 712 C 836 644 888 584 854 510 C 896 544 912 618 894 712 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute starfish on seafloor -->
      <path d="M 220 656 L 236 694 L 278 698 L 246 724 L 256 764 L 220 742 L 184 764 L 194 724 L 162 698 L 204 694 Z" fill="#ffffff" ${LINE}/>

      <!-- Mermaid Tail Fin (2 big lobes) -->
      <path d="M 672 586 C 728 530 816 520 842 566 C 858 594 812 638 742 632 Z" fill="#ffffff" ${LINE}/>
      <path d="M 672 606 C 742 610 822 642 824 690 C 826 726 754 734 696 672 Z" fill="#ffffff" ${LINE}/>

      <!-- Curved Mermaid Tail with Scale Bands -->
      <path d="M 380 510 C 370 618 446 694 568 684 C 636 678 682 648 702 600 C 668 584 618 598 580 584 C 546 572 536 538 540 506 Z" fill="#ffffff" ${LINE}/>
      <path d="M 386 566 Q 464 592 544 552" fill="none" ${THIN}/>
      <path d="M 412 624 Q 502 644 584 586" fill="none" ${THIN}/>
      <path d="M 484 676 Q 574 662 634 594" fill="none" ${THIN}/>

      <!-- Scalloped Waist Ruffle -->
      <path d="M 372 512 Q 408 546 444 514 Q 478 546 512 514 Q 544 544 562 508 L 548 480 L 386 480 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Arms -->
      <path d="M 398 424 C 330 432 288 408 266 368 C 254 344 282 324 304 346 C 328 370 360 384 404 384 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 424 C 612 436 654 416 680 378 C 694 356 668 334 644 354 C 620 374 588 386 538 384 Z" fill="#ffffff" ${LINE}/>

      <!-- Cat Torso -->
      <path d="M 392 384 L 548 384 L 552 496 L 388 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 436 C 432 418 456 416 462 432 C 468 416 492 418 492 436 C 492 456 462 474 462 474 C 462 474 432 456 432 436 Z" fill="#ffffff" ${THIN}/>

      <!-- Pointy Cat Ears -->
      <path d="M 332 254 L 302 126 L 418 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 232 L 326 164 L 392 204 Z" fill="#ffffff" ${THIN}/>
      <path d="M 608 254 L 638 126 L 522 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 232 L 614 164 L 548 204 Z" fill="#ffffff" ${THIN}/>

      <!-- MerCat Head -->
      <ellipse cx="470" cy="288" rx="146" ry="122" fill="#ffffff" ${LINE}/>

      <!-- Starry Sea Crown -->
      <path d="M 470 92 L 490 144 L 546 150 L 502 184 L 514 236 L 470 206 L 426 236 L 438 184 L 394 150 L 450 144 Z" fill="#ffffff" ${LINE}/>
      <circle cx="470" cy="172" r="18" fill="#ffffff" ${THIN}/>

      <!-- Sparkling Face & Whiskers -->
      <ellipse cx="380" cy="322" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="322" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="416" cy="286" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="410" cy="278" r="6" fill="#ffffff"/>
      <ellipse cx="524" cy="286" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="518" cy="278" r="6" fill="#ffffff"/>
      <path d="M 398 270 L 384 260 M 542 270 L 556 260" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <polygon points="454,310 486,310 470,330" fill="#ffffff" ${THIN}/>
      <path d="M 442 344 Q 456 360 470 344 Q 484 360 498 344" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 306 296 L 352 304 M 302 324 L 350 326 M 634 296 L 588 304 M 638 324 L 590 326" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-catrat',
    theme: 'gabby',
    title: 'CatRat',
    emoji: '🐱',
    accent: '#c4e0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Shiny sparkles around treasure -->
      <path d="M 156 174 L 168 208 L 204 216 L 168 226 L 156 260 L 144 226 L 108 216 L 144 208 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 162 L 866 200 L 906 208 L 866 220 L 852 258 L 838 220 L 798 208 L 838 200 Z" fill="#ffffff" ${THIN}/>
      <path d="M 874 378 L 884 404 L 912 410 L 884 418 L 874 444 L 864 418 L 836 410 L 864 404 Z" fill="#ffffff" ${THIN}/>

      <!-- Floor shadow -->
      <ellipse cx="470" cy="728" rx="310" ry="38" fill="#ffffff" ${LINE}/>

      <!-- Long Striped Curvy Tail -->
      <path d="M 314 600 C 216 604 142 544 148 462 C 154 398 214 388 226 430 C 236 462 200 472 206 504 C 214 542 262 554 322 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 150 486 L 206 496 M 168 548 L 222 522 M 234 588 L 258 542" fill="none" ${THIN}/>

      <!-- Legs and Paws -->
      <path d="M 342 606 L 330 714 C 330 730 398 730 398 714 L 404 612 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 606 L 486 714 C 486 730 554 730 554 714 L 542 606 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Cat Body -->
      <path d="M 326 420 C 296 498 304 610 358 648 C 414 668 474 668 526 648 C 578 610 584 498 554 420 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="442" cy="542" rx="74" ry="86" fill="#ffffff" ${THIN}/>
      <path d="M 310 510 L 370 520 M 308 554 L 370 558 M 572 510 L 514 520 M 574 554 L 514 558" fill="none" ${THIN}/>

      <!-- Left Playful Arm -->
      <path d="M 332 456 C 272 478 242 528 272 556 C 294 574 334 542 356 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears -->
      <path d="M 304 268 L 274 128 L 398 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 316 244 L 300 168 L 372 210 Z" fill="#ffffff" ${THIN}/>
      <path d="M 580 268 L 610 128 L 486 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 568 244 L 584 168 L 512 210 Z" fill="#ffffff" ${THIN}/>

      <!-- CatRat Head with Forehead Stripes -->
      <ellipse cx="442" cy="306" rx="154" ry="126" fill="#ffffff" ${LINE}/>
      <path d="M 412 184 L 424 232 L 442 232 L 454 182 Z" fill="#ffffff" ${THIN}/>
      <path d="M 454 182 L 466 232 L 484 232 L 494 188 Z" fill="#ffffff" ${THIN}/>

      <!-- Wide Mischievous Smile & Face -->
      <ellipse cx="348" cy="336" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="536" cy="336" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="388" cy="296" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="382" cy="288" r="6" fill="#ffffff"/>
      <ellipse cx="496" cy="296" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="490" cy="288" r="6" fill="#ffffff"/>
      <polygon points="424,322 460,322 442,344" fill="#ffffff" ${THIN}/>
      <path d="M 378 358 Q 442 414 506 358 Q 442 376 378 358 Z" fill="#ffffff" ${THIN}/>
      <path d="M 274 308 L 322 318 M 270 340 L 320 342 M 610 308 L 562 318 M 614 340 L 564 342" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Shiny Faceted Diamond Gem held up -->
      <polygon points="658,392 818,392 872,462 738,622 604,462" fill="#ffffff" ${LINE}/>
      <path d="M 604 462 L 872 462 M 658 392 L 692 462 L 738 622 M 818 392 L 784 462 L 738 622 M 692 462 L 738 392 L 784 462" fill="none" ${THIN}/>

      <!-- Right Arm hugging the shiny diamond -->
      <path d="M 548 468 C 584 494 618 504 654 498 C 682 494 690 536 654 550 C 606 566 558 548 536 520 Z" fill="#ffffff" ${LINE}/>

      <!-- Little extra gem on ground -->
      <polygon points="698,686 762,686 784,714 730,762 676,714" fill="#ffffff" ${THIN}/>
      <path d="M 676 714 L 784 714 M 730 686 L 730 762" fill="none" ${THIN}/>
    </svg>`
  },

  {
    id: 'gabby-pillowcat',
    theme: 'gabby',
    title: 'Pillow Cat',
    emoji: '🛏️',
    accent: '#e8d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Crescent Moon and Cozy Stars -->
      <path d="M 196 106 C 122 114 82 192 116 258 C 146 314 224 326 270 282 C 216 286 174 244 176 190 C 178 152 186 124 196 106 Z" fill="#ffffff" ${LINE}/>
      <path d="M 822 126 L 838 168 L 882 174 L 848 202 L 858 246 L 822 222 L 786 246 L 796 202 L 762 174 L 806 168 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 268 L 748 296 L 778 302 L 748 310 L 738 338 L 728 310 L 698 302 L 728 296 Z" fill="#ffffff" ${THIN}/>
      <path d="M 278 340 L 288 368 L 318 374 L 288 382 L 278 410 L 268 382 L 238 374 L 268 368 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Clouds underneath -->
      <path d="M 96 714 C 58 714 48 656 88 638 C 88 588 154 560 202 592 C 242 548 332 560 356 610 C 412 574 516 574 568 618 C 618 564 714 560 752 608 C 804 568 892 590 894 644 C 938 654 946 714 898 726 L 112 726 Z" fill="#ffffff" ${LINE}/>

      <!-- Curled Pillow Tail -->
      <path d="M 720 554 C 796 544 854 494 844 436 C 836 394 788 394 786 430 C 784 454 806 462 798 486 C 790 508 754 516 714 514 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Corner Pillow Paws / Tassels -->
      <ellipse cx="268" cy="618" rx="48" ry="34" transform="rotate(-24 268 618)" fill="#ffffff" ${LINE}/>
      <ellipse cx="732" cy="618" rx="48" ry="34" transform="rotate(24 732 618)" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears on top of Pillow Cat -->
      <path d="M 326 276 L 288 134 L 424 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 340 250 L 318 174 L 394 222 Z" fill="#ffffff" ${THIN}/>
      <path d="M 674 276 L 712 134 L 576 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 660 250 L 682 174 L 606 222 Z" fill="#ffffff" ${THIN}/>

      <!-- Plump Chubby Pillow Body -->
      <path d="M 276 286 Q 500 226 724 286 C 774 376 774 514 724 606 Q 500 662 276 606 C 226 514 226 376 276 286 Z" fill="#ffffff" ${LINE}/>

      <!-- Rainbow Patchwork Quilt Bands across body (clean edge-to-edge arcs) -->
      <path d="M 244 476 Q 500 526 756 476" fill="none" ${THIN}/>
      <path d="M 252 544 Q 500 594 748 544" fill="none" ${THIN}/>
      <path d="M 382 496 L 372 624 M 618 496 L 628 624" fill="none" ${THIN}/>

      <!-- Cute Heart Quilt Patch in Center -->
      <path d="M 464 548 C 464 526 494 522 500 542 C 506 522 536 526 536 548 C 536 574 500 598 500 598 C 500 598 464 574 464 548 Z" fill="#ffffff" ${THIN}/>

      <!-- Sleepy Happy Cat Face -->
      <ellipse cx="378" cy="404" rx="28" ry="18" fill="#ffffff" ${THIN}/>
      <ellipse cx="622" cy="404" rx="28" ry="18" fill="#ffffff" ${THIN}/>
      <path d="M 392 362 Q 428 330 464 362" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 536 362 Q 572 330 608 362" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 396 346 L 382 334 M 604 346 L 618 334" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <polygon points="482,388 518,388 500,408" fill="#ffffff" ${THIN}/>
      <path d="M 468 424 Q 484 442 500 424 Q 516 442 532 424" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 282 372 L 336 382 M 278 408 L 334 408 M 718 372 L 664 382 M 722 408 L 666 408" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-djcatnip',
    theme: 'gabby',
    title: 'DJ Catnip',
    emoji: '🎧',
    accent: '#d4c4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating chunky musical notes & stars -->
      <g>
        <path d="M 150 282 L 150 156 L 236 132 L 236 258 L 210 258 L 210 172 L 176 182 L 176 282 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="144" cy="288" rx="32" ry="22" transform="rotate(-18 144 288)" fill="#ffffff" ${LINE}/>
        <ellipse cx="212" cy="264" rx="32" ry="22" transform="rotate(-18 212 264)" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 812 250 L 812 128 L 882 148 L 882 184 L 838 172 L 838 250 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="806" cy="256" rx="32" ry="22" transform="rotate(-18 806 256)" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 152 384 L 164 414 L 196 420 L 164 430 L 152 460 L 140 430 L 108 420 L 140 414 Z" fill="#ffffff" ${THIN}/>
      <path d="M 856 356 L 868 386 L 900 392 L 868 402 L 856 432 L 844 402 L 812 392 L 844 386 Z" fill="#ffffff" ${THIN}/>

      <!-- Hoodie Torso behind DJ Deck -->
      <path d="M 336 422 C 304 468 290 524 290 564 L 710 564 C 710 524 696 468 664 422 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Hoodie Collar and Drawstrings -->
      <path d="M 366 410 Q 500 468 634 410 L 626 456 Q 500 508 374 456 Z" fill="#ffffff" ${LINE}/>
      <rect x="444" y="458" width="18" height="72" rx="9" fill="#ffffff" ${THIN}/>
      <circle cx="453" cy="534" r="14" fill="#ffffff" ${THIN}/>
      <rect x="538" y="458" width="18" height="72" rx="9" fill="#ffffff" ${THIN}/>
      <circle cx="547" cy="534" r="14" fill="#ffffff" ${THIN}/>

      <!-- Big Headphones Arch over Hoodie -->
      <path d="M 318 292 C 314 114 686 114 682 292 L 648 292 C 648 156 352 156 352 292 Z" fill="#ffffff" ${LINE}/>

      <!-- Hoodie Cat Ears -->
      <path d="M 366 244 L 344 128 L 444 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 224 L 366 164 L 422 198 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 244 L 656 128 L 556 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 622 224 L 634 164 L 578 198 Z" fill="#ffffff" ${THIN}/>

      <!-- Hoodie Outer Frame & Cat Head -->
      <ellipse cx="500" cy="306" rx="164" ry="136" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="316" rx="134" ry="110" fill="#ffffff" ${LINE}/>

      <!-- Big Padded DJ Headphone Cups -->
      <rect x="292" y="254" width="60" height="114" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="322" cy="311" r="16" fill="#ffffff" ${THIN}/>
      <rect x="648" y="254" width="60" height="114" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="678" cy="311" r="16" fill="#ffffff" ${THIN}/>

      <!-- Groovy Catnip Face -->
      <ellipse cx="412" cy="346" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="588" cy="346" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="448" cy="308" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="442" cy="300" r="6" fill="#ffffff"/>
      <ellipse cx="552" cy="308" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="546" cy="300" r="6" fill="#ffffff"/>
      <polygon points="484,332 516,332 500,350" fill="#ffffff" ${THIN}/>
      <path d="M 464 362 Q 500 398 536 362 Z" fill="#ffffff" ${THIN}/>
      <path d="M 358 318 L 394 326 M 356 346 L 392 346 M 642 318 L 606 326 M 644 346 L 608 346" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Big Turntable DJ Deck -->
      <rect x="148" y="544" width="704" height="202" rx="28" fill="#ffffff" ${LINE}/>
      <rect x="176" y="572" width="648" height="146" rx="18" fill="#ffffff" ${THIN}/>

      <!-- Left & Right Vinyl Turntables -->
      <circle cx="312" cy="645" r="80" fill="#ffffff" ${LINE}/>
      <circle cx="312" cy="645" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="688" cy="645" r="80" fill="#ffffff" ${LINE}/>
      <circle cx="688" cy="645" r="32" fill="#ffffff" ${THIN}/>

      <!-- Center Mixer Controls & Star Badge -->
      <rect x="434" y="592" width="132" height="106" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="454" y="612" width="24" height="66" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="522" y="612" width="24" height="66" rx="10" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="645" r="14" fill="#ffffff" ${THIN}/>

      <!-- DJ Paws spinning the turntables -->
      <ellipse cx="348" cy="568" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="652" cy="568" rx="44" ry="28" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'gabby-kittyfairy',
    theme: 'gabby',
    title: 'Kitty Fairy',
    emoji: '🧚',
    accent: '#c8f7d4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Rolling magical garden hill -->
      <path d="M -10 676 Q 250 634 500 670 Q 750 706 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sparkles -->
      <path d="M 156 156 L 168 188 L 200 194 L 168 204 L 156 236 L 144 204 L 112 194 L 144 188 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 164 L 860 196 L 892 202 L 860 212 L 848 244 L 836 212 L 804 202 L 836 196 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant Butterfly Fairy Wings -->
      <path d="M 442 436 C 350 284 182 260 172 362 C 164 434 256 488 378 486 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="276" cy="390" rx="46" ry="34" transform="rotate(-18 276 390)" fill="#ffffff" ${THIN}/>
      <path d="M 432 478 C 330 476 232 532 258 604 C 280 658 376 628 434 548 Z" fill="#ffffff" ${LINE}/>
      <circle cx="328" cy="560" r="24" fill="#ffffff" ${THIN}/>

      <path d="M 558 436 C 650 284 818 260 828 362 C 836 434 744 488 622 486 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="724" cy="390" rx="46" ry="34" transform="rotate(18 724 390)" fill="#ffffff" ${THIN}/>
      <path d="M 568 478 C 670 476 768 532 742 604 C 720 658 624 628 566 548 Z" fill="#ffffff" ${LINE}/>
      <circle cx="672" cy="560" r="24" fill="#ffffff" ${THIN}/>

      <!-- Fairy Legs & Shoes -->
      <path d="M 454 584 L 444 654 C 442 674 484 674 484 654 L 490 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 510 584 L 516 654 C 516 674 558 674 556 654 L 546 584 Z" fill="#ffffff" ${LINE}/>

      <!-- Flower Petal Fairy Dress -->
      <path d="M 436 410 L 564 410 L 626 576 Q 574 612 544 574 Q 500 620 456 574 Q 426 612 374 576 Z" fill="#ffffff" ${LINE}/>
      <path d="M 456 574 L 474 456 M 544 574 L 526 456" fill="none" ${THIN}/>
      <!-- Leafy Neck Collar -->
      <path d="M 418 408 Q 458 454 500 422 Q 542 454 582 408 L 558 394 L 442 394 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms (right holding watering can) -->
      <path d="M 436 428 C 378 446 346 482 368 504 C 386 520 416 492 442 466 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 428 C 622 446 664 474 696 472 C 718 470 718 508 686 510 C 642 512 596 492 558 464 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Watering Can and Water Drops -->
      <g>
        <path d="M 672 474 C 650 452 660 414 696 420 L 708 462 Z" fill="#ffffff" ${LINE}/>
        <rect x="692" y="454" width="96" height="84" rx="16" fill="#ffffff" ${LINE}/>
        <path d="M 788 494 L 848 450 L 866 474 L 788 524 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="860" cy="458" rx="14" ry="22" transform="rotate(-34 860 458)" fill="#ffffff" ${THIN}/>
        <path d="M 720 492 C 720 480 738 478 740 488 C 742 478 760 480 760 492 C 760 506 740 518 740 518 C 740 518 720 506 720 492 Z" fill="#ffffff" ${THIN}/>
        <path d="M 886 512 C 886 512 902 536 886 544 C 870 536 886 512 886 512 Z" fill="#ffffff" ${THIN}/>
        <path d="M 862 556 C 862 556 878 580 862 588 C 846 580 862 556 862 556 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Pointy Cat Ears -->
      <path d="M 366 254 L 336 132 L 444 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 376 234 L 360 170 L 420 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 254 L 664 132 L 556 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 624 234 L 640 170 L 580 206 Z" fill="#ffffff" ${THIN}/>

      <!-- Kitty Fairy Head -->
      <ellipse cx="500" cy="296" rx="142" ry="116" fill="#ffffff" ${LINE}/>

      <!-- Leafy Flower Crown -->
      <path d="M 398 206 C 384 166 432 146 456 184 Z" fill="#ffffff" ${THIN}/>
      <path d="M 602 206 C 616 166 568 146 544 184 Z" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="186" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="554" cy="186" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="166" r="30" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="166" r="12" fill="#ffffff" ${THIN}/>

      <!-- Sweet Fairy Face -->
      <ellipse cx="412" cy="328" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="588" cy="328" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="448" cy="292" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="442" cy="284" r="6" fill="#ffffff"/>
      <ellipse cx="552" cy="292" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="546" cy="284" r="6" fill="#ffffff"/>
      <polygon points="484,316 516,316 500,334" fill="#ffffff" ${THIN}/>
      <path d="M 472 348 Q 486 364 500 348 Q 514 364 528 348" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 342 302 L 386 310 M 338 330 L 384 332 M 658 302 L 614 310 M 662 330 L 616 332" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Blooming Garden Flowers -->
      <g>
        <path d="M 150 670 L 150 756" fill="none" ${LINE}/>
        <circle cx="122" cy="654" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="178" cy="654" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="150" cy="626" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="150" cy="682" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="150" cy="654" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 852 670 L 852 756" fill="none" ${LINE}/>
        <circle cx="824" cy="654" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="880" cy="654" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="852" cy="626" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="852" cy="682" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="852" cy="654" r="18" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'gabby-babybox',
    theme: 'gabby',
    title: 'Baby Box',
    emoji: '📦',
    accent: '#ffe2c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating paper stars & craft hearts -->
      <path d="M 156 176 L 172 218 L 216 224 L 182 252 L 192 296 L 156 272 L 120 296 L 130 252 L 96 224 L 140 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 838 176 L 854 218 L 898 224 L 864 252 L 874 296 L 838 272 L 802 296 L 812 252 L 778 224 L 822 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 122 528 C 122 506 154 502 160 522 C 166 502 198 506 198 528 C 198 554 160 578 160 578 C 160 578 122 554 122 528 Z" fill="#ffffff" ${THIN}/>

      <!-- Craft table surface -->
      <path d="M -10 704 L 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Craft Arms holding Paintbrush & Scissors -->
      <!-- Left arm + big paintbrush -->
      <path d="M 358 518 C 296 510 256 476 238 434 L 284 416 C 300 450 326 472 366 474 Z" fill="#ffffff" ${LINE}/>
      <g>
        <path d="M 218 452 L 266 474 L 222 568 L 196 556 Z" fill="#ffffff" ${LINE}/>
        <path d="M 232 422 L 278 444 L 266 474 L 218 452 Z" fill="#ffffff" ${THIN}/>
        <path d="M 232 422 C 218 380 254 338 286 346 C 306 382 292 418 278 444 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Right arm + kid-safe craft scissors -->
      <path d="M 642 518 C 704 510 744 476 762 434 L 716 416 C 700 450 674 472 634 474 Z" fill="#ffffff" ${LINE}/>
      <g>
        <path d="M 738 438 L 814 342 L 832 362 L 764 452 Z" fill="#ffffff" ${LINE}/>
        <path d="M 756 446 L 866 416 L 866 442 L 758 470 Z" fill="#ffffff" ${LINE}/>
        <circle cx="722" cy="482" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="722" cy="482" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="776" cy="508" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="776" cy="508" r="12" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Little Cardboard Legs -->
      <rect x="406" y="650" width="66" height="66" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="528" y="650" width="66" height="66" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Cardboard Box Body -->
      <rect x="358" y="446" width="284" height="218" rx="22" fill="#ffffff" ${LINE}/>
      <!-- Cute Craft Pocket / Heart Sticker on Box -->
      <path d="M 358 510 L 642 510" fill="none" ${THIN}/>
      <path d="M 454 560 C 454 534 492 530 500 554 C 508 530 546 534 546 560 C 546 592 500 624 500 624 C 500 624 454 592 454 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Side Box Collar Flaps -->
      <path d="M 358 446 L 316 488 L 358 514 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 446 L 684 488 L 642 514 Z" fill="#ffffff" ${LINE}/>

      <!-- Folded Cardboard Cat Ears -->
      <path d="M 346 254 L 332 130 L 444 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 232 L 352 168 L 416 218 Z" fill="#ffffff" ${THIN}/>
      <path d="M 654 254 L 668 130 L 556 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 232 L 648 168 L 584 218 Z" fill="#ffffff" ${THIN}/>

      <!-- Scalloped Paper Craft Hat -->
      <path d="M 420 220 L 446 126 Q 500 108 554 126 L 580 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 222 Q 442 246 470 222 Q 500 246 530 222 Q 558 246 588 222 L 584 200 L 416 200 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="102" r="24" fill="#ffffff" ${LINE}/>

      <!-- Cute Square-Rounded Cardboard Box Head -->
      <rect x="334" y="218" width="332" height="240" rx="42" fill="#ffffff" ${LINE}/>

      <!-- Cute Button Eyes, Button Cheeks, Nose, Smile & Pipe-Cleaner Whiskers -->
      <circle cx="430" cy="322" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="430" cy="322" r="14" fill="#2b2236"/>
      <circle cx="424" cy="316" r="5" fill="#ffffff"/>

      <circle cx="570" cy="322" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="570" cy="322" r="14" fill="#2b2236"/>
      <circle cx="564" cy="316" r="5" fill="#ffffff"/>

      <circle cx="386" cy="378" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="614" cy="378" r="20" fill="#ffffff" ${THIN}/>

      <polygon points="482,354 518,354 500,376" fill="#ffffff" ${THIN}/>
      <path d="M 466 392 Q 484 412 500 392 Q 516 412 534 392" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Curly pipe-cleaner whiskers -->
      <path d="M 334 338 Q 294 314 270 338 M 334 374 Q 294 396 268 374 M 666 338 Q 706 314 730 338 M 666 374 Q 706 396 732 374" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-carlita',
    theme: 'gabby',
    title: 'Carlita Race Car',
    emoji: '🚗',
    accent: '#ffd6e0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Race Track Road -->
      <path d="M -10 660 Q 500 622 1010 660 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <rect x="110" y="724" width="120" height="22" rx="11" fill="#ffffff" ${THIN}/>
      <rect x="440" y="724" width="120" height="22" rx="11" fill="#ffffff" ${THIN}/>
      <rect x="770" y="724" width="120" height="22" rx="11" fill="#ffffff" ${THIN}/>

      <!-- Puffy Speed Clouds zooming behind -->
      <path d="M 86 588 C 60 588 52 552 80 538 C 78 504 122 486 154 506 C 180 482 232 496 234 532 C 260 538 264 578 236 588 Z" fill="#ffffff" ${LINE}/>
      <path d="M 108 424 C 88 424 82 396 104 386 C 102 360 136 348 160 364 C 182 346 218 358 220 384 C 240 390 242 418 220 424 Z" fill="#ffffff" ${THIN}/>

      <!-- Checkered Flag waving on right -->
      <rect x="782" y="136" width="18" height="260" rx="9" fill="#ffffff" ${LINE}/>
      <path d="M 800 144 Q 868 124 934 152 L 934 256 Q 868 228 800 248 Z" fill="#ffffff" ${LINE}/>
      <path d="M 845 138 L 845 242 M 890 140 L 890 244 M 800 196 Q 868 176 934 204" fill="none" ${THIN}/>

      <!-- Sparkle stars -->
      <path d="M 184 184 L 198 220 L 236 226 L 198 238 L 184 274 L 170 238 L 132 226 L 170 220 Z" fill="#ffffff" ${THIN}/>

      <!-- Rear Race Spoiler -->
      <path d="M 248 416 L 182 356 L 234 344 L 316 406 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears on Car Roof -->
      <path d="M 358 318 L 328 182 L 450 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 372 294 L 354 222 L 424 264 Z" fill="#ffffff" ${THIN}/>
      <path d="M 642 318 L 672 182 L 550 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 628 294 L 646 222 L 576 264 Z" fill="#ffffff" ${THIN}/>

      <!-- Rounded Car Roof / Cabin -->
      <path d="M 294 426 C 314 284 402 246 500 246 C 598 246 686 284 706 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Windshield with Kawaii Eyes -->
      <path d="M 342 422 C 358 320 422 294 500 294 C 578 294 642 320 658 422 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="436" cy="364" rx="20" ry="26" fill="#2b2236"/>
      <circle cx="429" cy="354" r="7" fill="#ffffff"/>
      <ellipse cx="564" cy="364" rx="20" ry="26" fill="#2b2236"/>
      <circle cx="557" cy="354" r="7" fill="#ffffff"/>
      <path d="M 412 340 L 398 328 M 588 340 L 602 328" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Main Race Car Body -->
      <path d="M 206 544 C 206 456 264 416 364 416 L 636 416 C 736 416 806 456 806 544 L 806 608 C 806 632 786 644 756 644 L 256 644 C 226 644 206 632 206 608 Z" fill="#ffffff" ${LINE}/>

      <!-- Racing Stripes on Hood -->
      <path d="M 442 416 L 424 644 L 474 644 L 484 416 Z" fill="#ffffff" ${THIN}/>
      <path d="M 516 416 L 526 644 L 576 644 L 558 416 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Round Headlights -->
      <circle cx="294" cy="512" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="294" cy="512" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="706" cy="512" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="706" cy="512" r="24" fill="#ffffff" ${THIN}/>

      <!-- Cute Cat Nose, Bumper Smile & Whiskers -->
      <polygon points="480,492 520,492 500,516" fill="#ffffff" ${THIN}/>
      <path d="M 426 546 Q 500 598 574 546 Q 500 564 426 546 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 516 L 406 522 M 356 544 L 404 544 M 642 516 L 594 522 M 644 544 L 596 544" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Chunky Race Wheels with Star Hubcaps -->
      <circle cx="318" cy="642" r="72" fill="#ffffff" ${LINE}/>
      <circle cx="318" cy="642" r="38" fill="#ffffff" ${THIN}/>
      <circle cx="318" cy="642" r="14" fill="#ffffff" ${THIN}/>

      <circle cx="682" cy="642" r="72" fill="#ffffff" ${LINE}/>
      <circle cx="682" cy="642" r="38" fill="#ffffff" ${THIN}/>
      <circle cx="682" cy="642" r="14" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'gabby-mama-box',
    theme: 'gabby',
    title: 'Mama Box',
    emoji: '🎁',
    accent: '#ffe6b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating craft hearts & stars -->
      <path d="M 134 184 C 134 158 170 154 178 178 C 186 154 222 158 222 184 C 222 214 178 244 178 244 C 178 244 134 214 134 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 832 174 L 848 214 L 890 220 L 858 248 L 866 290 L 832 268 L 798 290 L 806 248 L 774 220 L 816 214 Z" fill="#ffffff" ${LINE}/>

      <!-- Craft table ground -->
      <path d="M -10 716 L 1010 716 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Arm holding Glue Bottle -->
      <path d="M 346 476 C 282 478 242 452 222 414 L 266 392 C 282 422 308 438 352 436 Z" fill="#ffffff" ${LINE}/>
      <g>
        <path d="M 192 336 L 234 336 L 213 280 Z" fill="#ffffff" ${LINE}/>
        <rect x="184" y="336" width="58" height="24" rx="8" fill="#ffffff" ${THIN}/>
        <rect x="166" y="360" width="94" height="122" rx="20" fill="#ffffff" ${LINE}/>
        <path d="M 190 412 C 190 398 210 396 213 408 C 216 396 236 398 236 412 C 236 428 213 444 213 444 C 213 444 190 428 190 412 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Right Arm holding Big Craft Heart -->
      <path d="M 654 476 C 718 478 758 452 778 414 L 734 392 C 718 422 692 438 648 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 730 392 C 730 358 776 352 786 384 C 796 352 842 358 842 392 C 842 434 786 476 786 476 C 786 476 730 434 730 392 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Cardboard Feet -->
      <rect x="406" y="662" width="66" height="64" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="528" y="662" width="66" height="64" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Tall Cardboard Craft-Box Body -->
      <rect x="348" y="408" width="304" height="268" rx="24" fill="#ffffff" ${LINE}/>

      <!-- Cozy Floral Craft Apron -->
      <path d="M 382 440 L 618 440 L 636 654 Q 584 684 544 654 Q 500 688 456 654 Q 416 684 364 654 Z" fill="#ffffff" ${LINE}/>
      <!-- Apron Straps -->
      <rect x="406" y="408" width="24" height="44" fill="#ffffff" ${THIN}/>
      <rect x="570" y="408" width="24" height="44" fill="#ffffff" ${THIN}/>
      <!-- Apron Pocket with Flower -->
      <path d="M 432 522 L 568 522 L 568 602 C 568 626 432 626 432 602 Z" fill="#ffffff" ${LINE}/>
      <circle cx="480" cy="566" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="520" cy="566" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="546" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="586" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="566" r="12" fill="#ffffff" ${THIN}/>

      <!-- Cardboard Cat Ears -->
      <path d="M 352 218 L 336 100 L 444 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 364 198 L 356 138 L 418 180 Z" fill="#ffffff" ${THIN}/>
      <path d="M 648 218 L 664 100 L 556 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 636 198 L 644 138 L 582 180 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Ribbon Bow on Head -->
      <path d="M 494 166 C 452 120 404 138 416 184 C 424 214 468 206 494 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 506 166 C 548 120 596 138 584 184 C 576 214 532 206 506 184 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="176" r="22" fill="#ffffff" ${LINE}/>

      <!-- Mama Box Head -->
      <rect x="336" y="186" width="328" height="232" rx="40" fill="#ffffff" ${LINE}/>

      <!-- Cozy Round Glasses & Warm Smiling Face -->
      <circle cx="430" cy="290" r="42" fill="#ffffff" ${LINE}/>
      <circle cx="570" cy="290" r="42" fill="#ffffff" ${LINE}/>
      <path d="M 472 290 L 528 290" fill="none" ${LINE}/>

      <ellipse cx="430" cy="290" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="424" cy="282" r="5" fill="#ffffff"/>
      <ellipse cx="570" cy="290" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="564" cy="282" r="5" fill="#ffffff"/>

      <ellipse cx="386" cy="350" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="614" cy="350" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <polygon points="484,324 516,324 500,344" fill="#ffffff" ${THIN}/>
      <path d="M 466 360 Q 500 392 534 360" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Curly pipe-cleaner whiskers -->
      <path d="M 336 310 Q 296 290 272 312 M 336 348 Q 296 368 272 346 M 664 310 Q 704 290 728 312 M 664 348 Q 704 368 728 346" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-floyd',
    theme: 'gabby',
    title: 'Floyd the Cat',
    emoji: '🐈',
    accent: '#f0e2d0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating paw prints & hearts -->
      <g>
        <ellipse cx="152" cy="212" rx="28" ry="22" fill="#ffffff" ${THIN}/>
        <circle cx="122" cy="176" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="152" cy="162" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="182" cy="176" r="12" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="848" cy="222" rx="28" ry="22" fill="#ffffff" ${THIN}/>
        <circle cx="818" cy="186" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="172" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="878" cy="186" r="12" fill="#ffffff" ${THIN}/>
      </g>
      <path d="M 464 114 C 464 90 494 86 500 106 C 506 86 536 90 536 114 C 536 142 500 166 500 166 C 500 166 464 142 464 114 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Plush Heart Pillow Cushion -->
      <path d="M 142 496 C 142 384 316 350 458 442 C 600 350 774 384 774 496 C 774 634 458 756 458 756 C 458 756 142 634 142 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 188 506 C 188 420 330 396 458 474 C 586 396 728 420 728 506 C 728 614 458 712 458 712 C 458 712 188 614 188 506 Z" fill="#ffffff" ${THIN}/>

      <!-- Curled Cozy Striped Body of Floyd -->
      <path d="M 278 468 C 242 558 296 636 446 636 C 588 636 668 574 654 480 C 640 404 548 378 462 396 C 364 416 306 408 278 468 Z" fill="#ffffff" ${LINE}/>
      <!-- Fluffy Tabby Stripes on Back -->
      <path d="M 526 396 L 516 456 L 548 460 L 564 402 Z" fill="#ffffff" ${THIN}/>
      <path d="M 588 414 L 564 472 L 594 486 L 622 434 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Striped Tail Curled Around Front -->
      <path d="M 634 522 C 682 556 660 634 568 650 C 492 664 452 624 476 592 C 496 566 544 592 580 578 C 606 568 614 542 612 522 Z" fill="#ffffff" ${LINE}/>
      <path d="M 548 588 L 564 648 M 600 572 L 634 616" fill="none" ${THIN}/>

      <!-- Tucked Cozy Front Paws -->
      <ellipse cx="348" cy="604" rx="48" ry="30" fill="#ffffff" ${LINE}/>
      <ellipse cx="446" cy="614" rx="48" ry="30" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears -->
      <path d="M 272 326 L 246 190 L 368 260 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 302 L 270 230 L 342 268 Z" fill="#ffffff" ${THIN}/>
      <path d="M 524 326 L 550 190 L 428 260 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 302 L 526 230 L 454 268 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Cat Head with Cheek Tufts -->
      <path d="M 254 368 C 232 326 258 250 398 248 C 538 250 564 326 542 368 C 562 396 544 434 510 442 C 478 474 318 474 286 442 C 252 434 234 396 254 368 Z" fill="#ffffff" ${LINE}/>

      <!-- Forehead Tabby Stripes -->
      <path d="M 366 250 L 376 294 L 392 294 L 398 248 Z" fill="#ffffff" ${THIN}/>
      <path d="M 404 248 L 410 294 L 426 294 L 434 252 Z" fill="#ffffff" ${THIN}/>

      <!-- Happy Purring Face -->
      <ellipse cx="312" cy="392" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="484" cy="392" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <path d="M 326 356 Q 350 330 374 356" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <path d="M 422 356 Q 446 330 470 356" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <polygon points="382,374 414,374 398,394" fill="#ffffff" ${THIN}/>
      <path d="M 372 410 Q 385 426 398 410 Q 411 426 424 410" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 230 372 L 278 380 M 226 402 L 276 402 M 566 372 L 518 380 M 570 402 L 520 402" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Playful Yarn Ball beside Pillow -->
      <path d="M 762 722 C 708 756 644 748 614 720" fill="none" ${LINE}/>
      <circle cx="812" cy="662" r="82" fill="#ffffff" ${LINE}/>
      <path d="M 738 628 Q 812 652 886 626 M 734 676 Q 812 706 890 676 M 776 588 Q 802 662 778 738 M 846 588 Q 824 662 848 736" fill="none" ${THIN}/>
    </svg>`
  },

  {
    id: 'gabby-bakey',
    theme: 'gabby',
    title: 'Cupcake Cousins',
    emoji: '🎂',
    accent: '#ffe0f4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating sprinkles & stars -->
      <rect x="134" y="182" width="54" height="20" rx="10" transform="rotate(-24 161 192)" fill="#ffffff" ${THIN}/>
      <rect x="816" y="186" width="54" height="20" rx="10" transform="rotate(28 843 196)" fill="#ffffff" ${THIN}/>
      <path d="M 164 344 L 176 376 L 208 382 L 176 392 L 164 424 L 152 392 L 120 382 L 152 376 Z" fill="#ffffff" ${THIN}/>
      <path d="M 840 344 L 852 376 L 884 382 L 852 392 L 840 424 L 828 392 L 796 382 L 828 376 Z" fill="#ffffff" ${THIN}/>

      <!-- Fancy Scalloped Cake Stand -->
      <path d="M 382 722 L 456 640 L 544 640 L 618 722 C 632 740 618 752 596 752 L 404 752 C 382 752 368 740 382 722 Z" fill="#ffffff" ${LINE}/>
      <path d="M 162 596 L 838 596 L 826 636 Q 774 666 726 636 Q 674 666 626 636 Q 574 666 526 636 Q 474 666 426 636 Q 374 666 326 636 Q 274 666 226 636 Q 178 666 162 636 Z" fill="#ffffff" ${LINE}/>
      <rect x="150" y="576" width="700" height="32" rx="16" fill="#ffffff" ${LINE}/>

      <!-- TOP CUPCAKE COUSIN (with big cherry on top!) -->
      <g>
        <!-- Wrapper -->
        <path d="M 412 316 L 588 316 L 566 414 Q 500 428 434 414 Z" fill="#ffffff" ${LINE}/>
        <path d="M 456 316 L 466 418 M 500 316 L 500 420 M 544 316 L 534 418" fill="none" ${THIN}/>
        <!-- Cat Ears -->
        <path d="M 424 224 L 406 154 L 468 192 Z" fill="#ffffff" ${LINE}/>
        <path d="M 576 224 L 594 154 L 532 192 Z" fill="#ffffff" ${LINE}/>
        <!-- Frosting Head -->
        <path d="M 402 282 C 382 272 386 232 414 224 C 422 184 460 168 500 168 C 540 168 578 184 586 224 C 614 232 618 272 598 282 C 612 308 594 334 558 326 C 528 338 472 338 442 326 C 406 334 388 308 402 282 Z" fill="#ffffff" ${LINE}/>
        <!-- Big Cherry on Top -->
        <path d="M 500 116 Q 518 82 548 86" fill="none" ${LINE}/>
        <circle cx="500" cy="140" r="34" fill="#ffffff" ${LINE}/>
        <!-- Face -->
        <circle cx="464" cy="256" r="12" fill="#2b2236"/>
        <circle cx="460" cy="251" r="4" fill="#ffffff"/>
        <circle cx="536" cy="256" r="12" fill="#2b2236"/>
        <circle cx="532" cy="251" r="4" fill="#ffffff"/>
        <ellipse cx="436" cy="278" rx="14" ry="9" fill="#ffffff" ${THIN}/>
        <ellipse cx="564" cy="278" rx="14" ry="9" fill="#ffffff" ${THIN}/>
        <path d="M 484 282 Q 492 294 500 282 Q 508 294 516 282" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- LEFT CUPCAKE COUSIN (with cute bow!) -->
      <g>
        <!-- Wrapper -->
        <path d="M 244 474 L 456 474 L 428 578 L 272 578 Z" fill="#ffffff" ${LINE}/>
        <path d="M 294 474 L 308 578 M 350 474 L 350 578 M 406 474 L 392 578" fill="none" ${THIN}/>
        <!-- Cat Ears -->
        <path d="M 262 372 L 244 294 L 316 336 Z" fill="#ffffff" ${LINE}/>
        <path d="M 438 372 L 456 294 L 384 336 Z" fill="#ffffff" ${LINE}/>
        <!-- Frosting Head -->
        <path d="M 238 438 C 216 426 220 380 250 370 C 260 326 306 310 350 310 C 394 310 440 326 450 370 C 480 380 484 426 462 438 C 476 468 458 492 418 486 C 384 498 316 498 282 486 C 242 492 224 468 238 438 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Bow on top -->
        <path d="M 344 306 C 314 276 282 288 292 318 C 298 338 328 332 344 318 Z" fill="#ffffff" ${THIN}/>
        <path d="M 356 306 C 386 276 418 288 408 318 C 402 338 372 332 356 318 Z" fill="#ffffff" ${THIN}/>
        <circle cx="350" cy="312" r="14" fill="#ffffff" ${THIN}/>
        <!-- Face -->
        <circle cx="310" cy="408" r="14" fill="#2b2236"/>
        <circle cx="305" cy="402" r="5" fill="#ffffff"/>
        <circle cx="390" cy="408" r="14" fill="#2b2236"/>
        <circle cx="385" cy="402" r="5" fill="#ffffff"/>
        <ellipse cx="278" cy="434" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <ellipse cx="422" cy="434" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <path d="M 332 438 Q 341 452 350 438 Q 359 452 368 438" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- RIGHT CUPCAKE COUSIN (with star sprinkle!) -->
      <g>
        <!-- Wrapper -->
        <path d="M 544 474 L 756 474 L 728 578 L 572 578 Z" fill="#ffffff" ${LINE}/>
        <path d="M 594 474 L 608 578 M 650 474 L 650 578 M 706 474 L 692 578" fill="none" ${THIN}/>
        <!-- Cat Ears -->
        <path d="M 562 372 L 544 294 L 616 336 Z" fill="#ffffff" ${LINE}/>
        <path d="M 738 372 L 756 294 L 684 336 Z" fill="#ffffff" ${LINE}/>
        <!-- Frosting Head -->
        <path d="M 538 438 C 516 426 520 380 550 370 C 560 326 606 310 650 310 C 694 310 740 326 750 370 C 780 380 784 426 762 438 C 776 468 758 492 718 486 C 684 498 616 498 582 486 C 542 492 524 468 538 438 Z" fill="#ffffff" ${LINE}/>
        <!-- Star Topper -->
        <path d="M 650 264 L 660 294 L 690 298 L 666 316 L 674 346 L 650 330 L 626 346 L 634 316 L 610 298 L 640 294 Z" fill="#ffffff" ${THIN}/>
        <!-- Face -->
        <circle cx="610" cy="408" r="14" fill="#2b2236"/>
        <circle cx="605" cy="402" r="5" fill="#ffffff"/>
        <circle cx="690" cy="408" r="14" fill="#2b2236"/>
        <circle cx="685" cy="402" r="5" fill="#ffffff"/>
        <ellipse cx="578" cy="434" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <ellipse cx="722" cy="434" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <path d="M 632 438 Q 641 452 650 438 Q 659 452 668 438" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>
    </svg>`
  },

  {
    id: 'gabby-djcomet',
    theme: 'gabby',
    title: 'DJ Comet',
    emoji: '🚀',
    accent: '#c8d9ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ringed Planet Saturn on Right -->
      <path d="M 684 268 C 668 232 758 176 854 156 C 918 142 952 156 938 188" fill="none" ${LINE}/>
      <circle cx="812" cy="216" r="76" fill="#ffffff" ${LINE}/>
      <path d="M 744 188 Q 812 204 880 184" fill="none" ${THIN}/>
      <path d="M 678 264 C 708 294 824 274 904 228 C 942 206 956 176 938 164 C 946 184 912 212 856 238 C 782 270 704 278 678 264 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Music Notes & Space Stars -->
      <g>
        <path d="M 142 292 L 142 174 L 214 156 L 214 190 L 168 202 L 168 292 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="136" cy="298" rx="30" ry="22" transform="rotate(-18 136 298)" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 808 558 L 808 446 L 878 466 L 878 498 L 834 486 L 834 558 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="802" cy="564" rx="30" ry="22" transform="rotate(-18 802 564)" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 156 544 L 170 580 L 208 586 L 170 598 L 156 634 L 142 598 L 104 586 L 142 580 Z" fill="#ffffff" ${THIN}/>
      <path d="M 762 674 L 774 704 L 806 710 L 774 720 L 762 750 L 750 720 L 718 710 L 750 704 Z" fill="#ffffff" ${THIN}/>

      <!-- Space Cat Tail -->
      <path d="M 332 596 C 254 612 194 562 206 498 C 216 452 262 454 266 488 C 268 514 244 522 252 544 C 260 564 294 568 336 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Space Boots -->
      <path d="M 372 604 L 352 698 C 348 726 426 734 434 704 L 448 612 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 678 L 438 686" fill="none" ${THIN}/>
      <path d="M 504 608 L 524 702 C 532 732 610 722 602 692 L 580 600 Z" fill="#ffffff" ${LINE}/>
      <path d="M 518 682 L 598 672" fill="none" ${THIN}/>

      <!-- Floating Arms -->
      <path d="M 346 462 C 276 440 230 398 206 348 C 192 316 232 294 256 324 C 284 358 314 394 366 416 Z" fill="#ffffff" ${LINE}/>
      <path d="M 594 462 C 660 444 704 410 732 362 C 748 332 710 308 684 338 C 656 370 626 398 574 416 Z" fill="#ffffff" ${LINE}/>

      <!-- Space DJ Suit Body -->
      <path d="M 352 414 L 588 414 L 606 612 Q 470 644 334 612 Z" fill="#ffffff" ${LINE}/>
      <!-- Cosmic Belt & Star Chest Emblem -->
      <rect x="342" y="544" width="256" height="34" rx="12" fill="#ffffff" ${THIN}/>
      <path d="M 470 436 L 482 470 L 518 474 L 490 496 L 498 530 L 470 510 L 442 530 L 450 496 L 422 474 L 458 470 Z" fill="#ffffff" ${THIN}/>

      <!-- Space Headphones Arch -->
      <path d="M 294 282 C 292 106 648 106 646 282 L 612 282 C 612 148 328 148 328 282 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears -->
      <path d="M 336 244 L 310 124 L 418 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 348 222 L 332 162 L 394 198 Z" fill="#ffffff" ${THIN}/>
      <path d="M 604 244 L 630 124 L 522 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 592 222 L 608 162 L 546 198 Z" fill="#ffffff" ${THIN}/>

      <!-- DJ Comet Head -->
      <ellipse cx="470" cy="300" rx="154" ry="126" fill="#ffffff" ${LINE}/>

      <!-- Space Headphone Ear Cups with Antenna -->
      <path d="M 294 244 L 262 190" fill="none" ${THIN}/>
      <circle cx="256" cy="180" r="14" fill="#ffffff" ${THIN}/>
      <rect x="276" y="242" width="54" height="106" rx="24" fill="#ffffff" ${LINE}/>
      <rect x="610" y="242" width="54" height="106" rx="24" fill="#ffffff" ${LINE}/>

      <!-- Iconic Star-Shaped Visor Shades -->
      <path d="M 404 226 L 422 268 L 468 274 L 434 304 L 444 348 L 404 324 L 364 348 L 374 304 L 340 274 L 386 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 226 L 554 268 L 600 274 L 566 304 L 576 348 L 536 324 L 496 348 L 506 304 L 472 274 L 518 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 456 286 L 484 286" fill="none" ${LINE}/>

      <!-- Cool Smile, Nose & Whiskers -->
      <polygon points="454,344 486,344 470,362" fill="#ffffff" ${THIN}/>
      <path d="M 426 376 Q 470 412 514 376 Z" fill="#ffffff" ${THIN}/>
      <path d="M 314 334 L 358 342 M 310 362 L 356 362 M 626 334 L 582 342 M 630 362 L 584 362" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-kico',
    theme: 'gabby',
    title: 'Kico the KittyCorn',
    emoji: '🦄',
    accent: '#f6d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Sparkles -->
      <path d="M 142 192 C 142 164 180 160 188 184 C 196 160 234 164 234 192 C 234 224 188 256 188 256 C 188 256 142 224 142 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 184 C 786 160 818 156 824 176 C 830 156 862 160 862 184 C 862 210 824 236 824 236 C 824 236 786 210 786 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 164 388 L 176 420 L 210 426 L 176 436 L 164 468 L 152 436 L 118 426 L 152 420 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 326 L 864 358 L 898 364 L 864 374 L 852 406 L 840 374 L 806 364 L 840 358 Z" fill="#ffffff" ${THIN}/>

      <!-- Puffy Cloud Platform -->
      <path d="M 152 722 C 110 722 98 664 142 648 C 144 598 214 574 264 606 C 314 562 418 574 446 624 C 506 588 614 590 658 634 C 712 586 814 596 832 652 C 874 662 878 722 830 726 L 168 726 Z" fill="#ffffff" ${LINE}/>

      <!-- Multi-layered Rainbow Puff Tail -->
      <path d="M 606 498 C 676 458 764 472 782 536 C 796 586 746 646 688 648 C 696 606 680 562 642 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 620 518 C 676 496 734 514 742 562 C 748 598 720 634 684 646 C 670 618 660 584 622 554 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Wings -->
      <path d="M 488 452 C 516 346 630 302 686 352 C 716 378 696 424 648 434 C 674 456 650 494 602 490 C 612 518 574 538 532 516 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Legs -->
      <path d="M 358 556 L 346 654 C 344 674 398 674 400 654 L 408 564 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 556 L 568 654 C 570 674 624 674 622 654 L 606 556 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Kitten-Unicorn Body -->
      <path d="M 346 442 C 322 508 338 588 408 608 C 474 626 558 626 610 594 C 656 566 664 494 624 456 C 584 418 494 424 412 418 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Legs -->
      <path d="M 404 562 L 398 672 C 398 692 452 692 454 672 L 458 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 562 L 516 672 C 516 692 570 692 568 672 L 560 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Heart Hip Patch -->
      <path d="M 558 518 C 558 502 582 498 588 512 C 594 498 618 502 618 518 C 618 538 588 558 588 558 C 588 558 558 538 558 518 Z" fill="#ffffff" ${THIN}/>

      <!-- Spiraled Unicorn Horn -->
      <path d="M 366 206 L 394 68 L 434 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 384 122 L 414 134 M 374 164 L 424 176" fill="none" ${THIN}/>

      <!-- Pointy Cat Ears -->
      <path d="M 272 288 L 244 160 L 356 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 264 L 268 196 L 334 232 Z" fill="#ffffff" ${THIN}/>
      <path d="M 520 288 L 548 160 L 436 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 264 L 524 196 L 458 232 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Kawaii KittyCorn Head -->
      <ellipse cx="396" cy="322" rx="146" ry="122" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Forelock Tuft -->
      <path d="M 352 204 C 378 188 430 198 446 238 C 414 252 372 246 352 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Adorable Face & Whiskers -->
      <ellipse cx="308" cy="356" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="484" cy="356" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="344" cy="320" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="338" cy="312" r="6" fill="#ffffff"/>
      <ellipse cx="448" cy="320" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="442" cy="312" r="6" fill="#ffffff"/>
      <path d="M 324 302 L 310 292 M 468 302 L 482 292" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <polygon points="380,346 412,346 396,366" fill="#ffffff" ${THIN}/>
      <path d="M 368 380 Q 382 396 396 380 Q 410 396 424 380" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 232 330 L 278 338 M 228 360 L 276 360 M 560 330 L 514 338 M 564 360 L 516 360" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gabby-hamsterkitties',
    theme: 'gabby',
    title: 'Hamster Kitties',
    emoji: '🐹',
    accent: '#fff0c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Sparkles -->
      <path d="M 150 184 C 150 160 182 156 188 176 C 194 156 226 160 226 184 C 226 210 188 236 188 236 C 188 236 150 210 150 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 812 164 L 826 200 L 864 206 L 826 218 L 812 254 L 798 218 L 760 206 L 798 200 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy Floor Surface -->
      <path d="M -10 688 Q 500 652 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Cheese Wedge on Left -->
      <g>
        <path d="M 78 610 L 214 562 L 246 626 L 78 626 Z" fill="#ffffff" ${LINE}/>
        <rect x="78" y="626" width="168" height="92" rx="12" fill="#ffffff" ${LINE}/>
        <circle cx="122" cy="662" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="176" cy="686" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="212" cy="654" r="12" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Plump Strawberries on Right -->
      <g>
        <path d="M 776 616 C 756 648 776 724 830 724 C 884 724 904 648 884 616 C 864 588 796 588 776 616 Z" fill="#ffffff" ${LINE}/>
        <path d="M 782 606 Q 806 624 830 600 Q 854 624 878 606 L 854 574 L 830 588 L 806 574 Z" fill="#ffffff" ${LINE}/>
        <circle cx="806" cy="656" r="6" fill="#2b2236"/>
        <circle cx="854" cy="656" r="6" fill="#2b2236"/>
        <circle cx="830" cy="690" r="6" fill="#2b2236"/>
      </g>

      <!-- BOTTOM LEFT HAMSTER KITTY -->
      <g>
        <!-- Tiny Cat Ears -->
        <path d="M 278 446 L 262 372 L 332 414 Z" fill="#ffffff" ${LINE}/>
        <path d="M 454 446 L 470 372 L 400 414 Z" fill="#ffffff" ${LINE}/>
        <!-- Chubby Egg Body -->
        <ellipse cx="366" cy="566" rx="134" ry="148" fill="#ffffff" ${LINE}/>
        <!-- Belly Patch -->
        <ellipse cx="366" cy="620" rx="76" ry="72" fill="#ffffff" ${THIN}/>
        <!-- Tiny Paws -->
        <ellipse cx="294" cy="596" rx="28" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="438" cy="596" rx="28" ry="20" fill="#ffffff" ${THIN}/>
        <!-- Face -->
        <ellipse cx="294" cy="530" rx="20" ry="13" fill="#ffffff" ${THIN}/>
        <ellipse cx="438" cy="530" rx="20" ry="13" fill="#ffffff" ${THIN}/>
        <circle cx="322" cy="500" r="15" fill="#2b2236"/>
        <circle cx="317" cy="494" r="5" fill="#ffffff"/>
        <circle cx="410" cy="500" r="15" fill="#2b2236"/>
        <circle cx="405" cy="494" r="5" fill="#ffffff"/>
        <polygon points="354,518 378,518 366,534" fill="#ffffff" ${THIN}/>
        <path d="M 344 544 Q 355 558 366 544 Q 377 558 388 544" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- BOTTOM RIGHT HAMSTER KITTY -->
      <g>
        <!-- Tiny Cat Ears -->
        <path d="M 546 446 L 530 372 L 600 414 Z" fill="#ffffff" ${LINE}/>
        <path d="M 722 446 L 738 372 L 668 414 Z" fill="#ffffff" ${LINE}/>
        <!-- Chubby Egg Body -->
        <ellipse cx="634" cy="566" rx="134" ry="148" fill="#ffffff" ${LINE}/>
        <!-- Belly Patch -->
        <ellipse cx="634" cy="620" rx="76" ry="72" fill="#ffffff" ${THIN}/>
        <!-- Tiny Paws -->
        <ellipse cx="562" cy="596" rx="28" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="706" cy="596" rx="28" ry="20" fill="#ffffff" ${THIN}/>
        <!-- Cute Tiny Bow by Ear -->
        <path d="M 690 426 C 674 402 648 410 656 432 Z" fill="#ffffff" ${THIN}/>
        <path d="M 704 426 C 722 402 746 410 736 432 Z" fill="#ffffff" ${THIN}/>
        <circle cx="697" cy="428" r="10" fill="#ffffff" ${THIN}/>
        <!-- Face -->
        <ellipse cx="562" cy="530" rx="20" ry="13" fill="#ffffff" ${THIN}/>
        <ellipse cx="706" cy="530" rx="20" ry="13" fill="#ffffff" ${THIN}/>
        <circle cx="590" cy="500" r="15" fill="#2b2236"/>
        <circle cx="585" cy="494" r="5" fill="#ffffff"/>
        <circle cx="678" cy="500" r="15" fill="#2b2236"/>
        <circle cx="673" cy="494" r="5" fill="#ffffff"/>
        <polygon points="622,518 646,518 634,534" fill="#ffffff" ${THIN}/>
        <path d="M 612 544 Q 623 558 634 544 Q 645 558 656 544" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- TOP HAMSTER KITTY (stacked happily in center!) -->
      <g>
        <!-- Tiny Cat Ears -->
        <path d="M 412 204 L 396 126 L 466 170 Z" fill="#ffffff" ${LINE}/>
        <path d="M 588 204 L 604 126 L 534 170 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Top Bow -->
        <path d="M 494 166 C 460 132 426 146 436 178 C 444 202 476 196 494 180 Z" fill="#ffffff" ${LINE}/>
        <path d="M 506 166 C 540 132 574 146 564 178 C 556 202 524 196 506 180 Z" fill="#ffffff" ${LINE}/>
        <circle cx="500" cy="174" r="18" fill="#ffffff" ${LINE}/>
        <!-- Chubby Egg Body -->
        <ellipse cx="500" cy="318" rx="134" ry="142" fill="#ffffff" ${LINE}/>
        <!-- Belly Patch -->
        <ellipse cx="500" cy="374" rx="74" ry="66" fill="#ffffff" ${THIN}/>
        <!-- Tiny Paws -->
        <ellipse cx="428" cy="356" rx="28" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="572" cy="356" rx="28" ry="20" fill="#ffffff" ${THIN}/>
        <!-- Face -->
        <ellipse cx="428" cy="292" rx="20" ry="13" fill="#ffffff" ${THIN}/>
        <ellipse cx="572" cy="292" rx="20" ry="13" fill="#ffffff" ${THIN}/>
        <circle cx="456" cy="264" r="15" fill="#2b2236"/>
        <circle cx="451" cy="258" r="5" fill="#ffffff"/>
        <circle cx="544" cy="264" r="15" fill="#2b2236"/>
        <circle cx="539" cy="258" r="5" fill="#ffffff"/>
        <polygon points="488,282 512,282 500,298" fill="#ffffff" ${THIN}/>
        <path d="M 478 308 Q 489 322 500 308 Q 511 322 522 308" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>
    </svg>`
  },

  {
    id: 'gabby-catbox-delivery',
    theme: 'gabby',
    title: 'Meow-Mail Delivery',
    emoji: '📬',
    accent: '#ffd0e6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Popping Confetti Stars, Hearts & Ribbons -->
      <path d="M 182 152 L 198 194 L 242 200 L 208 228 L 218 272 L 182 248 L 146 272 L 156 228 L 122 200 L 166 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 818 148 L 834 190 L 878 196 L 844 224 L 854 268 L 818 244 L 782 268 L 792 224 L 758 196 L 802 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 122 356 C 122 332 154 328 160 348 C 166 328 198 332 198 356 C 198 382 160 408 160 408 C 160 408 122 382 122 356 Z" fill="#ffffff" ${LINE}/>
      <path d="M 804 352 C 804 328 836 324 842 344 C 848 324 880 328 880 352 C 880 378 842 404 842 404 C 842 404 804 378 804 352 Z" fill="#ffffff" ${LINE}/>

      <!-- Coiled Party Streamers -->
      <path d="M 272 240 C 242 276 296 312 272 354" fill="none" ${LINE}/>
      <path d="M 728 240 C 758 276 704 312 728 354" fill="none" ${LINE}/>
      <circle cx="298" cy="158" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="702" cy="158" r="22" fill="#ffffff" ${THIN}/>

      <!-- Ground shadow -->
      <ellipse cx="500" cy="734" rx="280" ry="34" fill="#ffffff" ${LINE}/>

      <!-- Back Open Lid Flap with Pointy Cat Ears -->
      <path d="M 328 264 L 308 146 L 418 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 340 242 L 328 182 L 392 224 Z" fill="#ffffff" ${THIN}/>
      <path d="M 672 264 L 692 146 L 582 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 660 242 L 672 182 L 608 224 Z" fill="#ffffff" ${THIN}/>
      <path d="M 316 426 L 342 222 L 658 222 L 684 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Cat-Ear Envelope popping out of the box! -->
      <g>
        <path d="M 412 246 L 396 178 L 458 224 Z" fill="#ffffff" ${LINE}/>
        <path d="M 588 246 L 604 178 L 542 224 Z" fill="#ffffff" ${LINE}/>
        <rect x="386" y="230" width="228" height="172" rx="18" fill="#ffffff" ${LINE}/>
        <path d="M 386 242 L 500 330 L 614 242" fill="none" ${LINE}/>
        <!-- Heart Wax Seal -->
        <path d="M 472 316 C 472 298 496 294 500 310 C 504 294 528 298 528 316 C 528 338 500 356 500 356 C 500 356 472 338 472 316 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Left & Right Open Box Flaps -->
      <path d="M 300 426 L 204 374 L 236 474 L 300 502 Z" fill="#ffffff" ${LINE}/>
      <path d="M 700 426 L 796 374 L 764 474 L 700 502 Z" fill="#ffffff" ${LINE}/>

      <!-- Main Delivery Box Front -->
      <rect x="300" y="426" width="400" height="302" rx="24" fill="#ffffff" ${LINE}/>

      <!-- Wrapping Ribbon Band -->
      <rect x="300" y="616" width="400" height="44" fill="#ffffff" ${THIN}/>

      <!-- Cute Cat Face on the Parcel Box -->
      <ellipse cx="400" cy="548" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="600" cy="548" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="436" cy="508" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="430" cy="500" r="6" fill="#ffffff"/>
      <ellipse cx="564" cy="508" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="558" cy="500" r="6" fill="#ffffff"/>
      <polygon points="482,534 518,534 500,554" fill="#ffffff" ${THIN}/>
      <path d="M 468 568 Q 484 586 500 568 Q 516 586 532 568" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 332 518 L 382 526 M 330 548 L 380 548 M 668 518 L 618 526 M 670 548 L 620 548" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Ribbon Bow on Bottom Band -->
      <path d="M 492 636 C 446 594 396 610 410 656 C 420 686 466 676 492 652 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 636 C 554 594 604 610 590 656 C 580 686 534 676 508 652 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="642" r="24" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'gabby-craft-room',
    theme: 'gabby',
    title: 'Craft Room Party',
    emoji: '🎨',
    accent: '#d6f0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Rainbow Party Banner Strung Across Top -->
      <path d="M 40 96 Q 500 206 960 96" fill="none" ${LINE}/>
      <polygon points="104,114 210,136 144,230" fill="#ffffff" ${LINE}/>
      <polygon points="222,138 334,154 274,252" fill="#ffffff" ${LINE}/>
      <polygon points="348,156 466,164 408,266" fill="#ffffff" ${LINE}/>
      <polygon points="534,164 652,156 592,266" fill="#ffffff" ${LINE}/>
      <polygon points="666,154 778,138 726,252" fill="#ffffff" ${LINE}/>
      <polygon points="790,136 896,114 856,230" fill="#ffffff" ${LINE}/>

      <!-- Glitter Stars floating above table -->
      <path d="M 500 218 L 514 252 L 550 258 L 514 268 L 500 302 L 486 268 L 450 258 L 486 252 Z" fill="#ffffff" ${THIN}/>
      <path d="M 118 308 L 128 336 L 158 342 L 128 350 L 118 378 L 108 350 L 78 342 L 108 336 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 304 L 894 332 L 924 338 L 894 346 L 884 374 L 874 346 L 844 338 L 874 332 Z" fill="#ffffff" ${THIN}/>

      <!-- Craft Table with Scalloped Tablecloth -->
      <rect x="44" y="612" width="912" height="156" rx="18" fill="#ffffff" ${LINE}/>
      <path d="M 44 612 L 956 612 L 956 664 Q 904 704 854 664 Q 802 704 752 664 Q 700 704 650 664 Q 598 704 548 664 Q 498 704 448 664 Q 396 704 346 664 Q 294 704 244 664 Q 192 704 142 664 Q 92 704 44 664 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Artist Paint Palette on Left -->
      <g>
        <!-- Paintbrushes behind palette -->
        <path d="M 152 464 L 184 356 L 210 364 L 178 472 Z" fill="#ffffff" ${LINE}/>
        <path d="M 184 356 C 176 322 204 294 226 306 C 234 334 222 356 210 364 Z" fill="#ffffff" ${LINE}/>
        <!-- Palette body -->
        <path d="M 102 536 C 90 444 172 374 276 382 C 364 388 416 446 404 514 C 394 568 338 564 328 592 C 318 622 252 636 186 620 C 128 606 108 576 102 536 Z" fill="#ffffff" ${LINE}/>
        <!-- 5 Chunky Paint Blobs & Thumb Hole -->
        <circle cx="176" cy="462" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="256" cy="432" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="336" cy="462" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="348" cy="534" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="546" r="26" fill="#ffffff" ${THIN}/>
        <ellipse cx="254" cy="576" rx="28" ry="20" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Craft Paper Cat-Ear Headband in Center -->
      <g>
        <path d="M 412 486 L 392 384 L 478 446 Z" fill="#ffffff" ${LINE}/>
        <path d="M 424 468 L 414 416 L 460 450 Z" fill="#ffffff" ${THIN}/>
        <path d="M 596 486 L 616 384 L 530 446 Z" fill="#ffffff" ${LINE}/>
        <path d="M 584 468 L 594 416 L 548 450 Z" fill="#ffffff" ${THIN}/>
        <path d="M 404 596 C 396 422 612 422 604 596 L 570 596 C 574 464 434 464 438 596 Z" fill="#ffffff" ${LINE}/>
        <!-- Paper Heart Cutout inside -->
        <path d="M 466 552 C 466 530 496 526 504 546 C 512 526 542 530 542 552 C 542 578 504 604 504 604 C 504 604 466 578 466 552 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Striped Crayon Jar with 4 Chunky Crayons on Right -->
      <g>
        <!-- 4 Crayons sticking out -->
        <path d="M 692 448 L 672 346 L 692 302 L 716 340 L 732 448 Z" fill="#ffffff" ${LINE}/>
        <path d="M 672 346 L 716 340 M 680 388 L 722 382" fill="none" ${THIN}/>

        <path d="M 738 448 L 736 332 L 758 286 L 780 332 L 778 448 Z" fill="#ffffff" ${LINE}/>
        <path d="M 736 332 L 780 332 M 737 376 L 779 376" fill="none" ${THIN}/>

        <path d="M 784 448 L 798 338 L 824 298 L 842 344 L 824 448 Z" fill="#ffffff" ${LINE}/>
        <path d="M 798 338 L 842 344 M 792 382 L 834 388" fill="none" ${THIN}/>

        <!-- Mason Jar Body -->
        <rect x="668" y="446" width="184" height="172" rx="28" fill="#ffffff" ${LINE}/>
        <rect x="656" y="426" width="208" height="32" rx="14" fill="#ffffff" ${LINE}/>
        <!-- Cute Star Label on Jar -->
        <path d="M 760 486 L 774 522 L 812 526 L 782 550 L 792 586 L 760 566 L 728 586 L 738 550 L 708 526 L 746 522 Z" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'gabby-garden-picnic',
    theme: 'gabby',
    title: 'Fairy Tail Garden',
    emoji: '🌷',
    accent: '#d0f8d8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Rolling Magical Fairy Garden Hills -->
      <path d="M -10 618 Q 250 562 500 606 Q 750 650 1010 596 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 698 Q 300 662 600 704 Q 820 734 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Two Fluttering Butterflies in Sky -->
      <g>
        <path d="M 278 188 C 234 128 164 146 184 202 C 194 230 236 226 272 206 Z" fill="#ffffff" ${LINE}/>
        <path d="M 274 210 C 228 220 202 264 236 276 C 262 286 280 252 280 222 Z" fill="#ffffff" ${LINE}/>
        <path d="M 294 188 C 338 128 408 146 388 202 C 378 230 336 226 300 206 Z" fill="#ffffff" ${LINE}/>
        <path d="M 298 210 C 344 220 370 264 336 276 C 310 286 292 252 292 222 Z" fill="#ffffff" ${LINE}/>
        <rect x="274" y="168" width="24" height="84" rx="12" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 728 176 C 688 122 624 138 642 188 C 652 214 690 210 722 192 Z" fill="#ffffff" ${LINE}/>
        <path d="M 724 196 C 682 204 660 244 690 256 C 714 264 730 234 730 208 Z" fill="#ffffff" ${LINE}/>
        <path d="M 744 176 C 784 122 848 138 830 188 C 820 214 782 210 750 192 Z" fill="#ffffff" ${LINE}/>
        <path d="M 748 196 C 790 204 812 244 782 256 C 758 264 742 234 742 208 Z" fill="#ffffff" ${LINE}/>
        <rect x="726" y="158" width="20" height="76" rx="10" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Giant Blooming Flowers Framing Left & Right -->
      <g>
        <path d="M 136 420 Q 112 560 142 708" fill="none" ${LINE}/>
        <path d="M 132 586 C 76 566 64 514 114 518 C 138 520 144 556 132 586 Z" fill="#ffffff" ${LINE}/>
        <circle cx="92" cy="396" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="180" cy="396" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="136" cy="352" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="136" cy="440" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="136" cy="396" r="34" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 864 420 Q 888 560 858 708" fill="none" ${LINE}/>
        <path d="M 868 586 C 924 566 936 514 886 518 C 862 520 856 556 868 586 Z" fill="#ffffff" ${LINE}/>
        <circle cx="820" cy="396" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="908" cy="396" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="864" cy="352" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="864" cy="440" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="864" cy="396" r="34" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Two Cute Mini Mushroom Stools -->
      <g>
        <path d="M 244 714 L 252 636 L 306 636 L 314 714 Z" fill="#ffffff" ${LINE}/>
        <path d="M 206 644 C 206 584 352 584 352 644 Z" fill="#ffffff" ${LINE}/>
        <circle cx="252" cy="616" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="306" cy="618" r="12" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 686 714 L 694 636 L 748 636 L 756 714 Z" fill="#ffffff" ${LINE}/>
        <path d="M 648 644 C 648 584 794 584 794 644 Z" fill="#ffffff" ${LINE}/>
        <circle cx="694" cy="618" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="748" cy="616" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Center Spotted Mushroom Tea Table -->
      <path d="M 432 722 L 452 544 L 548 544 L 568 722 Q 500 742 432 722 Z" fill="#ffffff" ${LINE}/>
      <path d="M 294 522 C 294 434 706 434 706 522 C 706 558 636 574 500 574 C 364 574 294 558 294 522 Z" fill="#ffffff" ${LINE}/>
      <circle cx="364" cy="524" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="534" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="636" cy="524" r="24" fill="#ffffff" ${THIN}/>

      <!-- Adorable Cat-Eared Teapot on Table -->
      <g>
        <!-- Spout & Handle -->
        <path d="M 412 406 C 362 396 346 356 326 358 C 316 378 336 426 408 446 Z" fill="#ffffff" ${LINE}/>
        <path d="M 588 366 C 642 354 654 434 588 448 L 584 424 C 618 416 614 382 586 388 Z" fill="#ffffff" ${LINE}/>
        <!-- Teapot Body -->
        <ellipse cx="500" cy="408" rx="96" ry="82" fill="#ffffff" ${LINE}/>
        <!-- Lid with Cat Ears -->
        <path d="M 442 332 L 432 278 L 480 314 Z" fill="#ffffff" ${LINE}/>
        <path d="M 558 332 L 568 278 L 520 314 Z" fill="#ffffff" ${LINE}/>
        <path d="M 424 342 C 438 302 562 302 576 342 Z" fill="#ffffff" ${LINE}/>
        <circle cx="500" cy="296" r="16" fill="#ffffff" ${LINE}/>
        <!-- Smiling Cat Face on Teapot -->
        <circle cx="464" cy="396" r="12" fill="#2b2236"/>
        <circle cx="460" cy="391" r="4" fill="#ffffff"/>
        <circle cx="536" cy="396" r="12" fill="#2b2236"/>
        <circle cx="532" cy="391" r="4" fill="#ffffff"/>
        <ellipse cx="436" cy="422" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <ellipse cx="564" cy="422" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <polygon points="488,414 512,414 500,428" fill="#ffffff" ${THIN}/>
        <path d="M 480 436 Q 490 448 500 436 Q 510 448 520 436" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Two Cute Teacups on Table -->
      <g>
        <path d="M 332 456 C 310 456 310 486 334 486" fill="none" ${THIN}/>
        <path d="M 332 444 L 398 444 L 390 492 C 386 504 344 504 340 492 Z" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 668 456 C 690 456 690 486 666 486" fill="none" ${THIN}/>
        <path d="M 602 444 L 668 444 L 660 492 C 656 504 614 504 610 492 Z" fill="#ffffff" ${LINE}/>
      </g>
    </svg>`
  }
];
