// Hand-crafted SVG coloring pages (1000x800) for the Fairytale theme
// Crisp closed shapes and painter-order occlusion for leak-free tap-to-fill coloring

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const FAIRYTALE_PAGES = [
  {
    id: 'unicorn',
    theme: 'fairytale',
    title: 'Magic Unicorn',
    emoji: '🦄',
    accent: '#ffc4e8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Rainbow stripes in background -->
      <path d="M 90 520 A 410 410 0 0 1 910 520 L 855 520 A 355 355 0 0 0 145 520 Z" fill="#ffffff" ${LINE}/>
      <path d="M 145 520 A 355 355 0 0 1 855 520 L 800 520 A 300 300 0 0 0 200 520 Z" fill="#ffffff" ${LINE}/>
      <path d="M 200 520 A 300 300 0 0 1 800 520 L 745 520 A 245 245 0 0 0 255 520 Z" fill="#ffffff" ${LINE}/>
      <path d="M 255 520 A 245 245 0 0 1 745 520 L 690 520 A 190 190 0 0 0 310 520 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy clouds at rainbow ends -->
      <path d="M 62 560 C 42 560 35 525 60 512 C 55 480 95 460 125 478 C 145 452 198 462 204 494 C 232 496 244 532 224 552 C 216 560 196 560 180 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 776 560 C 756 560 748 528 770 514 C 768 480 808 460 838 478 C 862 452 914 462 920 496 C 950 500 960 538 936 556 C 926 560 906 560 886 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Rolling meadow ground -->
      <path d="M -10 660 Q 250 610 500 645 Q 760 680 1010 635 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sparkle stars in sky -->
      <path d="M 150 140 L 164 176 L 202 180 L 172 204 L 182 242 L 150 220 L 118 242 L 128 204 L 98 180 L 136 176 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 150 L 866 186 L 904 190 L 874 214 L 884 252 L 852 230 L 820 252 L 830 214 L 800 190 L 838 186 Z" fill="#ffffff" ${THIN}/>
      <path d="M 790 315 L 800 340 L 826 346 L 800 356 L 790 382 L 780 356 L 754 346 L 780 340 Z" fill="#ffffff" ${THIN}/>

      <!-- Flowing multi-stripe tail -->
      <path d="M 615 470 C 685 450 755 485 758 552 C 760 600 725 638 690 646 C 698 612 695 572 674 550 C 655 530 632 528 612 525 Z" fill="#ffffff" ${LINE}/>
      <path d="M 618 492 C 674 484 722 515 724 568 C 725 604 705 630 682 644 C 668 625 660 598 652 572 C 642 544 624 532 608 526 Z" fill="#ffffff" ${LINE}/>

      <!-- Back legs -->
      <path d="M 380 548 L 368 688 C 366 704 378 712 396 712 L 414 712 C 428 712 436 702 434 686 L 430 554 Z" fill="#ffffff" ${LINE}/>
      <path d="M 370 676 L 433 676 L 434 688 C 436 702 428 712 414 712 L 396 712 C 378 712 366 704 368 688 Z" fill="#ffffff" ${LINE}/>

      <path d="M 552 546 L 566 688 C 568 704 580 712 598 712 L 616 712 C 630 712 638 700 634 684 L 610 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 565 676 L 632 676 L 634 686 C 638 700 630 712 616 712 L 598 712 C 580 712 568 704 566 688 Z" fill="#ffffff" ${LINE}/>

      <!-- Unicorn body -->
      <path d="M 366 432 C 350 488 354 562 406 588 C 455 612 550 612 600 584 C 650 556 658 492 632 454 C 606 416 544 416 490 420 C 446 424 426 402 416 376 L 352 400 Z" fill="#ffffff" ${LINE}/>

      <!-- Front legs -->
      <path d="M 418 548 L 412 702 C 412 718 424 726 442 726 L 460 726 C 474 726 482 716 480 700 L 474 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 413 688 L 479 688 L 480 700 C 482 716 474 726 460 726 L 442 726 C 424 726 412 718 412 702 Z" fill="#ffffff" ${LINE}/>

      <path d="M 508 552 L 516 702 C 516 718 528 726 546 726 L 564 726 C 578 726 586 716 584 700 L 570 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 688 L 583 688 L 584 700 C 586 716 578 726 564 726 L 546 726 C 528 726 516 718 516 702 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute fairy wing on unicorn -->
      <path d="M 468 468 C 486 384 568 336 632 360 C 660 370 658 408 620 422 C 646 436 634 472 592 474 C 606 498 576 522 536 510 C 498 500 472 486 468 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Heart cutie mark -->
      <path d="M 588 532 C 588 518 608 514 612 528 C 616 514 636 518 636 532 C 636 550 612 566 612 566 C 612 566 588 550 588 532 Z" fill="#ffffff" ${THIN}/>

      <!-- Flowing neck mane (3 separate colorable locks!) -->
      <path d="M 404 294 C 446 292 478 320 474 358 C 470 384 442 396 412 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 346 C 458 346 492 378 486 414 C 480 438 450 448 422 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 398 C 464 404 490 430 482 460 C 474 480 444 482 422 470 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck -->
      <path d="M 358 342 C 344 396 346 446 372 476 C 402 472 430 448 432 414 C 434 382 426 350 416 322 Z" fill="#ffffff" ${LINE}/>

      <!-- Spiraled Unicorn Horn (3 stripe segments!) -->
      <path d="M 334 252 L 266 138 L 368 232 Z" fill="#ffffff" ${LINE}/>
      <path d="M 294 184 L 330 198" fill="none" ${THIN}/>
      <path d="M 314 218 L 352 224" fill="none" ${THIN}/>

      <!-- Ears -->
      <path d="M 374 238 C 384 188 422 184 432 228 C 436 250 422 272 400 278 Z" fill="#ffffff" ${LINE}/>
      <path d="M 390 242 C 396 212 414 212 418 236 C 420 248 412 258 400 262 Z" fill="#ffffff" ${THIN}/>

      <!-- Unicorn Head -->
      <path d="M 278 338 C 254 344 244 374 260 398 C 276 420 318 424 358 414 C 404 402 436 364 434 316 C 432 268 394 236 348 240 C 306 244 282 282 282 322 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute forelock bangs -->
      <path d="M 326 242 C 350 232 384 246 392 278 C 366 284 342 278 324 264 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy cheek (colorable!) -->
      <ellipse cx="348" cy="368" rx="22" ry="14" fill="#ffffff" ${THIN}/>

      <!-- Expressive Eye, Nostril & Happy Smile -->
      <ellipse cx="340" cy="322" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="335" cy="314" r="5" fill="#ffffff"/>
      <path d="M 324 304 L 314 294 M 336 300 L 332 288" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <circle cx="282" cy="362" r="5" fill="#2b2236"/>
      <path d="M 268 388 Q 292 404 314 390" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Meadow flowers -->
      <g>
        <circle cx="150" cy="705" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="190" cy="705" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="170" cy="680" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="170" cy="730" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="170" cy="705" r="16" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="810" cy="715" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="850" cy="715" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="830" cy="690" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="830" cy="740" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="830" cy="715" r="16" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'princess',
    theme: 'fairytale',
    title: 'Sweet Princess',
    emoji: '👸',
    accent: '#ffd0e6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Magical hearts & stars around princess -->
      <path d="M 150 220 C 150 192 188 186 198 212 C 208 186 246 192 246 220 C 246 254 198 286 198 286 C 198 286 150 254 150 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 780 175 L 798 216 L 842 222 L 808 252 L 818 296 L 780 272 L 742 296 L 752 252 L 718 222 L 762 216 Z" fill="#ffffff" ${LINE}/>
      <path d="M 155 560 L 168 592 L 202 596 L 176 618 L 184 652 L 155 634 L 126 652 L 134 618 L 108 596 L 142 592 Z" fill="#ffffff" ${THIN}/>
      <path d="M 812 560 C 812 540 840 534 848 554 C 856 534 884 540 884 560 C 884 584 848 608 848 608 C 848 608 812 584 812 560 Z" fill="#ffffff" ${THIN}/>

      <!-- Ground shadow / stage floor -->
      <path d="M -10 715 Q 500 685 1010 715 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Flowing back hair -->
      <path d="M 380 235 C 330 280 315 395 348 475 C 385 495 615 495 652 475 C 685 395 670 280 620 235 C 585 170 415 170 380 235 Z" fill="#ffffff" ${LINE}/>

      <!-- Magic wand in right hand -->
      <path d="M 650 450 L 740 365" fill="none" stroke="#2b2236" stroke-width="12" stroke-linecap="round"/>
      <path d="M 756 300 L 774 342 L 820 348 L 784 378 L 794 422 L 756 398 L 718 422 L 728 378 L 692 348 L 738 342 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms -->
      <path d="M 412 394 C 365 422 342 465 348 492 C 354 510 382 510 392 490 C 402 468 418 446 436 430 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 394 C 626 416 658 438 668 456 C 676 472 654 490 638 480 C 618 468 594 446 566 430 Z" fill="#ffffff" ${LINE}/>

      <!-- Puff sleeves -->
      <circle cx="408" cy="402" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="592" cy="402" r="44" fill="#ffffff" ${LINE}/>

      <!-- Ballgown Skirt (with overskirt & layered ruffles so kids can color lots of sections!) -->
      <path d="M 432 486 C 352 548 292 648 276 742 C 362 768 638 768 724 742 C 708 648 648 548 568 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Center front dress panel -->
      <path d="M 464 494 C 446 575 430 668 426 756 C 475 764 525 764 574 756 C 570 668 554 575 536 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped overskirt peplum -->
      <path d="M 432 486 C 398 520 374 568 362 604 C 408 618 446 592 464 562 C 482 594 518 594 536 562 C 554 592 592 618 638 604 C 626 568 602 520 568 486 Z" fill="#ffffff" ${LINE}/>

      <!-- Princess Bodice -->
      <path d="M 434 388 C 455 376 545 376 566 388 L 568 492 C 530 506 470 506 432 492 Z" fill="#ffffff" ${LINE}/>
      <!-- Ribbon waist sash -->
      <path d="M 426 472 Q 500 494 574 472 L 570 504 Q 500 526 430 504 Z" fill="#ffffff" ${LINE}/>
      <!-- Bodice heart brooch -->
      <path d="M 476 426 C 476 410 496 408 500 420 C 504 408 524 410 524 426 C 524 444 500 460 500 460 C 500 460 476 444 476 426 Z" fill="#ffffff" ${THIN}/>

      <!-- Neck -->
      <rect x="478" y="344" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>

      <!-- Head -->
      <circle cx="500" cy="262" r="102" fill="#ffffff" ${LINE}/>

      <!-- Pretty bangs sweeping left & right -->
      <path d="M 398 258 C 402 184 468 156 508 160 C 492 204 452 240 398 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 602 258 C 598 184 536 156 496 160 C 514 206 552 240 602 258 Z" fill="#ffffff" ${LINE}/>

      <!-- Crown on top -->
      <path d="M 422 186 L 408 106 L 462 142 L 500 84 L 538 142 L 592 106 L 578 186 Q 500 202 422 186 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="148" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="452" cy="160" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="548" cy="160" r="10" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks (colorable!) -->
      <ellipse cx="438" cy="292" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="562" cy="292" rx="18" ry="12" fill="#ffffff" ${THIN}/>

      <!-- Eyes & Smile -->
      <ellipse cx="460" cy="264" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="258" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="264" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="258" r="4.5" fill="#ffffff"/>
      <path d="M 476 308 Q 500 330 524 308" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'castle',
    theme: 'fairytale',
    title: 'Princess Castle',
    emoji: '🏰',
    accent: '#d6c7ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sun with rays -->
      <circle cx="148" cy="132" r="54" fill="#ffffff" ${LINE}/>
      <path d="M 148 48 L 148 64 M 148 200 L 148 216 M 64 132 L 80 132 M 216 132 L 232 132 M 88 72 L 100 84 M 196 180 L 208 192 M 208 72 L 196 84 M 100 180 L 88 192" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>

      <!-- Clouds -->
      <path d="M 734 176 C 714 176 708 144 732 132 C 732 100 772 86 798 104 C 822 82 872 94 876 124 C 906 128 914 162 890 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 272 224 C 254 224 250 198 270 188 C 272 164 304 152 326 168 C 346 150 386 160 390 186 C 414 190 420 216 400 224 Z" fill="#ffffff" ${LINE}/>

      <!-- Rolling hill behind castle -->
      <path d="M -10 660 Q 500 590 1010 660 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Winding castle path -->
      <path d="M 442 666 C 430 715 390 755 370 810 L 630 810 C 610 755 570 715 558 666 Z" fill="#ffffff" ${LINE}/>

      <!-- Center tall spire tower -->
      <rect x="434" y="216" width="132" height="220" fill="#ffffff" ${LINE}/>
      <polygon points="416,220 500,78 584,220" fill="#ffffff" ${LINE}/>
      <!-- Center flag -->
      <line x1="500" y1="78" x2="500" y2="26" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 500 28 L 568 46 L 500 66 Z" fill="#ffffff" ${THIN}/>
      <!-- Center tower arched window -->
      <path d="M 476 330 L 476 286 A 24 24 0 0 1 524 286 L 524 330 Z" fill="#ffffff" ${THIN}/>

      <!-- Left & Right tall side towers -->
      <rect x="206" y="328" width="118" height="338" fill="#ffffff" ${LINE}/>
      <polygon points="188,332 265,186 342,332" fill="#ffffff" ${LINE}/>
      <line x1="265" y1="186" x2="265" y2="142" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 265 144 L 320 158 L 265 174 Z" fill="#ffffff" ${THIN}/>
      <path d="M 244 438 L 244 396 A 21 21 0 0 1 286 396 L 286 438 Z" fill="#ffffff" ${THIN}/>
      <path d="M 244 554 L 244 512 A 21 21 0 0 1 286 512 L 286 554 Z" fill="#ffffff" ${THIN}/>

      <rect x="676" y="328" width="118" height="338" fill="#ffffff" ${LINE}/>
      <polygon points="658,332 735,186 812,332" fill="#ffffff" ${LINE}/>
      <line x1="735" y1="186" x2="735" y2="142" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 735 144 L 790 158 L 735 174 Z" fill="#ffffff" ${THIN}/>
      <path d="M 714 438 L 714 396 A 21 21 0 0 1 756 396 L 756 438 Z" fill="#ffffff" ${THIN}/>
      <path d="M 714 554 L 714 512 A 21 21 0 0 1 756 512 L 756 554 Z" fill="#ffffff" ${THIN}/>

      <!-- Main Castle Wall with battlements -->
      <path d="M 324 416 L 324 382 L 364 382 L 364 416 L 404 416 L 404 382 L 444 382 L 444 416 L 482 416 L 482 382 L 518 382 L 518 416 L 556 416 L 556 382 L 596 382 L 596 416 L 636 416 L 636 382 L 676 382 L 676 666 L 324 666 Z" fill="#ffffff" ${LINE}/>

      <!-- Side wall windows -->
      <path d="M 358 524 L 358 486 A 22 22 0 0 1 402 486 L 402 524 Z" fill="#ffffff" ${THIN}/>
      <path d="M 598 524 L 598 486 A 22 22 0 0 1 642 486 L 642 524 Z" fill="#ffffff" ${THIN}/>

      <!-- Heart Crest above the gate -->
      <path d="M 472 456 C 472 438 495 434 500 448 C 505 434 528 438 528 456 C 528 478 500 496 500 496 C 500 496 472 478 472 456 Z" fill="#ffffff" ${THIN}/>

      <!-- Grand Arched Castle Gate (2 doors) -->
      <path d="M 438 666 L 438 584 A 62 62 0 0 1 562 584 L 562 666 Z" fill="#ffffff" ${LINE}/>
      <line x1="500" y1="522" x2="500" y2="666" stroke="#2b2236" stroke-width="8"/>
      <circle cx="484" cy="606" r="7" fill="#2b2236"/>
      <circle cx="516" cy="606" r="7" fill="#2b2236"/>

      <!-- Fluffy bushes on left & right -->
      <path d="M 100 692 C 88 664 114 636 144 646 C 158 616 206 616 222 648 C 254 644 274 674 260 696 Z" fill="#ffffff" ${LINE}/>
      <path d="M 740 696 C 726 674 746 644 778 648 C 794 616 842 616 856 646 C 886 636 912 664 900 692 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'crown',
    theme: 'fairytale',
    title: 'Royal Crown',
    emoji: '👑',
    accent: '#ffe28a',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating sparkles & diamonds -->
      <path d="M 135 165 L 154 210 L 200 218 L 164 250 L 174 296 L 135 270 L 96 296 L 106 250 L 70 218 L 116 210 Z" fill="#ffffff" ${LINE}/>
      <path d="M 865 165 L 884 210 L 930 218 L 894 250 L 904 296 L 865 270 L 826 296 L 836 250 L 800 218 L 846 210 Z" fill="#ffffff" ${LINE}/>
      <polygon points="150,550 190,605 150,660 110,605" fill="#ffffff" ${LINE}/>
      <polygon points="850,550 890,605 850,660 810,605" fill="#ffffff" ${LINE}/>

      <!-- Royal velvet cushion underneath -->
      <path d="M 190 610 Q 500 575 810 610 C 850 640 845 710 790 730 Q 500 765 210 730 C 155 710 150 640 190 610 Z" fill="#ffffff" ${LINE}/>

      <!-- Crown body (5 peaks) -->
      <path d="M 215 552 L 156 278 L 320 398 L 382 220 L 500 356 L 618 220 L 680 398 L 844 278 L 785 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Center tall peak behind -->
      <path d="M 412 320 L 500 156 L 588 320 L 500 356 Z" fill="#ffffff" ${LINE}/>

      <!-- Pearls on every peak -->
      <circle cx="152" cy="250" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="378" cy="192" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="128" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="622" cy="192" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="848" cy="250" r="32" fill="#ffffff" ${LINE}/>

      <!-- Crown Base Band -->
      <path d="M 206 544 Q 500 572 794 544 L 808 628 Q 500 660 192 628 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Center Heart Gem -->
      <path d="M 442 440 C 442 400 492 394 500 426 C 508 394 558 400 558 440 C 558 486 500 526 500 526 C 500 526 442 486 442 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Side Diamond Gems on Crown -->
      <polygon points="320,425 356,472 320,518 284,472" fill="#ffffff" ${LINE}/>
      <polygon points="680,425 716,472 680,518 644,472" fill="#ffffff" ${LINE}/>

      <!-- Gems along the Crown Band -->
      <circle cx="275" cy="596" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="388" cy="606" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="610" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="612" cy="606" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="725" cy="596" r="24" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'mermaid',
    theme: 'fairytale',
    title: 'Sweet Mermaid',
    emoji: '🧜‍♀️',
    accent: '#a9f0e4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Bubbles -->
      <circle cx="150" cy="180" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="206" cy="120" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="840" cy="160" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="786" cy="230" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="878" cy="248" r="18" fill="#ffffff" ${THIN}/>

      <!-- Sandy ocean floor -->
      <path d="M -10 668 Q 260 620 520 668 Q 780 712 1010 656 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Seaweed on left & right -->
      <path d="M 88 680 C 60 610 112 560 88 492 C 74 452 108 424 122 456 C 142 504 108 552 132 612 C 142 638 134 662 126 680 Z" fill="#ffffff" ${LINE}/>
      <path d="M 882 676 C 912 606 862 552 886 486 C 902 444 934 466 922 504 C 904 560 946 610 918 676 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute starfish on seafloor -->
      <path d="M 218 666 L 236 704 L 278 710 L 246 738 L 256 778 L 218 756 L 180 778 L 190 738 L 158 710 L 200 704 Z" fill="#ffffff" ${THIN}/>

      <!-- Flowing Mermaid Hair (back) -->
      <path d="M 326 218 C 258 266 232 378 272 468 C 312 496 462 490 520 454 C 556 382 544 268 486 214 C 440 172 368 182 326 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Mermaid Tail Fin (2 big symmetrical fins!) -->
      <path d="M 730 562 C 770 492 848 470 884 514 C 906 542 874 588 814 596 C 782 600 752 590 730 562 Z" fill="#ffffff" ${LINE}/>
      <path d="M 730 562 C 788 576 854 614 854 668 C 854 702 800 714 758 674 C 734 652 724 610 730 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Mermaid Tail Body (divided into colorable bands!) -->
      <path d="M 380 492 C 384 590 462 664 576 664 C 656 664 714 624 748 564 C 718 536 664 552 604 564 C 534 578 484 548 482 488 Z" fill="#ffffff" ${LINE}/>
      <!-- Tail stripes / scale bands -->
      <path d="M 412 566 Q 478 552 518 524" fill="none" ${LINE}/>
      <path d="M 484 634 Q 542 602 574 564" fill="none" ${LINE}/>
      <path d="M 594 662 Q 634 612 646 556" fill="none" ${LINE}/>
      <path d="M 680 634 Q 700 594 704 552" fill="none" ${LINE}/>

      <!-- Arms -->
      <path d="M 378 398 C 334 416 300 456 306 482 C 312 500 340 498 352 478 C 364 456 382 438 398 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 486 398 C 532 414 566 444 572 470 C 576 488 550 496 534 478 C 518 458 500 440 472 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Torso -->
      <path d="M 388 378 C 414 368 456 368 482 378 L 484 494 C 450 510 416 510 382 494 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Seashell Top -->
      <path d="M 380 426 C 378 394 426 390 434 422 C 426 446 388 446 380 426 Z" fill="#ffffff" ${THIN}/>
      <path d="M 434 422 C 442 390 490 394 488 426 C 480 446 442 446 434 422 Z" fill="#ffffff" ${THIN}/>

      <!-- Neck & Head -->
      <rect x="414" y="340" width="42" height="40" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="434" cy="264" r="96" fill="#ffffff" ${LINE}/>

      <!-- Front Bangs -->
      <path d="M 338 258 C 344 188 408 164 444 168 C 428 210 390 242 338 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 530 258 C 524 188 468 164 432 168 C 448 212 484 242 530 258 Z" fill="#ffffff" ${LINE}/>

      <!-- Starfish Hair Clip -->
      <path d="M 510 176 L 522 204 L 552 208 L 530 228 L 536 256 L 510 240 L 484 256 L 490 228 L 468 208 L 498 204 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & Happy Face -->
      <ellipse cx="376" cy="292" rx="16" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="492" cy="292" rx="16" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="396" cy="266" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="392" cy="260" r="4" fill="#ffffff"/>
      <ellipse cx="472" cy="266" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="468" cy="260" r="4" fill="#ffffff"/>
      <path d="M 412 308 Q 434 328 456 308" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'butterfly',
    theme: 'fairytale',
    title: 'Rainbow Butterfly',
    emoji: '🦋',
    accent: '#c4f0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Antennae -->
      <path d="M 480 218 C 460 150 422 114 388 122" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <circle cx="382" cy="124" r="18" fill="#ffffff" ${THIN}/>
      <path d="M 520 218 C 540 150 578 114 612 122" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <circle cx="618" cy="124" r="18" fill="#ffffff" ${THIN}/>

      <!-- Upper Left & Right Wings -->
      <path d="M 476 310 C 378 164 162 124 128 242 C 102 332 178 446 318 458 C 392 464 446 440 476 418 Z" fill="#ffffff" ${LINE}/>
      <path d="M 524 310 C 622 164 838 124 872 242 C 898 332 822 446 682 458 C 608 464 554 440 524 418 Z" fill="#ffffff" ${LINE}/>

      <!-- Upper Wing Patterns (big, super fun circles & teardrops!) -->
      <circle cx="246" cy="276" r="64" fill="#ffffff" ${LINE}/>
      <circle cx="246" cy="276" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="364" cy="364" r="42" fill="#ffffff" ${LINE}/>
      <circle cx="212" cy="390" r="32" fill="#ffffff" ${THIN}/>

      <circle cx="754" cy="276" r="64" fill="#ffffff" ${LINE}/>
      <circle cx="754" cy="276" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="636" cy="364" r="42" fill="#ffffff" ${LINE}/>
      <circle cx="788" cy="390" r="32" fill="#ffffff" ${THIN}/>

      <!-- Lower Left & Right Wings -->
      <path d="M 476 426 C 374 436 228 476 226 584 C 224 666 320 716 402 666 C 452 634 472 568 478 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 524 426 C 626 436 772 476 774 584 C 776 666 680 716 598 666 C 548 634 528 568 522 518 Z" fill="#ffffff" ${LINE}/>

      <!-- Lower Wing Heart Patterns -->
      <path d="M 304 556 C 304 528 340 524 348 548 C 356 524 392 528 392 556 C 392 590 348 620 348 620 C 348 620 304 590 304 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 608 556 C 608 528 644 524 652 548 C 660 524 696 528 696 556 C 696 590 652 620 652 620 C 652 620 608 590 608 556 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Butterfly Body -->
      <rect x="462" y="294" width="76" height="316" rx="38" fill="#ffffff" ${LINE}/>
      <line x1="464" y1="366" x2="536" y2="366" stroke="#2b2236" stroke-width="9"/>
      <line x1="464" y1="432" x2="536" y2="432" stroke="#2b2236" stroke-width="9"/>
      <line x1="464" y1="498" x2="536" y2="498" stroke="#2b2236" stroke-width="9"/>
      <line x1="468" y1="556" x2="532" y2="556" stroke="#2b2236" stroke-width="9"/>

      <!-- Cute Butterfly Head -->
      <circle cx="500" cy="252" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="480" cy="244" r="9" fill="#2b2236"/>
      <circle cx="477" cy="240" r="3" fill="#ffffff"/>
      <circle cx="520" cy="244" r="9" fill="#2b2236"/>
      <circle cx="517" cy="240" r="3" fill="#ffffff"/>
      <path d="M 482 272 Q 500 288 518 272" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Corner Flowers -->
      <g>
        <circle cx="118" cy="686" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="166" cy="686" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="142" cy="656" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="142" cy="716" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="142" cy="686" r="20" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="834" cy="686" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="882" cy="686" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="858" cy="656" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="858" cy="716" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="858" cy="686" r="20" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'cupcake',
    theme: 'fairytale',
    title: 'Unicorn Cupcake',
    emoji: '🧁',
    accent: '#ffd6ee',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating sparkles & hearts -->
      <path d="M 155 215 L 172 256 L 214 262 L 182 292 L 190 334 L 155 312 L 120 334 L 128 292 L 96 262 L 138 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 845 215 L 862 256 L 904 262 L 872 292 L 880 334 L 845 312 L 810 334 L 818 292 L 786 262 L 828 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 130 560 C 130 536 164 532 172 554 C 180 532 214 536 214 560 C 214 590 172 618 172 618 C 172 618 130 590 130 560 Z" fill="#ffffff" ${THIN}/>
      <path d="M 786 560 C 786 536 820 532 828 554 C 836 532 870 536 870 560 C 870 590 828 618 828 618 C 828 618 786 590 786 560 Z" fill="#ffffff" ${THIN}/>

      <!-- Cupcake Plate -->
      <ellipse cx="500" cy="710" rx="295" ry="44" fill="#ffffff" ${LINE}/>

      <!-- Striped Cupcake Wrapper -->
      <path d="M 310 470 L 360 704 Q 500 726 640 704 L 690 470 Z" fill="#ffffff" ${LINE}/>
      <line x1="382" y1="472" x2="412" y2="712" stroke="#2b2236" stroke-width="9"/>
      <line x1="458" y1="472" x2="468" y2="716" stroke="#2b2236" stroke-width="9"/>
      <line x1="542" y1="472" x2="532" y2="716" stroke="#2b2236" stroke-width="9"/>
      <line x1="618" y1="472" x2="588" y2="712" stroke="#2b2236" stroke-width="9"/>

      <!-- Unicorn Ears behind frosting -->
      <path d="M 332 276 L 284 156 L 408 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 252 L 314 190 L 382 228 Z" fill="#ffffff" ${THIN}/>
      <path d="M 668 276 L 716 156 L 592 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 658 252 L 686 190 L 618 228 Z" fill="#ffffff" ${THIN}/>

      <!-- Striped Golden Unicorn Horn on top -->
      <path d="M 456 226 L 500 72 L 544 226 Z" fill="#ffffff" ${LINE}/>
      <line x1="474" y1="164" x2="526" y2="164" stroke="#2b2236" stroke-width="8"/>
      <line x1="464" y1="198" x2="536" y2="198" stroke="#2b2236" stroke-width="8"/>

      <!-- Swirled Frosting Layers (3 big fluffy tiers!) -->
      <path d="M 366 300 C 360 242 430 206 500 206 C 570 206 640 242 634 300 C 570 322 430 322 366 300 Z" fill="#ffffff" ${LINE}/>
      <path d="M 310 390 C 296 320 386 286 500 286 C 614 286 704 320 690 390 C 600 416 400 416 310 390 Z" fill="#ffffff" ${LINE}/>
      <path d="M 272 478 C 254 416 324 374 500 374 C 676 374 746 416 728 478 C 684 504 620 492 590 482 C 554 506 446 506 410 482 C 380 492 316 504 272 478 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Candy Sprinkles on frosting -->
      <rect x="372" y="330" width="40" height="18" rx="9" transform="rotate(-18 392 339)" fill="#ffffff" ${THIN}/>
      <rect x="578" y="328" width="40" height="18" rx="9" transform="rotate(20 598 337)" fill="#ffffff" ${THIN}/>
      <circle cx="498" cy="258" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="352" cy="436" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="648" cy="436" r="18" fill="#ffffff" ${THIN}/>

      <!-- Cute Kawaii Face on Wrapper -->
      <ellipse cx="426" cy="590" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="574" cy="590" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <path d="M 420 562 Q 438 544 456 562" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 544 562 Q 562 544 580 562" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 476 592 Q 500 616 524 592" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'fairyhouse',
    theme: 'fairytale',
    title: 'Fairy House',
    emoji: '🍄',
    accent: '#c8f7d4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sky Sun & Cloud -->
      <circle cx="852" cy="126" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 102 184 C 82 184 76 154 100 142 C 100 112 138 98 164 116 C 188 94 236 106 240 136 C 268 140 276 172 252 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Meadow Ground -->
      <path d="M -10 660 Q 500 600 1010 660 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Stepping Stones -->
      <ellipse cx="500" cy="706" rx="68" ry="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="476" cy="762" rx="78" ry="26" fill="#ffffff" ${THIN}/>

      <!-- Chimney with cozy puff -->
      <rect x="630" y="136" width="66" height="122" rx="10" fill="#ffffff" ${LINE}/>
      <circle cx="668" cy="96" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="712" cy="68" r="20" fill="#ffffff" ${THIN}/>

      <!-- Mushroom Stem (House Body) -->
      <path d="M 332 390 C 316 490 302 590 318 666 Q 500 692 682 666 C 698 590 684 490 668 390 Z" fill="#ffffff" ${LINE}/>

      <!-- Mushroom Roof Cap -->
      <path d="M 176 410 C 176 226 324 134 500 134 C 676 134 824 226 824 410 C 710 456 290 456 176 410 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Cute Toadstool Spots -->
      <circle cx="332" cy="284" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="506" cy="224" r="58" fill="#ffffff" ${LINE}/>
      <circle cx="678" cy="296" r="48" fill="#ffffff" ${LINE}/>
      <circle cx="250" cy="376" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="510" cy="364" r="38" fill="#ffffff" ${THIN}/>
      <circle cx="754" cy="380" r="30" fill="#ffffff" ${THIN}/>

      <!-- Arched Fairy Door -->
      <path d="M 432 674 L 432 546 A 68 68 0 0 1 568 546 L 568 674 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 546 C 480 532 496 530 500 540 C 504 530 520 532 520 546 C 520 562 500 574 500 574 C 500 574 480 562 480 546 Z" fill="#ffffff" ${THIN}/>
      <circle cx="542" cy="610" r="10" fill="#2b2236"/>

      <!-- Round Windows -->
      <circle cx="378" cy="526" r="36" fill="#ffffff" ${LINE}/>
      <line x1="378" y1="490" x2="378" y2="562" stroke="#2b2236" stroke-width="7"/>
      <line x1="342" y1="526" x2="414" y2="526" stroke="#2b2236" stroke-width="7"/>

      <circle cx="622" cy="526" r="36" fill="#ffffff" ${LINE}/>
      <line x1="622" y1="490" x2="622" y2="562" stroke="#2b2236" stroke-width="7"/>
      <line x1="586" y1="526" x2="658" y2="526" stroke="#2b2236" stroke-width="7"/>

      <!-- Cute Side Mushrooms -->
      <rect x="150" y="610" width="44" height="72" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 106 616 C 106 558 140 534 172 534 C 204 534 238 558 238 616 Z" fill="#ffffff" ${LINE}/>
      <circle cx="154" cy="576" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="196" cy="584" r="12" fill="#ffffff" ${THIN}/>

      <rect x="806" y="610" width="44" height="72" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 762 616 C 762 558 796 534 828 534 C 860 534 894 558 894 616 Z" fill="#ffffff" ${LINE}/>
      <circle cx="808" cy="578" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="848" cy="582" r="12" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'kitten',
    theme: 'fairytale',
    title: 'Royal Kitten',
    emoji: '🐱',
    accent: '#ffe2b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Stars -->
      <path d="M 140 220 C 140 194 176 190 184 214 C 192 190 228 194 228 220 C 228 250 184 280 184 280 C 184 280 140 250 140 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 822 180 L 838 220 L 880 226 L 848 254 L 856 296 L 822 274 L 788 296 L 796 254 L 764 226 L 806 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Royal Pillow Cushion -->
      <path d="M 192 612 Q 500 572 808 612 C 858 648 848 726 786 742 Q 500 778 214 742 C 152 726 142 648 192 612 Z" fill="#ffffff" ${LINE}/>

      <!-- Curled Kitten Tail -->
      <path d="M 628 584 C 718 574 780 512 764 446 C 750 390 690 388 688 430 C 686 456 716 456 716 486 C 716 520 676 536 626 536 Z" fill="#ffffff" ${LINE}/>

      <!-- Kitten Body -->
      <path d="M 358 440 C 330 518 336 626 392 666 C 454 686 546 686 608 666 C 664 626 670 518 642 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Tummy Patch -->
      <ellipse cx="500" cy="566" rx="76" ry="86" fill="#ffffff" ${THIN}/>

      <!-- Front Paws -->
      <ellipse cx="424" cy="656" rx="46" ry="30" fill="#ffffff" ${LINE}/>
      <ellipse cx="576" cy="656" rx="46" ry="30" fill="#ffffff" ${LINE}/>

      <!-- Ribbon Bow & Heart Collar -->
      <path d="M 412 430 Q 500 462 588 430 L 580 466 Q 500 496 420 466 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 472 C 476 456 496 454 500 466 C 504 454 524 456 524 472 C 524 490 500 506 500 506 C 500 506 476 490 476 472 Z" fill="#ffffff" ${THIN}/>

      <!-- Pointy Cat Ears -->
      <path d="M 346 276 L 318 148 L 434 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 356 254 L 340 184 L 408 220 Z" fill="#ffffff" ${THIN}/>
      <path d="M 654 276 L 682 148 L 566 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 644 254 L 660 184 L 592 220 Z" fill="#ffffff" ${THIN}/>

      <!-- Kitten Head -->
      <ellipse cx="500" cy="316" rx="154" ry="130" fill="#ffffff" ${LINE}/>

      <!-- Mini Princess Crown -->
      <path d="M 442 200 L 428 134 L 470 162 L 500 112 L 530 162 L 572 134 L 558 200 Q 500 214 442 200 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="172" r="12" fill="#ffffff" ${THIN}/>

      <!-- Cute Cheeks, Eyes, Nose & Whiskers -->
      <ellipse cx="404" cy="348" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="596" cy="348" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="442" cy="310" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="436" cy="302" r="6" fill="#ffffff"/>
      <ellipse cx="558" cy="310" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="552" cy="302" r="6" fill="#ffffff"/>
      <polygon points="484,336 516,336 500,356" fill="#ffffff" ${THIN}/>
      <path d="M 474 370 Q 488 386 500 370 Q 512 386 526 370" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 326 322 L 372 332 M 322 352 L 370 352 M 674 322 L 628 332 M 678 352 L 630 352" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'dragon',
    theme: 'fairytale',
    title: 'Baby Dragon',
    emoji: '🐉',
    accent: '#c4f5d2',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Clouds -->
      <path d="M 88 184 C 68 184 62 154 86 142 C 86 112 124 98 150 116 C 174 94 222 106 226 136 C 254 140 262 172 238 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 756 176 C 736 176 730 146 754 134 C 754 104 792 90 818 108 C 842 86 890 98 894 128 C 922 132 930 164 906 176 Z" fill="#ffffff" ${LINE}/>

      <!-- Ground Hill -->
      <path d="M -10 676 Q 500 624 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Spikes along tail & neck -->
      <polygon points="562,250 618,224 584,296" fill="#ffffff" ${LINE}/>
      <polygon points="584,312 642,300 600,364" fill="#ffffff" ${LINE}/>
      <polygon points="602,380 658,382 612,434" fill="#ffffff" ${LINE}/>

      <!-- Cute Dragon Wing -->
      <path d="M 548 418 C 608 308 730 278 784 342 C 742 368 740 404 762 436 C 712 438 692 466 694 494 C 646 474 592 470 548 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Curvy Tail with Heart Tip! -->
      <path d="M 604 548 C 696 566 762 544 792 490 C 810 456 842 478 824 522 C 792 600 704 636 594 614 Z" fill="#ffffff" ${LINE}/>
      <path d="M 792 458 C 792 434 824 430 832 452 C 840 430 872 434 872 458 C 872 486 832 512 832 512 C 832 512 792 486 792 458 Z" fill="#ffffff" ${THIN}/>

      <!-- Chubby Dragon Body -->
      <path d="M 358 386 C 314 468 318 614 396 664 C 464 698 564 694 616 648 C 668 602 664 478 604 402 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Dragon Belly -->
      <path d="M 378 468 C 362 536 376 626 440 656 C 492 674 542 652 556 594 C 568 542 548 476 508 456 C 462 438 394 440 378 468 Z" fill="#ffffff" ${LINE}/>
      <path d="M 376 520 Q 466 534 552 514" fill="none" ${THIN}/>
      <path d="M 376 574 Q 466 590 554 568" fill="none" ${THIN}/>
      <path d="M 396 624 Q 468 640 536 620" fill="none" ${THIN}/>

      <!-- Chubby Feet -->
      <ellipse cx="404" cy="676" rx="54" ry="34" fill="#ffffff" ${LINE}/>
      <ellipse cx="566" cy="676" rx="54" ry="34" fill="#ffffff" ${LINE}/>

      <!-- Little Arms -->
      <path d="M 366 474 C 316 490 296 524 314 548 C 330 568 370 552 384 524 Z" fill="#ffffff" ${LINE}/>
      <path d="M 550 478 C 594 494 612 528 594 550 C 578 568 542 552 530 524 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Horns & Ears -->
      <path d="M 412 204 C 392 144 430 124 452 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 204 C 546 144 508 124 486 178 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="566" cy="256" rx="34" ry="20" transform="rotate(-18 566 256)" fill="#ffffff" ${LINE}/>

      <!-- Friendly Dragon Head -->
      <path d="M 304 328 C 282 336 276 376 298 402 C 322 430 398 446 474 434 C 550 422 590 364 584 294 C 578 218 514 176 442 184 C 378 192 346 244 342 296 C 324 304 312 316 304 328 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy Cheek, Eye, Cute Nostril & Happy Smile -->
      <ellipse cx="430" cy="368" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="426" cy="306" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="420" cy="298" r="6" fill="#ffffff"/>
      <circle cx="322" cy="348" r="7" fill="#2b2236"/>
      <path d="M 306 388 Q 344 410 384 388" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Cute Magic Heart Puff coming from dragon! -->
      <path d="M 184 334 C 184 308 218 304 226 326 C 234 304 268 308 268 334 C 268 364 226 392 226 392 C 226 392 184 364 184 334 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'carriage',
    theme: 'fairytale',
    title: 'Princess Carriage',
    emoji: '👑',
    accent: '#f6d6ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Twinkling Stars -->
      <path d="M 150 156 L 166 196 L 208 202 L 176 230 L 184 272 L 150 250 L 116 272 L 124 230 L 92 202 L 134 196 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 156 L 868 196 L 910 202 L 878 230 L 886 272 L 852 250 L 818 272 L 826 230 L 794 202 L 836 196 Z" fill="#ffffff" ${THIN}/>

      <!-- Royal Road -->
      <path d="M -10 688 L 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Carriage Chassis Bar -->
      <path d="M 186 588 Q 500 638 814 588 L 800 628 Q 500 678 200 628 Z" fill="#ffffff" ${LINE}/>

      <!-- Crown on Top of Carriage -->
      <path d="M 424 196 L 408 118 L 462 152 L 500 94 L 538 152 L 592 118 L 576 196 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="156" r="14" fill="#ffffff" ${THIN}/>

      <!-- Pumpkin / Royal Round Carriage Cabin -->
      <ellipse cx="500" cy="404" rx="236" ry="204" fill="#ffffff" ${LINE}/>
      <!-- Curved decorative rib panels -->
      <path d="M 412 212 C 350 326 350 482 412 596" fill="none" ${LINE}/>
      <path d="M 588 212 C 650 326 650 482 588 596" fill="none" ${LINE}/>

      <!-- Big Arched Window with Curtain Swags -->
      <path d="M 424 446 L 424 334 A 76 76 0 0 1 576 334 L 576 446 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 340 Q 464 352 476 280 Q 436 286 424 340 Z" fill="#ffffff" ${THIN}/>
      <path d="M 576 340 Q 536 352 524 280 Q 564 286 576 340 Z" fill="#ffffff" ${THIN}/>

      <!-- Heart Emblem below window -->
      <path d="M 468 514 C 468 494 494 490 500 506 C 506 490 532 494 532 514 C 532 538 500 560 500 560 C 500 560 468 538 468 514 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Left Ornate Wheel -->
      <circle cx="286" cy="596" r="102" fill="#ffffff" ${LINE}/>
      <circle cx="286" cy="596" r="76" fill="#ffffff" ${THIN}/>
      <line x1="286" y1="520" x2="286" y2="672" stroke="#2b2236" stroke-width="8"/>
      <line x1="210" y1="596" x2="362" y2="596" stroke="#2b2236" stroke-width="8"/>
      <line x1="232" y1="542" x2="340" y2="650" stroke="#2b2236" stroke-width="8"/>
      <line x1="340" y1="542" x2="232" y2="650" stroke="#2b2236" stroke-width="8"/>
      <circle cx="286" cy="596" r="24" fill="#ffffff" ${THIN}/>

      <!-- Big Right Ornate Wheel -->
      <circle cx="714" cy="596" r="102" fill="#ffffff" ${LINE}/>
      <circle cx="714" cy="596" r="76" fill="#ffffff" ${THIN}/>
      <line x1="714" y1="520" x2="714" y2="672" stroke="#2b2236" stroke-width="8"/>
      <line x1="638" y1="596" x2="790" y2="596" stroke="#2b2236" stroke-width="8"/>
      <line x1="660" y1="542" x2="768" y2="650" stroke="#2b2236" stroke-width="8"/>
      <line x1="768" y1="542" x2="660" y2="650" stroke="#2b2236" stroke-width="8"/>
      <circle cx="714" cy="596" r="24" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'spaceunicorn',
    theme: 'fairytale',
    title: 'Space Unicorn',
    emoji: '🚀',
    accent: '#c8d9ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ringed Planet Saturn -->
      <ellipse cx="186" cy="186" rx="116" ry="30" transform="rotate(-18 186 186)" fill="#ffffff" ${LINE}/>
      <circle cx="186" cy="186" r="62" fill="#ffffff" ${LINE}/>
      <path d="M 90 218 Q 190 232 288 158" fill="none" ${LINE}/>

      <!-- Crescent Moon -->
      <path d="M 832 104 C 770 112 732 174 756 234 C 780 294 854 316 908 282 C 848 286 802 238 806 176 C 808 144 818 122 832 104 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Stars -->
      <path d="M 152 604 L 168 644 L 210 650 L 178 678 L 186 720 L 152 698 L 118 720 L 126 678 L 94 650 L 136 644 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 596 L 864 636 L 906 642 L 874 670 L 882 712 L 848 690 L 814 712 L 822 670 L 790 642 L 832 636 Z" fill="#ffffff" ${THIN}/>
      <circle cx="810" cy="436" r="34" fill="#ffffff" ${LINE}/>

      <!-- Rocket Flame under Jet Boots -->
      <path d="M 412 666 C 392 714 416 760 442 778 C 464 754 480 714 468 666 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 666 C 520 714 536 754 558 778 C 584 760 608 714 588 666 Z" fill="#ffffff" ${LINE}/>

      <!-- Flowing Rainbow Space Tail -->
      <path d="M 594 522 C 676 508 738 548 728 614 C 720 658 682 680 650 674 C 668 634 658 588 602 574 Z" fill="#ffffff" ${LINE}/>

      <!-- Astronaut Spacesuit Body -->
      <rect x="382" y="424" width="236" height="222" rx="76" fill="#ffffff" ${LINE}/>
      <!-- Spacesuit Chest Control Panel -->
      <rect x="444" y="476" width="112" height="78" rx="18" fill="#ffffff" ${THIN}/>
      <circle cx="478" cy="515" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="522" cy="515" r="15" fill="#ffffff" ${THIN}/>

      <!-- Space Suit Arms & Boots -->
      <path d="M 388 468 C 324 446 286 482 302 518 C 316 546 364 540 392 522 Z" fill="#ffffff" ${LINE}/>
      <path d="M 612 468 C 676 446 714 482 698 518 C 684 546 636 540 608 522 Z" fill="#ffffff" ${LINE}/>
      <rect x="404" y="616" width="76" height="58" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="520" y="616" width="76" height="58" rx="22" fill="#ffffff" ${LINE}/>

      <!-- Glass Space Helmet Bubble -->
      <circle cx="500" cy="296" r="158" fill="#ffffff" ${LINE}/>

      <!-- Unicorn Horn poking out through helmet cap! -->
      <path d="M 468 150 L 500 46 L 532 150 Z" fill="#ffffff" ${LINE}/>
      <line x1="480" y1="112" x2="520" y2="112" stroke="#2b2236" stroke-width="8"/>

      <!-- Unicorn Ears inside helmet -->
      <path d="M 412 224 L 386 164 L 456 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 224 L 614 164 L 544 202 Z" fill="#ffffff" ${LINE}/>

      <!-- Unicorn Head inside helmet -->
      <ellipse cx="500" cy="306" rx="108" ry="102" fill="#ffffff" ${LINE}/>

      <!-- Cute Mane Bangs -->
      <path d="M 434 224 C 464 196 536 196 566 224 C 538 256 462 256 434 224 Z" fill="#ffffff" ${LINE}/>

      <!-- Snout & Happy Face -->
      <ellipse cx="500" cy="356" rx="68" ry="44" fill="#ffffff" ${THIN}/>
      <ellipse cx="456" cy="292" rx="14" ry="17" fill="#2b2236"/>
      <circle cx="451" cy="285" r="5" fill="#ffffff"/>
      <ellipse cx="544" cy="292" rx="14" ry="17" fill="#2b2236"/>
      <circle cx="539" cy="285" r="5" fill="#ffffff"/>
      <circle cx="476" cy="344" r="5" fill="#2b2236"/>
      <circle cx="524" cy="344" r="5" fill="#2b2236"/>
      <path d="M 476 372 Q 500 390 524 372" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Helmet Collar Ring -->
      <rect x="404" y="416" width="192" height="36" rx="18" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'pegasus',
    theme: 'fairytale',
    title: 'Flying Pegasus',
    emoji: '🪽',
    accent: '#d8e8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sky stars & crescent moon -->
      <path d="M 142 118 L 158 158 L 200 164 L 168 192 L 176 234 L 142 212 L 108 234 L 116 192 L 84 164 L 126 158 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 100 C 804 108 776 156 794 202 C 812 248 868 264 910 238 C 864 242 828 206 832 158 C 834 132 842 114 852 100 Z" fill="#ffffff" ${LINE}/>
      <path d="M 862 346 L 874 374 L 904 378 L 882 398 L 888 428 L 862 412 L 836 428 L 842 398 L 820 378 L 850 374 Z" fill="#ffffff" ${THIN}/>
      <path d="M 116 408 L 128 434 L 156 440 L 128 450 L 116 476 L 104 450 L 76 440 L 104 434 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy clouds below in the sky -->
      <path d="M -10 714 C 14 662 76 644 126 672 C 160 622 246 624 274 676 C 316 654 378 676 392 718 C 446 668 544 668 594 716 C 632 666 716 654 762 692 C 804 640 894 644 926 694 C 964 676 996 688 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating accent cloud top-left -->
      <path d="M 62 316 C 42 316 36 286 60 274 C 60 244 98 230 124 248 C 148 226 196 238 200 268 C 228 272 236 304 212 316 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Feathered Wing (behind body) -->
      <path d="M 454 366 C 422 252 468 122 572 96 C 618 84 636 128 596 164 C 638 158 656 200 612 230 C 646 234 650 276 604 294 C 556 312 496 346 454 366 Z" fill="#ffffff" ${LINE}/>

      <!-- Flowing Multi-Stripe Tail -->
      <path d="M 638 418 C 718 390 806 420 822 492 C 834 548 798 598 752 608 C 762 568 752 522 722 498 C 694 476 666 476 638 476 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 444 C 708 430 768 462 776 518 C 782 560 760 590 734 606 C 716 582 706 550 694 522 C 680 492 658 480 636 476 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Legs tucked & soaring in flight -->
      <path d="M 556 508 C 594 548 644 584 686 604 C 702 612 716 598 710 580 C 698 552 656 518 614 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 664 590 L 696 556 C 704 564 710 574 710 584 C 714 598 702 612 686 604 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Far Leg reaching forward -->
      <path d="M 392 494 C 344 514 282 526 244 514 C 228 508 220 526 232 544 C 254 574 328 574 404 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 262 518 L 266 562 C 250 560 238 552 232 544 C 220 526 228 508 244 514 Z" fill="#ffffff" ${LINE}/>

      <!-- Pegasus Body -->
      <path d="M 358 398 C 342 454 360 528 420 554 C 480 580 578 572 628 534 C 676 498 678 430 644 396 C 610 362 544 366 488 374 C 440 380 416 362 404 334 L 340 364 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Near Leg gracefully bent -->
      <path d="M 412 508 C 392 558 342 606 300 622 C 284 628 272 612 282 594 C 302 560 342 522 368 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 316 614 L 292 578 C 286 584 282 590 282 594 C 272 612 284 628 300 622 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Near Leg extending gracefully -->
      <path d="M 526 520 C 546 574 584 626 624 652 C 640 662 656 648 650 630 C 638 594 606 544 578 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 604 636 L 638 604 C 644 612 648 622 650 630 C 656 648 640 662 624 652 Z" fill="#ffffff" ${LINE}/>

      <!-- Star Cutie Mark on Flank -->
      <path d="M 606 462 L 616 484 L 640 488 L 622 504 L 626 528 L 606 516 L 586 528 L 590 504 L 572 488 L 596 484 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Front Feathered Wing (outer primary feathers + inner covert layer!) -->
      <path d="M 454 426 C 482 308 610 184 744 176 C 794 172 806 226 756 264 C 798 268 800 322 744 344 C 774 364 756 414 700 416 C 712 454 662 482 608 466 C 550 450 482 454 454 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 422 C 498 344 584 268 672 266 C 702 266 706 300 672 322 C 696 332 690 368 652 378 C 662 406 626 426 584 418 C 534 410 492 432 468 422 Z" fill="#ffffff" ${THIN}/>

      <!-- Flowing Neck Mane (3 colorable locks!) -->
      <path d="M 382 246 C 426 244 460 274 456 312 C 452 338 422 350 390 344 Z" fill="#ffffff" ${LINE}/>
      <path d="M 392 300 C 440 302 472 334 464 370 C 458 394 428 402 400 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 404 352 C 444 360 468 386 458 416 C 450 434 420 436 400 422 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck -->
      <path d="M 336 298 C 322 354 328 406 356 438 C 388 434 414 408 416 372 C 418 338 408 304 396 276 Z" fill="#ffffff" ${LINE}/>

      <!-- Ears -->
      <path d="M 352 194 C 362 142 402 138 412 184 C 416 206 402 228 380 234 Z" fill="#ffffff" ${LINE}/>
      <path d="M 368 198 C 374 168 394 168 398 192 C 400 204 392 214 380 218 Z" fill="#ffffff" ${THIN}/>

      <!-- Pegasus Head -->
      <path d="M 254 294 C 230 300 220 330 236 354 C 252 376 296 382 338 370 C 384 358 416 320 414 272 C 412 222 374 190 326 194 C 284 198 258 236 258 278 Z" fill="#ffffff" ${LINE}/>

      <!-- Flowing Forelock Bangs -->
      <path d="M 304 196 C 330 186 364 202 372 234 C 344 240 318 234 300 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy Cheek -->
      <ellipse cx="326" cy="324" rx="22" ry="14" fill="#ffffff" ${THIN}/>

      <!-- Expressive Eye, Nostril & Happy Smile -->
      <ellipse cx="318" cy="278" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="313" cy="270" r="5" fill="#ffffff"/>
      <path d="M 302 260 L 292 250 M 314 256 L 310 244" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <circle cx="258" cy="318" r="5" fill="#2b2236"/>
      <path d="M 244 344 Q 268 360 292 346" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'gardenfairy',
    theme: 'fairytale',
    title: 'Garden Fairy',
    emoji: '🧚‍♀️',
    accent: '#ffd4ec',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sky Sparkles -->
      <path d="M 122 140 L 134 168 L 164 174 L 134 184 L 122 212 L 110 184 L 80 174 L 110 168 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 148 L 896 176 L 926 182 L 896 192 L 884 220 L 872 192 L 842 182 L 872 176 Z" fill="#ffffff" ${THIN}/>

      <!-- Rolling Garden Hill -->
      <path d="M -10 668 Q 250 618 500 658 Q 750 698 1010 648 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Garden Flowers Left & Right -->
      <path d="M 152 686 L 152 574" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 152 646 C 110 644 96 610 120 598 C 138 590 152 618 152 646 Z" fill="#ffffff" ${THIN}/>
      <path d="M 152 646 C 194 644 208 610 184 598 C 166 590 152 618 152 646 Z" fill="#ffffff" ${THIN}/>
      <circle cx="122" cy="548" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="182" cy="548" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="152" cy="518" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="152" cy="578" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="152" cy="548" r="22" fill="#ffffff" ${THIN}/>

      <path d="M 848 686 L 848 574" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 848 646 C 806 644 792 610 816 598 C 834 590 848 618 848 646 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 646 C 890 644 904 610 880 598 C 862 590 848 618 848 646 Z" fill="#ffffff" ${THIN}/>
      <circle cx="818" cy="548" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="878" cy="548" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="848" cy="518" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="848" cy="578" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="848" cy="548" r="22" fill="#ffffff" ${THIN}/>

      <!-- Big Butterfly Fairy Wings behind her -->
      <!-- Upper Left & Right Wings -->
      <path d="M 468 410 C 378 262 204 206 168 308 C 142 384 218 476 346 476 C 406 476 446 456 468 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 410 C 622 262 796 206 832 308 C 858 384 782 476 654 476 C 594 476 554 456 532 440 Z" fill="#ffffff" ${LINE}/>
      <!-- Wing Spots Upper -->
      <circle cx="268" cy="336" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="348" cy="414" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="732" cy="336" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="652" cy="414" r="26" fill="#ffffff" ${THIN}/>

      <!-- Lower Left & Right Wings -->
      <path d="M 468 452 C 376 462 264 504 268 584 C 272 642 346 668 408 624 C 446 596 464 532 472 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 452 C 624 462 736 504 732 584 C 728 642 654 668 592 624 C 554 596 536 532 528 486 Z" fill="#ffffff" ${LINE}/>
      <circle cx="344" cy="566" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="656" cy="566" r="30" fill="#ffffff" ${THIN}/>

      <!-- Fairy Legs & Cute Slippers -->
      <path d="M 448 632 L 438 726 C 436 742 452 752 468 748 C 482 744 486 732 486 716 L 486 632 Z" fill="#ffffff" ${LINE}/>
      <path d="M 552 632 L 562 726 C 564 742 548 752 532 748 C 518 744 514 732 514 716 L 514 632 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="456" cy="738" rx="30" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="544" cy="738" rx="30" ry="18" fill="#ffffff" ${LINE}/>

      <!-- Flowing Back Hair -->
      <path d="M 386 226 C 342 268 334 366 362 436 C 402 456 598 456 638 436 C 666 366 658 268 614 226 C 578 164 422 164 386 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Magic Wand in Right Hand -->
      <path d="M 622 440 L 722 332" fill="none" stroke="#2b2236" stroke-width="11" stroke-linecap="round"/>
      <path d="M 734 264 L 750 304 L 792 310 L 760 338 L 768 380 L 734 358 L 700 380 L 708 338 L 676 310 L 718 304 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Arms -->
      <path d="M 424 398 C 380 422 356 462 362 486 C 368 502 394 500 404 482 C 414 462 428 442 444 428 Z" fill="#ffffff" ${LINE}/>
      <path d="M 576 398 C 612 418 638 438 646 454 C 654 468 632 486 616 476 C 598 464 578 444 556 428 Z" fill="#ffffff" ${LINE}/>

      <!-- Layered Petal Dress Skirt -->
      <path d="M 438 486 C 392 544 358 612 350 660 C 402 680 444 652 464 624 C 482 666 518 666 536 624 C 556 652 598 680 650 660 C 642 612 608 544 562 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Top Flower Petal Overskirt -->
      <path d="M 438 486 C 412 522 394 562 390 588 C 424 598 450 572 466 548 C 484 584 516 584 534 548 C 550 572 576 598 610 588 C 606 562 588 522 562 486 Z" fill="#ffffff" ${LINE}/>

      <!-- Fairy Bodice & Leaf Sash -->
      <path d="M 438 386 C 460 374 540 374 562 386 L 562 490 C 526 504 474 504 438 490 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 470 Q 500 492 568 470 L 564 500 Q 500 522 436 500 Z" fill="#ffffff" ${LINE}/>
      <!-- Heart Emblem on Bodice -->
      <path d="M 478 424 C 478 408 496 406 500 418 C 504 406 522 408 522 424 C 522 442 500 456 500 456 C 500 456 478 442 478 424 Z" fill="#ffffff" ${THIN}/>

      <!-- Neck & Head -->
      <rect x="478" y="344" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="264" r="98" fill="#ffffff" ${LINE}/>

      <!-- Sweeping Bangs -->
      <path d="M 402 260 C 406 190 468 164 508 168 C 492 208 454 242 402 260 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 260 C 594 190 534 164 494 168 C 512 210 548 242 598 260 Z" fill="#ffffff" ${LINE}/>

      <!-- Flower Crown on Head (3 blossoms + leaves!) -->
      <path d="M 388 188 C 362 170 372 138 402 150 C 414 156 418 176 410 190 Z" fill="#ffffff" ${THIN}/>
      <path d="M 612 188 C 638 170 628 138 598 150 C 586 156 582 176 590 190 Z" fill="#ffffff" ${THIN}/>
      <circle cx="436" cy="176" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="436" cy="176" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="564" cy="176" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="564" cy="176" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="158" r="30" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="158" r="13" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Eyes & Happy Smile -->
      <ellipse cx="440" cy="292" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="292" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="462" cy="264" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="457" cy="258" r="4.5" fill="#ffffff"/>
      <ellipse cx="538" cy="264" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="533" cy="258" r="4.5" fill="#ffffff"/>
      <path d="M 476 308 Q 500 328 524 308" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'magicwand',
    theme: 'fairytale',
    title: 'Magic Wand & Stars',
    emoji: '🪄',
    accent: '#fff0a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Swirling Magic Ribbon Trails behind wand (closed ribbons!) -->
      <path d="M 96 294 C 148 184 268 128 386 154 C 310 166 226 206 184 274 C 144 338 148 418 198 468 C 122 444 64 364 96 294 Z" fill="#ffffff" ${LINE}/>
      <path d="M 886 456 C 858 574 758 666 626 680 C 708 644 776 580 806 500 C 830 434 812 362 764 316 C 836 334 902 392 886 456 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Big Twinkling Stars -->
      <path d="M 184 104 L 200 144 L 242 150 L 210 178 L 218 220 L 184 198 L 150 220 L 158 178 L 126 150 L 168 144 Z" fill="#ffffff" ${LINE}/>
      <path d="M 832 134 L 848 174 L 890 180 L 858 208 L 866 250 L 832 228 L 798 250 L 806 208 L 774 180 L 816 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 836 566 L 850 598 L 884 602 L 858 626 L 864 658 L 836 640 L 808 658 L 814 626 L 788 602 L 822 598 Z" fill="#ffffff" ${THIN}/>

      <!-- Floating Hearts & Diamond Gems -->
      <path d="M 118 552 C 118 524 156 518 166 544 C 176 518 214 524 214 552 C 214 586 166 618 166 618 C 166 618 118 586 118 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 744 378 C 744 356 774 352 782 372 C 790 352 820 356 820 378 C 820 404 782 428 782 428 C 782 428 744 404 744 378 Z" fill="#ffffff" ${THIN}/>
      <polygon points="274,644 312,692 274,740 236,692" fill="#ffffff" ${LINE}/>
      <polygon points="736,102 764,140 736,178 708,140" fill="#ffffff" ${THIN}/>
      <circle cx="290" cy="474" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="716" cy="542" r="22" fill="#ffffff" ${THIN}/>

      <!-- Fairy Side Wings on Wand Collar -->
      <path d="M 464 384 C 380 318 282 320 264 376 C 250 420 310 462 384 446 C 422 438 450 420 468 408 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 384 C 620 318 718 320 736 376 C 750 420 690 462 616 446 C 578 438 550 420 532 408 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Ornate Wand Handle -->
      <rect x="466" y="400" width="68" height="316" rx="34" fill="#ffffff" ${LINE}/>
      <line x1="468" y1="472" x2="532" y2="472" stroke="#2b2236" stroke-width="9"/>
      <line x1="468" y1="538" x2="532" y2="538" stroke="#2b2236" stroke-width="9"/>
      <line x1="468" y1="604" x2="532" y2="604" stroke="#2b2236" stroke-width="9"/>
      <line x1="468" y1="664" x2="532" y2="664" stroke="#2b2236" stroke-width="9"/>

      <!-- Jeweled Pommel Orb at Bottom of Wand -->
      <circle cx="500" cy="722" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="722" r="20" fill="#ffffff" ${THIN}/>

      <!-- Flowing Ribbon Tails hanging from bow -->
      <path d="M 476 424 C 426 484 374 548 352 622 L 408 598 L 434 646 C 452 572 478 504 500 442 Z" fill="#ffffff" ${LINE}/>
      <path d="M 524 424 C 574 484 626 548 648 622 L 592 598 L 566 646 C 548 572 522 504 500 442 Z" fill="#ffffff" ${LINE}/>

      <!-- Royal Ribbon Bow at Collar -->
      <path d="M 484 410 C 430 356 350 374 352 430 C 354 480 430 490 484 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 410 C 570 356 650 374 648 430 C 646 480 570 490 516 434 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="422" r="30" fill="#ffffff" ${LINE}/>

      <!-- Huge Royal Star Topper (outer star + inner star + heart gem!) -->
      <path d="M 500 48 L 548 164 L 674 176 L 578 260 L 606 382 L 500 318 L 394 382 L 422 260 L 326 176 L 452 164 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 112 L 530 184 L 608 192 L 548 244 L 566 320 L 500 280 L 434 320 L 452 244 L 392 192 L 470 184 Z" fill="#ffffff" ${THIN}/>
      <!-- Center Heart Gem inside Star -->
      <path d="M 464 218 C 464 194 494 190 500 208 C 506 190 536 194 536 218 C 536 246 500 272 500 272 C 500 272 464 246 464 218 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'phoenix',
    theme: 'fairytale',
    title: 'Rainbow Phoenix',
    emoji: '🔥',
    accent: '#ffd2b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Twinkling Sky Stars -->
      <path d="M 134 148 L 150 188 L 192 194 L 160 222 L 168 264 L 134 242 L 100 264 L 108 222 L 76 194 L 118 188 Z" fill="#ffffff" ${THIN}/>
      <path d="M 866 148 L 882 188 L 924 194 L 892 222 L 900 264 L 866 242 L 832 264 L 840 222 L 808 194 L 850 188 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Fanned Rainbow Tail Feathers (5 wide plumes behind body!) -->
      <path d="M 470 480 C 314 342 156 350 124 440 C 98 512 184 590 318 584 C 386 580 434 548 470 520 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="222" cy="466" rx="44" ry="32" transform="rotate(-14 222 466)" fill="#ffffff" ${THIN}/>

      <path d="M 530 480 C 686 342 844 350 876 440 C 902 512 816 590 682 584 C 614 580 566 548 530 520 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="778" cy="466" rx="44" ry="32" transform="rotate(14 778 466)" fill="#ffffff" ${THIN}/>

      <path d="M 480 486 C 340 508 228 604 268 682 C 304 748 418 724 468 626 C 482 598 488 550 488 516 Z" fill="#ffffff" ${LINE}/>
      <circle cx="338" cy="642" r="34" fill="#ffffff" ${THIN}/>

      <path d="M 520 486 C 660 508 772 604 732 682 C 696 748 582 724 532 626 C 518 598 512 550 512 516 Z" fill="#ffffff" ${LINE}/>
      <circle cx="662" cy="642" r="34" fill="#ffffff" ${THIN}/>

      <path d="M 454 544 C 426 654 448 756 500 764 C 552 756 574 654 546 544 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="692" r="30" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Puffy Clouds on Left & Right -->
      <path d="M 60 720 C 34 720 26 680 56 664 C 54 624 104 602 142 624 C 172 594 236 608 242 648 C 276 654 286 700 256 720 Z" fill="#ffffff" ${LINE}/>
      <path d="M 744 720 C 714 700 724 654 758 648 C 764 608 828 594 858 624 C 896 602 946 624 944 664 C 974 680 966 720 940 720 Z" fill="#ffffff" ${LINE}/>

      <!-- Spread Feathered Phoenix Wings (left & right with inner layers!) -->
      <path d="M 426 420 C 360 302 226 244 178 308 C 154 340 186 384 232 396 C 194 420 218 468 272 466 C 254 504 304 532 356 510 C 392 494 416 468 430 448 Z" fill="#ffffff" ${LINE}/>
      <path d="M 422 432 C 378 362 292 328 260 364 C 244 382 268 412 302 418 C 284 446 318 470 358 456 C 388 446 410 442 422 432 Z" fill="#ffffff" ${THIN}/>

      <path d="M 574 420 C 640 302 774 244 822 308 C 846 340 814 384 768 396 C 806 420 782 468 728 466 C 746 504 696 532 644 510 C 608 494 584 468 570 448 Z" fill="#ffffff" ${LINE}/>
      <path d="M 578 432 C 622 362 708 328 740 364 C 756 382 732 412 698 418 C 716 446 682 470 642 456 C 612 446 590 442 578 432 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Phoenix Feet -->
      <path d="M 424 590 C 402 612 406 644 434 644 C 454 644 472 626 472 596 Z" fill="#ffffff" ${LINE}/>
      <path d="M 576 590 C 598 612 594 644 566 644 C 546 644 528 626 528 596 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Baby Phoenix Body -->
      <ellipse cx="500" cy="496" rx="116" ry="120" fill="#ffffff" ${LINE}/>

      <!-- Cute Scalloped Belly Patch -->
      <path d="M 432 486 C 424 544 454 596 500 596 C 546 596 576 544 568 486 C 548 504 524 494 500 478 C 476 494 452 504 432 486 Z" fill="#ffffff" ${THIN}/>

      <!-- Crown Crest Plumes on Top of Head (3 distinct feathers!) -->
      <path d="M 456 208 C 416 140 366 122 362 162 C 358 196 404 226 446 232 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 208 C 584 140 634 122 638 162 C 642 196 596 226 554 232 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 206 C 458 122 482 68 500 66 C 518 68 542 122 532 206 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Round Phoenix Head -->
      <circle cx="500" cy="306" r="118" fill="#ffffff" ${LINE}/>

      <!-- Rosy Cheeks, Eyes & Cute Smiling Beak -->
      <ellipse cx="422" cy="336" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="578" cy="336" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="452" cy="298" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="447" cy="290" r="5.5" fill="#ffffff"/>
      <ellipse cx="548" cy="298" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="543" cy="290" r="5.5" fill="#ffffff"/>
      <!-- Little Diamond Beak -->
      <path d="M 476 326 Q 500 310 524 326 L 500 362 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'wizardowl',
    theme: 'fairytale',
    title: 'Wizard Owl',
    emoji: '🦉',
    accent: '#d6ccff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Night Sky Crescent Moon & Stars -->
      <path d="M 164 94 C 102 104 66 168 90 228 C 114 288 188 308 242 272 C 182 276 136 228 140 166 C 142 134 152 112 164 94 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 126 L 868 166 L 910 172 L 878 200 L 886 242 L 852 220 L 818 242 L 826 200 L 794 172 L 836 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 134 398 L 146 426 L 176 430 L 154 450 L 160 480 L 134 464 L 108 480 L 114 450 L 92 430 L 122 426 Z" fill="#ffffff" ${THIN}/>
      <path d="M 858 364 L 870 390 L 898 396 L 870 406 L 858 432 L 846 406 L 818 396 L 846 390 Z" fill="#ffffff" ${THIN}/>

      <!-- Tree Branch stretching across bottom -->
      <path d="M -10 644 Q 300 618 540 656 Q 780 694 1010 642 L 1010 718 Q 780 766 530 726 Q 290 688 -10 718 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Leaves on Branch -->
      <path d="M 118 638 C 72 602 82 544 134 552 C 166 558 172 608 148 636 Z" fill="#ffffff" ${LINE}/>
      <path d="M 192 634 C 186 580 232 546 264 576 C 284 596 254 634 220 638 Z" fill="#ffffff" ${LINE}/>
      <path d="M 884 716 C 928 738 938 784 892 794 C 858 800 848 756 864 726 Z" fill="#ffffff" ${THIN}/>

      <!-- Magic Spellbook resting on right side of branch -->
      <path d="M 678 584 L 866 584 C 884 584 892 598 892 614 L 892 652 C 892 668 880 676 864 676 L 678 676 C 656 676 644 658 644 630 C 644 602 656 584 678 584 Z" fill="#ffffff" ${LINE}/>
      <!-- Book Pages inset -->
      <path d="M 684 606 L 888 606 L 888 654 L 684 654 C 668 654 662 642 662 630 C 662 618 668 606 684 606 Z" fill="#ffffff" ${THIN}/>
      <!-- Top Cover of Spellbook with Star -->
      <path d="M 692 520 L 882 520 L 898 588 L 674 588 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 530 L 796 550 L 818 554 L 802 568 L 806 586 L 786 576 L 766 586 L 770 568 L 754 554 L 776 550 Z" fill="#ffffff" ${THIN}/>

      <!-- Owl Wings tucked on Left & Right -->
      <path d="M 314 434 C 242 468 232 574 282 628 C 318 652 356 618 358 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 586 434 C 658 468 668 574 618 628 C 582 652 544 618 542 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Plump Round Owl Body -->
      <ellipse cx="450" cy="480" rx="164" ry="182" fill="#ffffff" ${LINE}/>

      <!-- Owl Scalloped Belly Patch -->
      <ellipse cx="450" cy="542" rx="108" ry="102" fill="#ffffff" ${THIN}/>
      <!-- Cute Belly Feather Scallops (closed little shapes!) -->
      <ellipse cx="412" cy="512" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="488" cy="512" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="450" cy="558" rx="24" ry="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="394" cy="576" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="506" cy="576" rx="20" ry="13" fill="#ffffff" ${THIN}/>

      <!-- Chunky Owl Feet gripping branch -->
      <ellipse cx="386" cy="656" rx="36" ry="22" fill="#ffffff" ${LINE}/>
      <ellipse cx="514" cy="656" rx="36" ry="22" fill="#ffffff" ${LINE}/>

      <!-- Big Round Spectacle Eye Circles -->
      <circle cx="382" cy="396" r="64" fill="#ffffff" ${LINE}/>
      <circle cx="518" cy="396" r="64" fill="#ffffff" ${LINE}/>

      <!-- Big Kawaii Owl Eyes -->
      <circle cx="386" cy="396" r="28" fill="#2b2236"/>
      <circle cx="376" cy="384" r="9" fill="#ffffff"/>
      <circle cx="514" cy="396" r="28" fill="#2b2236"/>
      <circle cx="504" cy="384" r="9" fill="#ffffff"/>

      <!-- Cute Diamond Owl Beak -->
      <polygon points="450,418 474,448 450,478 426,448" fill="#ffffff" ${LINE}/>

      <!-- Big Starry Wizard Hat on Top of Owl -->
      <!-- Wide Curved Hat Brim -->
      <ellipse cx="450" cy="306" rx="210" ry="52" fill="#ffffff" ${LINE}/>
      <!-- Tall Pointy Crooked Wizard Hat Cone -->
      <path d="M 326 296 C 350 184 422 86 534 52 C 586 38 614 66 594 98 C 566 142 560 218 574 296 Q 450 326 326 296 Z" fill="#ffffff" ${LINE}/>
      <!-- Hat Ribbon Band -->
      <path d="M 332 260 Q 450 288 568 260 L 574 296 Q 450 326 326 296 Z" fill="#ffffff" ${LINE}/>
      <!-- Hat Buckle / Gem -->
      <rect x="424" y="264" width="52" height="44" rx="12" fill="#ffffff" ${THIN}/>
      <!-- Star & Moon Decorations on Wizard Hat -->
      <path d="M 464 134 L 476 164 L 508 168 L 484 188 L 490 220 L 464 202 L 438 220 L 444 188 L 420 168 L 452 164 Z" fill="#ffffff" ${THIN}/>
      <circle cx="394" cy="220" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="534" cy="198" r="14" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'potionbottle',
    theme: 'fairytale',
    title: 'Magic Potion',
    emoji: '🧪',
    accent: '#c8f5ea',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Magical Floating Stars & Hearts around Bottle -->
      <path d="M 154 176 L 170 216 L 212 222 L 180 250 L 188 292 L 154 270 L 120 292 L 128 250 L 96 222 L 138 216 Z" fill="#ffffff" ${LINE}/>
      <path d="M 846 176 L 862 216 L 904 222 L 872 250 L 880 292 L 846 270 L 812 292 L 820 250 L 788 222 L 830 216 Z" fill="#ffffff" ${LINE}/>
      <path d="M 118 450 C 118 424 154 420 162 444 C 170 420 206 424 206 450 C 206 480 162 510 162 510 C 162 510 118 480 118 450 Z" fill="#ffffff" ${LINE}/>
      <path d="M 794 450 C 794 424 830 420 838 444 C 846 420 882 424 882 450 C 882 480 838 510 838 510 C 838 510 794 480 794 450 Z" fill="#ffffff" ${LINE}/>

      <!-- Bubbling Sparkles rising near top -->
      <circle cx="348" cy="126" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="652" cy="126" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="302" cy="212" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="698" cy="212" r="18" fill="#ffffff" ${THIN}/>

      <!-- Cozy Potion Shelf / Tabletop -->
      <path d="M -10 688 L 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Little Crystal Gems sitting on Table -->
      <polygon points="154,688 184,598 226,626 232,688" fill="#ffffff" ${LINE}/>
      <polygon points="846,688 816,598 774,626 768,688" fill="#ffffff" ${LINE}/>

      <!-- Cork Stopper plugged into bottle neck -->
      <path d="M 434 102 C 434 78 462 66 500 66 C 538 66 566 78 566 102 L 552 198 L 448 198 Z" fill="#ffffff" ${LINE}/>

      <!-- Bottle Neck & Glass Lip Rim -->
      <rect x="444" y="196" width="112" height="118" fill="#ffffff" ${LINE}/>
      <rect x="416" y="176" width="168" height="44" rx="22" fill="#ffffff" ${LINE}/>

      <!-- Big Chunky Heart-Shaped Crystal Potion Bottle -->
      <path d="M 500 342 C 434 268 258 286 244 434 C 232 560 368 676 500 726 C 632 676 768 560 756 434 C 742 286 566 268 500 342 Z" fill="#ffffff" ${LINE}/>

      <!-- Wavy Magic Potion Liquid inside Heart Bottle (closed inner liquid shape!) -->
      <path d="M 278 468 Q 350 432 426 468 Q 500 504 574 468 Q 650 432 722 468 C 712 568 604 656 500 696 C 396 656 288 568 278 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Potion Bubbles inside the liquid -->
      <circle cx="348" cy="524" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="652" cy="524" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="384" cy="586" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="616" cy="586" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="648" r="18" fill="#ffffff" ${THIN}/>

      <!-- Glass Shine Highlight on upper left of bottle -->
      <ellipse cx="328" cy="390" rx="26" ry="44" transform="rotate(24 328 390)" fill="#ffffff" ${THIN}/>

      <!-- Ribbon Bow tied around Bottle Neck -->
      <path d="M 444 266 C 392 222 328 242 332 288 C 336 330 398 334 446 292 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 266 C 608 222 672 242 668 288 C 664 330 602 334 554 292 Z" fill="#ffffff" ${LINE}/>
      <rect x="434" y="256" width="132" height="44" rx="22" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="278" r="24" fill="#ffffff" ${THIN}/>

      <!-- Cute Star Potion Label Badge on Front -->
      <rect x="404" y="458" width="192" height="156" rx="34" fill="#ffffff" ${LINE}/>
      <!-- Cute Star Crest on Label -->
      <path d="M 500 478 L 516 516 L 558 522 L 526 550 L 534 590 L 500 568 L 466 590 L 474 550 L 442 522 L 484 516 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'crystalcave',
    theme: 'fairytale',
    title: 'Crystal Gem Cave',
    emoji: '💎',
    accent: '#c8eaff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Arching Cave Ceiling Frame with Stalactites -->
      <path d="M -10 -10 L 1010 -10 L 1010 218 C 930 168 854 114 786 154 L 748 106 C 680 154 624 88 554 116 L 500 70 L 446 116 C 376 88 320 154 252 106 L 214 154 C 146 114 70 168 -10 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Twinkling Magic Cave Stars -->
      <path d="M 500 132 L 514 166 L 550 172 L 522 196 L 530 232 L 500 212 L 470 232 L 478 196 L 450 172 L 486 166 Z" fill="#ffffff" ${THIN}/>
      <path d="M 272 224 L 284 252 L 314 256 L 290 276 L 296 306 L 272 290 L 248 306 L 254 276 L 230 256 L 260 252 Z" fill="#ffffff" ${THIN}/>
      <path d="M 736 220 L 748 248 L 778 252 L 754 272 L 760 302 L 736 286 L 712 302 L 718 272 L 694 252 L 724 248 Z" fill="#ffffff" ${THIN}/>

      <!-- Rocky Cave Floor -->
      <path d="M -10 648 Q 250 612 500 646 Q 750 680 1010 638 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Glowing Crystal Cluster Left (3 faceted prisms!) -->
      <polygon points="104,678 52,418 112,334 182,402 186,678" fill="#ffffff" ${LINE}/>
      <line x1="112" y1="334" x2="132" y2="678" stroke="#2b2236" stroke-width="8"/>
      <polygon points="164,686 144,484 202,418 258,484 242,686" fill="#ffffff" ${LINE}/>
      <line x1="202" y1="418" x2="202" y2="686" stroke="#2b2236" stroke-width="8"/>
      <polygon points="48,700 22,554 78,510 132,566 118,700" fill="#ffffff" ${LINE}/>

      <!-- Giant Glowing Crystal Cluster Right (3 faceted prisms!) -->
      <polygon points="896,678 948,418 888,334 818,402 814,678" fill="#ffffff" ${LINE}/>
      <line x1="888" y1="334" x2="868" y2="678" stroke="#2b2236" stroke-width="8"/>
      <polygon points="836,686 856,484 798,418 742,484 758,686" fill="#ffffff" ${LINE}/>
      <line x1="798" y1="418" x2="798" y2="686" stroke="#2b2236" stroke-width="8"/>
      <polygon points="952,700 978,554 922,510 868,566 882,700" fill="#ffffff" ${LINE}/>

      <!-- Friendly Tiny Unicorn peeking out from behind the treasure chest! -->
      <!-- Unicorn Horn -->
      <path d="M 556 322 L 584 216 L 614 322 Z" fill="#ffffff" ${LINE}/>
      <line x1="568" y1="274" x2="602" y2="274" stroke="#2b2236" stroke-width="8"/>
      <!-- Unicorn Ears -->
      <path d="M 518 358 L 494 294 L 556 326 Z" fill="#ffffff" ${LINE}/>
      <path d="M 652 358 L 676 294 L 614 326 Z" fill="#ffffff" ${LINE}/>
      <!-- Unicorn Flowing Mane behind head -->
      <path d="M 638 354 C 696 364 722 418 692 468 C 668 492 634 484 624 462 Z" fill="#ffffff" ${LINE}/>
      <!-- Unicorn Head -->
      <ellipse cx="585" cy="408" rx="88" ry="82" fill="#ffffff" ${LINE}/>
      <!-- Cute Bangs -->
      <path d="M 526 336 C 556 312 614 312 644 336 C 616 366 554 366 526 336 Z" fill="#ffffff" ${LINE}/>
      <!-- Snout, Rosy Cheeks, Sparkling Eyes & Smile -->
      <ellipse cx="585" cy="448" rx="54" ry="34" fill="#ffffff" ${THIN}/>
      <ellipse cx="526" cy="422" rx="15" ry="10" fill="#ffffff" ${THIN}/>
      <ellipse cx="644" cy="422" rx="15" ry="10" fill="#ffffff" ${THIN}/>
      <ellipse cx="548" cy="396" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="544" cy="390" r="4" fill="#ffffff"/>
      <ellipse cx="622" cy="396" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="618" cy="390" r="4" fill="#ffffff"/>
      <path d="M 566 456 Q 585 474 604 456" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Open Treasure Chest Lid (behind treasure!) -->
      <path d="M 294 494 C 294 378 368 338 468 338 C 568 338 642 378 642 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 332 494 C 332 414 388 378 468 378 C 548 378 604 414 604 494 Z" fill="#ffffff" ${THIN}/>

      <!-- Overflowing Gems & Pearls inside Treasure Chest -->
      <polygon points="366,442 406,490 366,534 326,490" fill="#ffffff" ${LINE}/>
      <polygon points="468,424 514,478 468,530 422,478" fill="#ffffff" ${LINE}/>
      <polygon points="562,448 600,494 562,536 524,494" fill="#ffffff" ${LINE}/>
      <circle cx="416" cy="496" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="518" cy="496" r="24" fill="#ffffff" ${THIN}/>

      <!-- Treasure Chest Box Front -->
      <rect x="282" y="494" width="372" height="194" rx="22" fill="#ffffff" ${LINE}/>
      <!-- Metal Straps on Chest -->
      <rect x="334" y="494" width="44" height="194" fill="#ffffff" ${THIN}/>
      <rect x="558" y="494" width="44" height="194" fill="#ffffff" ${THIN}/>
      <!-- Chest Horizontal Rim -->
      <rect x="274" y="494" width="388" height="40" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Cute Heart Lock Plate on Front of Chest -->
      <path d="M 434 552 C 434 532 462 528 468 544 C 474 528 502 532 502 552 C 502 578 468 602 468 602 C 468 602 434 578 434 552 Z" fill="#ffffff" ${LINE}/>

      <!-- Tiny Unicorn's Cute Hooves peeking over Chest Edge -->
      <ellipse cx="590" cy="496" rx="28" ry="20" fill="#ffffff" ${LINE}/>
      <ellipse cx="642" cy="508" rx="26" ry="18" fill="#ffffff" ${LINE}/>

      <!-- Loose Sparkling Gems on Cave Floor -->
      <polygon points="312,724 348,754 312,784 276,754" fill="#ffffff" ${THIN}/>
      <polygon points="692,718 728,748 692,778 656,748" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'rainbowbridge',
    theme: 'fairytale',
    title: 'Rainbow Cloud Castle',
    emoji: '🌈',
    accent: '#ffd8f0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Happy Smiling Sun in Upper Left Sky -->
      <circle cx="136" cy="128" r="58" fill="#ffffff" ${LINE}/>
      <path d="M 136 42 L 136 58 M 136 198 L 136 214 M 50 128 L 66 128 M 206 128 L 222 128 M 74 66 L 86 78 M 186 178 L 198 190 M 198 66 L 186 78 M 86 178 L 74 190" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <circle cx="118" cy="120" r="6" fill="#2b2236"/>
      <circle cx="154" cy="120" r="6" fill="#2b2236"/>
      <path d="M 118 142 Q 136 158 154 142" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Twinkling Stars & Floating Hearts -->
      <path d="M 332 104 L 346 138 L 382 144 L 354 168 L 362 204 L 332 184 L 302 204 L 310 168 L 282 144 L 318 138 Z" fill="#ffffff" ${THIN}/>
      <path d="M 886 106 L 900 140 L 936 146 L 908 170 L 916 206 L 886 186 L 856 206 L 864 170 L 836 146 L 872 140 Z" fill="#ffffff" ${THIN}/>
      <path d="M 426 620 C 426 598 456 594 464 614 C 472 594 502 598 502 620 C 502 646 464 670 464 670 C 464 670 426 646 426 620 Z" fill="#ffffff" ${THIN}/>

      <!-- Sweeping 5-Band Rainbow Arch connecting Left Cloud to Castle Cloud! -->
      <path d="M 70 640 A 380 380 0 0 1 830 640 L 784 640 A 334 334 0 0 0 116 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 116 640 A 334 334 0 0 1 784 640 L 738 640 A 288 288 0 0 0 162 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 162 640 A 288 288 0 0 1 738 640 L 692 640 A 242 242 0 0 0 208 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 208 640 A 242 242 0 0 1 692 640 L 646 640 A 196 196 0 0 0 254 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 254 640 A 196 196 0 0 1 646 640 L 600 640 A 150 150 0 0 0 300 640 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Mini Turret Castle perched on the Right Cloud! -->
      <!-- Center Tall Castle Spire -->
      <rect x="646" y="218" width="96" height="170" fill="#ffffff" ${LINE}/>
      <polygon points="632,222 694,106 756,222" fill="#ffffff" ${LINE}/>
      <line x1="694" y1="106" x2="694" y2="62" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 694 64 L 748 80 L 694 96 Z" fill="#ffffff" ${THIN}/>
      <path d="M 674 306 L 674 274 A 20 20 0 0 1 714 274 L 714 306 Z" fill="#ffffff" ${THIN}/>

      <!-- Left & Right Mini Turrets -->
      <rect x="524" y="314" width="76" height="214" fill="#ffffff" ${LINE}/>
      <polygon points="510,318 562,216 614,318" fill="#ffffff" ${LINE}/>
      <line x1="562" y1="216" x2="562" y2="178" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 562 180 L 604 192 L 562 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 546 404 L 546 376 A 16 16 0 0 1 578 376 L 578 404 Z" fill="#ffffff" ${THIN}/>

      <rect x="788" y="314" width="76" height="214" fill="#ffffff" ${LINE}/>
      <polygon points="774,318 826,216 878,318" fill="#ffffff" ${LINE}/>
      <line x1="826" y1="216" x2="826" y2="178" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 826 180 L 868 192 L 826 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 810 404 L 810 376 A 16 16 0 0 1 842 376 L 842 404 Z" fill="#ffffff" ${THIN}/>

      <!-- Main Mini Castle Wall with Battlements -->
      <path d="M 600 368 L 600 342 L 632 342 L 632 368 L 664 368 L 664 342 L 724 342 L 724 368 L 756 368 L 756 342 L 788 342 L 788 532 L 600 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Heart Crest & Arched Castle Gate -->
      <path d="M 672 396 C 672 382 690 378 694 390 C 698 378 716 382 716 396 C 716 414 694 428 694 428 C 694 428 672 414 672 396 Z" fill="#ffffff" ${THIN}/>
      <path d="M 652 532 L 652 480 A 42 42 0 0 1 736 480 L 736 532 Z" fill="#ffffff" ${LINE}/>
      <line x1="694" y1="438" x2="694" y2="532" stroke="#2b2236" stroke-width="7"/>

      <!-- Giant Fluffy Cloud Platform under Castle (Right) -->
      <path d="M 526 676 C 482 676 468 622 508 600 C 498 548 564 514 614 544 C 652 502 740 502 778 544 C 826 516 894 548 886 600 C 928 622 914 676 868 676 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Fluffy Cloud at Left End of Rainbow -->
      <path d="M 66 718 C 30 718 22 668 58 648 C 52 598 112 566 158 594 C 194 554 274 562 294 612 C 344 618 358 680 318 712 C 302 718 278 718 250 718 Z" fill="#ffffff" ${LINE}/>

      <!-- Extra Floating Fluffy Cloud Lower Right -->
      <path d="M 642 764 C 618 764 612 732 638 720 C 638 688 680 672 710 692 C 736 668 790 680 794 714 C 824 720 832 754 806 764 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  }
];
