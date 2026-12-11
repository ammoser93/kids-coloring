// Original hand-crafted SVG coloring pages (1000x800) with crisp closed shapes and painter-order occlusion

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const COLORING_PAGES = [
  {
    id: 'unicorn',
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
  }
];
