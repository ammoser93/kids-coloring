// Original hand-crafted Paw Patrol SVG coloring pages (1000x800) with crisp closed shapes and painter-order occlusion

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const PAW_PATROL_PAGES = [
  {
    id: 'paw-lookout',
    theme: 'paw-patrol',
    title: 'Rescue Lookout Tower',
    emoji: '🗼',
    accent: '#cce6ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sun -->
      <circle cx="145" cy="135" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 145 52 L 158 76 L 132 76 Z" fill="#ffffff" ${THIN}/>
      <path d="M 145 218 L 158 194 L 132 194 Z" fill="#ffffff" ${THIN}/>
      <path d="M 62 135 L 86 122 L 86 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 228 135 L 204 122 L 204 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 76 L 110 88 L 96 104 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 76 L 194 104 L 180 88 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 194 L 96 166 L 110 182 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 194 L 180 182 L 194 166 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 85 335 C 62 335 52 302 78 288 C 74 256 114 238 144 256 C 166 232 216 244 222 276 C 250 280 258 316 236 332 C 226 335 202 335 180 335 Z" fill="#ffffff" ${LINE}/>
      <path d="M 745 225 C 722 225 712 192 738 178 C 734 146 774 128 804 146 C 826 122 878 134 884 166 C 912 170 920 206 898 222 C 888 225 864 225 842 225 Z" fill="#ffffff" ${LINE}/>

      <!-- Rolling Grassy Hill -->
      <path d="M -10 645 Q 240 570 500 605 Q 760 640 1010 585 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Slide Back Loop (behind tower) -->
      <path d="M 355 372 C 255 390 255 462 355 480 L 355 438 C 308 428 308 410 355 404 Z" fill="#ffffff" ${LINE}/>

      <!-- Lookout Tower Base & Shaft -->
      <path d="M 355 660 L 385 300 L 555 300 L 585 660 Q 470 695 355 660 Z" fill="#ffffff" ${LINE}/>

      <!-- Curved Front Glass Elevator Strip -->
      <rect x="444" y="328" width="52" height="225" rx="22" fill="#ffffff" ${THIN}/>

      <!-- Arched Entry Door at Base -->
      <path d="M 426 668 L 426 592 C 426 562 514 562 514 592 L 514 668 Q 470 680 426 668 Z" fill="#ffffff" ${LINE}/>
      <circle cx="492" cy="628" r="8" fill="#ffffff" ${THIN}/>

      <!-- Wrap-around Rescue Slide (front sweep & landing ramp) -->
      <path d="M 552 342 C 668 358 688 430 575 468 C 460 506 340 518 350 458 C 356 426 420 428 492 414 C 556 402 605 386 548 374 Z" fill="#ffffff" ${LINE}/>
      <path d="M 548 474 C 660 478 732 536 785 628 L 732 642 C 686 566 626 520 532 516 Z" fill="#ffffff" ${LINE}/>
      <rect x="722" y="618" width="74" height="36" rx="14" fill="#ffffff" ${LINE}/>
      <!-- Slide Support Post -->
      <rect x="652" y="555" width="24" height="82" rx="8" fill="#ffffff" ${THIN}/>

      <!-- Observation Deck Support Rim -->
      <path d="M 310 302 L 630 302 L 602 340 L 338 340 Z" fill="#ffffff" ${LINE}/>

      <!-- Observation Deck Room -->
      <rect x="305" y="210" width="330" height="92" rx="18" fill="#ffffff" ${LINE}/>
      <!-- Observation Windows -->
      <rect x="332" y="228" width="76" height="54" rx="12" fill="#ffffff" ${THIN}/>
      <rect x="432" y="228" width="76" height="54" rx="12" fill="#ffffff" ${THIN}/>
      <rect x="532" y="228" width="76" height="54" rx="12" fill="#ffffff" ${THIN}/>

      <!-- Domed Roof & Periscope Spire -->
      <path d="M 278 214 Q 470 110 662 214 Z" fill="#ffffff" ${LINE}/>
      <rect x="454" y="88" width="32" height="56" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 454 96 C 454 66 516 66 516 96 L 516 112 L 486 112 L 486 98 Z" fill="#ffffff" ${LINE}/>
      <circle cx="516" cy="100" r="14" fill="#ffffff" ${THIN}/>

      <!-- Iconic Big Paw Shield Sign on Tower -->
      <path d="M 412 365 Q 470 348 528 365 L 522 444 Q 470 486 418 444 Z" fill="#ffffff" ${LINE}/>
      <path d="M 448 430 C 444 414 456 404 470 404 C 484 404 496 414 492 430 C 489 442 478 446 470 442 C 462 446 451 442 448 430 Z" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="392" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="462" cy="382" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="478" cy="382" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="494" cy="392" r="10" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Hill Bushes -->
      <path d="M 105 685 C 88 685 82 652 108 640 C 110 610 152 602 174 624 C 198 606 238 622 238 652 C 258 658 258 685 236 685 Z" fill="#ffffff" ${LINE}/>
      <path d="M 815 692 C 798 692 792 660 818 648 C 820 620 860 612 882 634 C 906 616 942 632 942 662 C 960 668 960 692 938 692 Z" fill="#ffffff" ${LINE}/>

      <!-- Winding Path on Grass -->
      <path d="M 426 668 C 405 715 340 755 295 810 L 535 810 C 525 750 515 710 514 668 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'paw-chase',
    theme: 'paw-patrol',
    title: 'Chase (Police Pup)',
    emoji: '🚔',
    accent: '#b8d8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ground Meadow -->
      <path d="M -10 665 Q 500 625 1010 665 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Stars -->
      <path d="M 145 145 L 160 182 L 200 186 L 170 212 L 178 252 L 145 230 L 112 252 L 120 212 L 90 186 L 130 182 Z" fill="#ffffff" ${LINE}/>
      <path d="M 855 155 L 870 192 L 910 196 L 880 222 L 888 262 L 855 240 L 822 262 L 830 222 L 800 196 L 840 192 Z" fill="#ffffff" ${LINE}/>

      <!-- Decorative Paw Prints -->
      <g>
        <ellipse cx="165" cy="540" rx="28" ry="22" fill="#ffffff" ${THIN}/>
        <circle cx="136" cy="510" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="158" cy="496" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="182" cy="498" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="200" cy="516" r="11" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="835" cy="535" rx="28" ry="22" fill="#ffffff" ${THIN}/>
        <circle cx="806" cy="505" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="828" cy="491" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="852" cy="493" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="870" cy="511" r="11" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Wagging Shepherd Tail -->
      <path d="M 605 585 C 675 585 735 535 748 465 C 756 422 715 412 698 448 C 682 484 652 522 602 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Haunches & Paws -->
      <path d="M 358 552 C 318 575 316 655 362 678 L 418 678 L 418 585 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 552 C 682 575 684 655 638 678 L 582 678 L 582 585 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="362" cy="672" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="638" cy="672" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Rescue Police Vest Body -->
      <path d="M 378 446 C 354 510 358 606 396 652 L 604 652 C 642 606 646 510 622 446 Z" fill="#ffffff" ${LINE}/>
      <!-- Vest Center Stripe & Pockets -->
      <rect x="478" y="472" width="44" height="176" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="386" y="534" width="66" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="548" y="534" width="66" height="58" rx="14" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Paws -->
      <path d="M 412 560 L 404 686 C 404 708 468 708 468 686 L 468 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 560 L 532 686 C 532 708 596 708 596 686 L 588 560 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="436" cy="690" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="564" cy="690" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <path d="M 422 688 L 422 712 M 450 688 L 450 712 M 550 688 L 550 712 M 578 688 L 578 712" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Collar & Shield Badge -->
      <path d="M 392 430 Q 500 468 608 430 L 600 470 Q 500 506 400 470 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 472 Q 500 460 536 472 L 530 526 Q 500 554 470 526 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 482 L 506 498 L 522 500 L 510 510 L 514 526 L 500 517 L 486 526 L 490 510 L 478 500 L 494 498 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Pointy German Shepherd Ears -->
      <path d="M 366 284 L 288 124 L 428 210 Z" fill="#ffffff" ${LINE}/>
      <path d="M 368 264 L 318 164 L 406 218 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 284 L 712 124 L 572 210 Z" fill="#ffffff" ${LINE}/>
      <path d="M 632 264 L 682 164 L 594 218 Z" fill="#ffffff" ${THIN}/>

      <!-- Pup Head -->
      <path d="M 346 312 C 344 234 408 192 500 192 C 592 192 656 234 654 312 C 652 396 592 446 500 446 C 408 446 348 396 346 312 Z" fill="#ffffff" ${LINE}/>

      <!-- Tan Shepherd Muzzle Mask -->
      <path d="M 390 366 C 390 326 436 318 468 326 C 482 308 518 308 532 326 C 564 318 610 326 610 366 C 610 418 558 442 500 442 C 442 442 390 418 390 366 Z" fill="#ffffff" ${THIN}/>

      <!-- Police Peaked Cap -->
      <path d="M 382 194 L 366 112 Q 500 72 634 112 L 618 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 188 Q 500 166 622 188 L 626 216 Q 500 194 374 216 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Visor -->
      <path d="M 366 214 Q 500 190 634 214 Q 580 256 500 256 Q 420 256 366 214 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Star Emblem -->
      <circle cx="500" cy="144" r="32" fill="#ffffff" ${THIN}/>
      <path d="M 500 120 L 507 136 L 524 138 L 511 149 L 515 166 L 500 156 L 485 166 L 489 149 L 476 138 L 493 136 Z" fill="#ffffff" ${THIN}/>

      <!-- Eyes, Brows, Nose & Happy Smile -->
      <ellipse cx="436" cy="306" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="430" cy="297" r="7" fill="#ffffff"/>
      <ellipse cx="564" cy="306" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="558" cy="297" r="7" fill="#ffffff"/>
      <path d="M 408 274 Q 436 260 458 274 M 542 274 Q 564 260 592 274" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Nose & Tongue Smile -->
      <path d="M 474 344 C 474 330 526 330 526 344 C 526 362 508 372 500 372 C 492 372 474 362 474 344 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 388 Q 500 412 536 388" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 484 398 C 484 426 516 426 516 398 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-marshall',
    theme: 'paw-patrol',
    title: 'Marshall (Fire Pup)',
    emoji: '🚒',
    accent: '#ffd0d0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ground Line -->
      <path d="M -10 668 Q 500 638 1010 668 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Fire Hydrant on Left -->
      <rect x="112" y="636" width="116" height="32" rx="12" fill="#ffffff" ${LINE}/>
      <rect x="128" y="492" width="84" height="146" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="92" y="534" width="38" height="36" rx="10" fill="#ffffff" ${LINE}/>
      <rect x="210" y="534" width="38" height="36" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 118 494 Q 170 432 222 494 Z" fill="#ffffff" ${LINE}/>
      <circle cx="170" cy="450" r="14" fill="#ffffff" ${THIN}/>

      <!-- Splashy Water Droplets -->
      <path d="M 172 346 C 172 346 204 386 204 406 C 204 424 190 436 172 436 C 154 436 140 424 140 406 C 140 386 172 346 172 346 Z" fill="#ffffff" ${THIN}/>
      <path d="M 244 268 C 244 268 270 302 270 318 C 270 332 258 342 244 342 C 230 342 218 332 218 318 C 218 302 244 268 244 268 Z" fill="#ffffff" ${THIN}/>
      <path d="M 116 276 C 116 276 140 306 140 322 C 140 334 128 344 116 344 C 104 344 92 334 92 322 C 92 306 116 276 116 276 Z" fill="#ffffff" ${THIN}/>

      <!-- Stars on Right -->
      <path d="M 852 178 L 866 212 L 902 216 L 874 240 L 882 276 L 852 256 L 822 276 L 830 240 L 802 216 L 838 212 Z" fill="#ffffff" ${LINE}/>

      <!-- Spotted Wagging Tail -->
      <path d="M 632 586 C 708 584 768 532 778 468 C 784 428 742 424 726 458 C 712 490 682 526 630 538 Z" fill="#ffffff" ${LINE}/>
      <circle cx="732" cy="494" r="14" fill="#ffffff" ${THIN}/>

      <!-- Back Legs & Paws -->
      <path d="M 382 556 C 344 580 344 658 390 680 L 444 680 L 444 585 Z" fill="#ffffff" ${LINE}/>
      <path d="M 664 556 C 702 580 702 658 656 680 L 602 680 L 602 585 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="388" cy="674" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="658" cy="674" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Firefighter Rescue Vest -->
      <path d="M 404 452 C 380 514 384 610 420 656 L 626 656 C 662 610 666 514 642 452 Z" fill="#ffffff" ${LINE}/>
      <!-- Reflective Safety Stripes -->
      <rect x="394" y="544" width="258" height="28" rx="8" fill="#ffffff" ${THIN}/>
      <rect x="398" y="592" width="250" height="28" rx="8" fill="#ffffff" ${THIN}/>

      <!-- Front Legs with Dalmatian Spots -->
      <path d="M 436 566 L 428 690 C 428 712 492 712 492 690 L 492 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 554 566 L 554 690 C 554 712 618 712 618 690 L 610 566 Z" fill="#ffffff" ${LINE}/>
      <circle cx="462" cy="616" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="586" cy="634" r="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="692" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="586" cy="692" rx="44" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Collar & Flame Shield Badge -->
      <path d="M 416 438 Q 523 476 630 438 L 622 478 Q 523 514 424 478 Z" fill="#ffffff" ${LINE}/>
      <path d="M 488 478 Q 523 466 558 478 L 552 532 Q 523 560 494 532 Z" fill="#ffffff" ${LINE}/>
      <path d="M 523 486 C 538 504 542 522 523 534 C 504 522 508 504 523 486 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Floppy Spotted Dalmatian Ears -->
      <path d="M 382 262 C 322 280 302 368 326 424 C 344 462 396 446 402 394 Z" fill="#ffffff" ${LINE}/>
      <circle cx="352" cy="348" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="366" cy="404" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 664 262 C 724 280 744 368 720 424 C 702 462 650 446 644 394 Z" fill="#ffffff" ${LINE}/>
      <circle cx="692" cy="348" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="678" cy="404" r="14" fill="#ffffff" ${THIN}/>

      <!-- Dalmatian Head -->
      <path d="M 378 320 C 378 242 436 202 523 202 C 610 202 668 242 668 320 C 668 400 612 450 523 450 C 434 450 378 400 378 320 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Cheek Dalmatian Spots -->
      <circle cx="422" cy="382" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="624" cy="370" r="17" fill="#ffffff" ${THIN}/>

      <!-- Iconic Big Firefighter Helmet -->
      <!-- Back Wide Brim -->
      <path d="M 332 246 C 332 204 416 184 523 184 C 630 184 714 204 714 246 C 714 274 672 284 646 274 C 618 240 428 240 400 274 C 374 284 332 274 332 246 Z" fill="#ffffff" ${LINE}/>
      <!-- Helmet Dome -->
      <path d="M 380 228 C 380 122 442 86 523 86 C 604 86 666 122 666 228 Q 523 202 380 228 Z" fill="#ffffff" ${LINE}/>
      <!-- Helmet Center Ridge -->
      <path d="M 504 88 L 542 88 L 548 158 L 498 158 Z" fill="#ffffff" ${THIN}/>
      <!-- Front Helmet Shield Badge -->
      <path d="M 480 132 Q 523 118 566 132 L 560 198 Q 523 222 486 198 Z" fill="#ffffff" ${LINE}/>
      <circle cx="523" cy="168" r="18" fill="#ffffff" ${THIN}/>

      <!-- Eyes, Nose & Cheerful Grin -->
      <ellipse cx="464" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="458" cy="308" r="7" fill="#ffffff"/>
      <ellipse cx="582" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="576" cy="308" r="7" fill="#ffffff"/>

      <ellipse cx="523" cy="356" rx="26" ry="18" fill="#ffffff" ${THIN}/>
      <path d="M 484 394 Q 523 424 562 394" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 505 406 C 505 434 541 434 541 406 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-skye',
    theme: 'paw-patrol',
    title: 'Skye (Flying Pup)',
    emoji: '🚁',
    accent: '#ffcce8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 70 230 C 46 230 38 196 64 182 C 62 150 102 134 132 152 C 154 128 206 140 212 172 C 238 176 246 212 224 226 C 214 230 190 230 168 230 Z" fill="#ffffff" ${LINE}/>
      <path d="M 754 220 C 730 220 722 186 748 172 C 746 140 786 124 816 142 C 838 118 890 130 896 162 C 922 166 930 202 908 216 C 898 220 874 220 852 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 96 710 C 66 710 54 668 88 652 C 88 614 138 596 172 618 C 200 586 266 598 274 638 C 308 644 316 692 288 708 Z" fill="#ffffff" ${LINE}/>
      <path d="M 692 712 C 662 712 650 670 684 654 C 684 616 734 598 768 620 C 796 588 862 600 870 640 C 904 646 912 694 884 710 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Stars -->
      <path d="M 278 134 L 290 164 L 322 168 L 296 188 L 304 220 L 278 202 L 252 220 L 260 188 L 234 168 L 266 164 Z" fill="#ffffff" ${THIN}/>
      <path d="M 728 134 L 740 164 L 772 168 L 746 188 L 754 220 L 728 202 L 702 220 L 710 188 L 684 168 L 716 164 Z" fill="#ffffff" ${THIN}/>
      <path d="M 142 512 L 154 538 L 182 544 L 154 554 L 142 582 L 130 554 L 102 544 L 130 538 Z" fill="#ffffff" ${THIN}/>
      <path d="M 862 512 L 874 538 L 902 544 L 874 554 L 862 582 L 850 554 L 822 544 L 850 538 Z" fill="#ffffff" ${THIN}/>

      <!-- Winged Jetpack Wings (Spread Wide!) -->
      <path d="M 420 456 C 308 380 166 364 102 406 C 90 434 128 468 186 472 C 138 494 148 534 218 532 C 194 558 228 584 304 562 C 358 546 402 524 426 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 580 456 C 692 380 834 364 898 406 C 910 434 872 468 814 472 C 862 494 852 534 782 532 C 806 558 772 584 696 562 C 642 546 598 524 574 504 Z" fill="#ffffff" ${LINE}/>
      <!-- Wing Stripe Details -->
      <path d="M 380 468 C 306 426 218 416 158 432 C 204 456 296 476 376 492 Z" fill="#ffffff" ${THIN}/>
      <path d="M 620 468 C 694 426 782 416 842 432 C 796 456 704 476 624 492 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Tail -->
      <path d="M 578 602 C 632 612 670 658 646 694 C 626 720 584 700 572 652 Z" fill="#ffffff" ${LINE}/>

      <!-- Flying Outstretched Back Paws -->
      <path d="M 422 598 C 394 646 392 708 430 722 C 464 734 488 696 486 632 Z" fill="#ffffff" ${LINE}/>
      <path d="M 578 598 C 606 646 608 708 570 722 C 536 734 512 696 514 632 Z" fill="#ffffff" ${LINE}/>

      <!-- Aviation Vest Body -->
      <path d="M 404 438 C 386 502 396 598 446 638 L 554 638 C 604 598 614 502 596 438 Z" fill="#ffffff" ${LINE}/>
      <rect x="480" y="468" width="40" height="168" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Joyful Outstretched Front Paws -->
      <path d="M 412 486 C 344 506 296 544 308 578 C 320 608 378 596 426 550 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 486 C 656 506 704 544 692 578 C 680 608 622 596 574 550 Z" fill="#ffffff" ${LINE}/>

      <!-- Collar & Wing Shield Tag -->
      <path d="M 412 426 Q 500 462 588 426 L 580 462 Q 500 494 420 462 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 468 Q 500 456 532 468 L 526 518 Q 500 544 474 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 494 L 520 494 L 500 478 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Wavy Cockapoo Ears -->
      <path d="M 366 266 C 322 256 290 294 308 326 C 284 352 296 396 332 404 C 324 436 364 452 392 426 C 406 410 402 360 390 296 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 266 C 678 256 710 294 692 326 C 716 352 704 396 668 404 C 676 436 636 452 608 426 C 594 410 598 360 610 296 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Cockapoo Head -->
      <path d="M 368 318 C 368 242 424 198 500 198 C 576 198 632 242 632 318 C 632 394 580 438 500 438 C 420 438 368 394 368 318 Z" fill="#ffffff" ${LINE}/>

      <!-- Aviator Helmet & Big Flight Goggles -->
      <path d="M 368 264 C 366 156 426 112 500 112 C 574 112 634 156 632 264 C 608 230 564 218 500 218 C 436 218 392 230 368 264 Z" fill="#ffffff" ${LINE}/>
      <!-- Goggle Strap & Bridge -->
      <rect x="366" y="196" width="268" height="30" rx="12" fill="#ffffff" ${THIN}/>
      <!-- Goggle Frames & Lenses -->
      <circle cx="446" cy="212" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="446" cy="212" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="554" cy="212" r="46" fill="#ffffff" ${LINE}/>
      <circle cx="554" cy="212" r="28" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Forehead Tuft -->
      <path d="M 468 248 C 482 228 518 228 532 248 C 516 266 484 266 468 248 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks -->
      <ellipse cx="408" cy="364" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="592" cy="364" rx="22" ry="14" fill="#ffffff" ${THIN}/>

      <!-- Big Sparkling Eyes with Lashes -->
      <ellipse cx="444" cy="322" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="438" cy="313" r="7" fill="#ffffff"/>
      <path d="M 424 302 L 408 292 M 434 294 L 424 280" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="556" cy="322" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="550" cy="313" r="7" fill="#ffffff"/>
      <path d="M 576 302 L 592 292 M 566 294 L 576 280" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Cute Nose & Sweet Smile -->
      <path d="M 482 354 C 482 342 518 342 518 354 C 518 368 506 376 500 376 C 494 376 482 368 482 354 Z" fill="#ffffff" ${THIN}/>
      <path d="M 468 394 Q 500 416 532 394" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-rubble',
    theme: 'paw-patrol',
    title: 'Rubble (Builder Pup)',
    emoji: '🚜',
    accent: '#fff0a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Dirt Construction Ground -->
      <path d="M -10 662 Q 300 622 650 652 Q 860 672 1010 640 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Stars -->
      <path d="M 148 158 L 162 192 L 198 196 L 170 220 L 178 256 L 148 236 L 118 256 L 126 220 L 98 196 L 134 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 152 L 866 186 L 902 190 L 874 214 L 882 250 L 852 230 L 822 250 L 830 214 L 802 190 L 838 186 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Mini Digger Scoop & Arm on Right -->
      <path d="M 624 532 L 732 480 L 752 514 L 642 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 730 472 L 858 494 C 892 504 900 562 872 608 C 844 654 780 662 736 632 L 704 592 Z" fill="#ffffff" ${LINE}/>
      <!-- Scoop Teeth -->
      <polygon points="866,512 912,504 888,538" fill="#ffffff" ${THIN}/>
      <polygon points="884,548 928,554 892,580" fill="#ffffff" ${THIN}/>
      <polygon points="870,588 910,606 868,622" fill="#ffffff" ${THIN}/>
      <circle cx="744" cy="500" r="18" fill="#ffffff" ${THIN}/>

      <!-- Rocks / Dirt Mound on Left -->
      <path d="M 88 688 C 82 646 122 624 156 644 C 178 624 224 636 226 672 C 244 676 244 698 220 698 L 106 698 Z" fill="#ffffff" ${LINE}/>

      <!-- Stubby Bulldog Tail -->
      <path d="M 326 594 C 282 586 274 544 306 534 C 324 528 342 548 342 572 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Back Paws -->
      <ellipse cx="328" cy="672" rx="48" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="628" cy="672" rx="48" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Stout Builder Vest Body -->
      <path d="M 332 454 C 306 522 316 626 364 666 L 592 666 C 640 626 650 522 624 454 Z" fill="#ffffff" ${LINE}/>
      <!-- Caution Stripes & Tool Pockets -->
      <rect x="348" y="544" width="76" height="62" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="532" y="544" width="76" height="62" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="454" y="480" width="48" height="184" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Chunky Front Legs & Paws -->
      <path d="M 378 564 L 372 690 C 372 714 446 714 446 690 L 444 564 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 564 L 510 690 C 510 714 584 714 584 690 L 578 564 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="408" cy="694" rx="48" ry="30" fill="#ffffff" ${LINE}/>
      <ellipse cx="548" cy="694" rx="48" ry="30" fill="#ffffff" ${LINE}/>

      <!-- Collar & Wrench Shield Badge -->
      <path d="M 358 438 Q 478 478 598 438 L 590 478 Q 478 516 366 478 Z" fill="#ffffff" ${LINE}/>
      <path d="M 442 478 Q 478 466 514 478 L 508 534 Q 478 562 448 534 Z" fill="#ffffff" ${LINE}/>
      <rect x="470" y="490" width="16" height="44" rx="6" fill="#ffffff" ${THIN}/>
      <circle cx="478" cy="492" r="12" fill="#ffffff" ${THIN}/>

      <!-- Small Folded Bulldog Ears -->
      <path d="M 340 264 C 292 266 284 328 314 352 C 334 366 356 344 356 312 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 264 C 664 266 672 328 642 352 C 622 366 600 344 600 312 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Chubby Bulldog Head -->
      <path d="M 328 330 C 328 248 390 202 478 202 C 566 202 628 248 628 330 C 628 408 568 456 478 456 C 388 456 328 408 328 330 Z" fill="#ffffff" ${LINE}/>

      <!-- Puffy Bulldog Jowls / Muzzle -->
      <path d="M 370 378 C 370 338 418 330 478 330 C 538 330 586 338 586 378 C 586 426 536 452 478 452 C 420 452 370 426 370 378 Z" fill="#ffffff" ${THIN}/>

      <!-- Construction Hard Hat -->
      <path d="M 332 232 C 332 132 396 92 478 92 C 560 92 624 132 624 232 Z" fill="#ffffff" ${LINE}/>
      <path d="M 454 94 L 502 94 L 508 214 L 448 214 Z" fill="#ffffff" ${THIN}/>
      <!-- Hard Hat Brim -->
      <path d="M 306 232 Q 478 206 650 232 Q 644 264 478 258 Q 312 264 306 232 Z" fill="#ffffff" ${LINE}/>
      <!-- Hard Hat Front Badge -->
      <circle cx="478" cy="164" r="32" fill="#ffffff" ${LINE}/>
      <path d="M 464 152 L 492 176 M 492 152 L 464 176" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Eyes, Broad Nose & Big Friendly Grin -->
      <ellipse cx="418" cy="312" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="412" cy="303" r="7" fill="#ffffff"/>
      <ellipse cx="538" cy="312" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="532" cy="303" r="7" fill="#ffffff"/>

      <path d="M 448 352 C 448 336 508 336 508 352 C 508 370 490 380 478 380 C 466 380 448 370 448 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 432 396 Q 478 430 524 396" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <!-- Cute Little Bulldog Tooth -->
      <polygon points="444,404 458,412 452,394" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-rocky',
    theme: 'paw-patrol',
    title: 'Rocky (Eco Pup)',
    emoji: '♻️',
    accent: '#c4f5d2',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Rolling Eco Meadow -->
      <path d="M -10 662 Q 500 626 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Leafy Hearts -->
      <path d="M 134 218 C 134 190 172 186 180 212 C 188 186 226 190 226 218 C 226 250 180 282 180 282 C 180 282 134 250 134 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 180 198 C 184 162 214 146 232 162 C 218 184 198 196 180 198 Z" fill="#ffffff" ${THIN}/>

      <path d="M 780 202 C 780 174 818 170 826 196 C 834 170 872 174 872 202 C 872 234 826 266 826 266 C 826 266 780 234 780 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 826 182 C 830 146 860 130 878 146 C 864 168 844 180 826 182 Z" fill="#ffffff" ${THIN}/>

      <!-- Little Sprout Plants on Grass -->
      <path d="M 148 672 L 148 612" fill="none" ${LINE}/>
      <path d="M 148 632 C 110 618 102 580 138 584 C 154 586 154 614 148 632 Z" fill="#ffffff" ${THIN}/>
      <path d="M 148 620 C 186 606 194 568 158 572 C 142 574 142 602 148 620 Z" fill="#ffffff" ${THIN}/>

      <path d="M 852 672 L 852 612" fill="none" ${LINE}/>
      <path d="M 852 632 C 814 618 806 580 842 584 C 858 586 858 614 852 632 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 620 C 890 606 898 568 862 572 C 846 574 846 602 852 620 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Scruffy Tail -->
      <path d="M 616 588 C 686 590 742 540 748 474 C 752 444 714 434 700 460 C 684 488 656 522 610 534 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Haunches & Paws -->
      <path d="M 360 554 C 322 578 322 656 368 678 L 422 678 L 422 586 Z" fill="#ffffff" ${LINE}/>
      <path d="M 640 554 C 678 578 678 656 632 678 L 578 678 L 578 586 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="366" cy="674" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="634" cy="674" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Eco Tool Vest -->
      <path d="M 380 448 C 358 512 362 608 398 654 L 602 654 C 638 608 642 512 620 448 Z" fill="#ffffff" ${LINE}/>
      <rect x="390" y="532" width="68" height="62" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="542" y="532" width="68" height="62" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="478" y="474" width="44" height="176" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Paws -->
      <path d="M 412 564 L 404 688 C 404 710 468 710 468 688 L 468 564 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 564 L 532 688 C 532 710 596 710 596 688 L 588 564 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="436" cy="692" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="564" cy="692" rx="44" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Collar & Recycling Symbol Shield Badge -->
      <path d="M 392 434 Q 500 472 608 434 L 600 474 Q 500 510 400 474 Z" fill="#ffffff" ${LINE}/>
      <path d="M 462 474 Q 500 462 538 474 L 532 532 Q 500 562 468 532 Z" fill="#ffffff" ${LINE}/>
      <!-- Chunky Recycling Triangle Emblem -->
      <polygon points="500,484 522,522 478,522" fill="#ffffff" ${THIN}/>

      <!-- Perky Scruffy Ears -->
      <path d="M 370 278 L 296 154 L 430 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 372 260 L 326 186 L 408 224 Z" fill="#ffffff" ${THIN}/>
      <path d="M 630 278 L 708 166 L 570 216 Z" fill="#ffffff" ${LINE}/>
      <path d="M 628 260 L 678 192 L 592 224 Z" fill="#ffffff" ${THIN}/>

      <!-- Head with Fluffy Cheek Tufts -->
      <path d="M 358 318 C 358 242 416 198 500 198 C 584 198 642 242 642 318 L 678 342 L 644 364 L 664 388 L 620 400 C 594 434 550 448 500 448 C 450 448 406 434 380 400 L 336 388 L 356 364 L 322 342 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Eye Patch Marking (colorable!) -->
      <ellipse cx="438" cy="316" rx="46" ry="42" fill="#ffffff" ${THIN}/>

      <!-- Iconic Baseball Cap -->
      <path d="M 374 224 C 374 128 430 94 500 94 C 570 94 626 128 626 224 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Side Panel Lines -->
      <path d="M 432 216 C 436 146 462 104 500 96 C 538 104 564 146 568 216 Z" fill="#ffffff" ${THIN}/>
      <!-- Baseball Cap Brim -->
      <path d="M 360 220 Q 500 194 644 220 Q 674 256 592 256 Q 500 242 360 220 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Front Patch -->
      <circle cx="500" cy="158" r="24" fill="#ffffff" ${THIN}/>

      <!-- Eyes, Nose & Clever Smile -->
      <ellipse cx="440" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="434" cy="307" r="7" fill="#ffffff"/>
      <ellipse cx="560" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="554" cy="307" r="7" fill="#ffffff"/>

      <path d="M 476 352 C 476 338 524 338 524 352 C 524 368 508 378 500 378 C 492 378 476 368 476 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 396 Q 500 422 536 396" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-zuma',
    theme: 'paw-patrol',
    title: 'Zuma (Water Pup)',
    emoji: '🚤',
    accent: '#ffd8b0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sun in Top-Left -->
      <circle cx="144" cy="140" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 144 58 L 156 80 L 132 80 Z" fill="#ffffff" ${THIN}/>
      <path d="M 144 222 L 156 200 L 132 200 Z" fill="#ffffff" ${THIN}/>
      <path d="M 62 140 L 84 128 L 84 152 Z" fill="#ffffff" ${THIN}/>
      <path d="M 226 140 L 204 128 L 204 152 Z" fill="#ffffff" ${THIN}/>

      <!-- Floating Ocean Bubbles -->
      <circle cx="164" cy="390" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="222" cy="322" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="836" cy="238" r="38" fill="#ffffff" ${LINE}/>
      <circle cx="776" cy="314" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="876" cy="368" r="28" fill="#ffffff" ${THIN}/>

      <!-- Back Ocean Wave Layer -->
      <path d="M -10 584 Q 115 524 240 584 Q 365 644 490 584 Q 615 524 740 584 Q 875 644 1010 584 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Wagging Retriever Tail -->
      <path d="M 616 566 C 692 562 746 508 750 450 C 752 418 712 416 698 446 C 682 480 656 512 612 522 Z" fill="#ffffff" ${LINE}/>

      <!-- Buoyant Life Vest Body -->
      <path d="M 370 438 C 344 504 352 606 394 648 L 606 648 C 648 606 656 504 630 438 Z" fill="#ffffff" ${LINE}/>
      <!-- Horizontal Life Vest Float Panels -->
      <rect x="372" y="498" width="256" height="36" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="374" y="554" width="252" height="36" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="478" y="472" width="44" height="172" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Happy Paddling Front Paws -->
      <path d="M 382 518 C 314 532 276 576 292 612 C 308 644 368 628 408 576 Z" fill="#ffffff" ${LINE}/>
      <path d="M 618 518 C 686 532 724 576 708 612 C 692 644 632 628 592 576 Z" fill="#ffffff" ${LINE}/>

      <!-- Collar & Anchor Shield Badge -->
      <path d="M 392 426 Q 500 464 608 426 L 600 466 Q 500 502 400 466 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 468 Q 500 456 536 468 L 530 526 Q 500 554 470 526 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="488" r="10" fill="#ffffff" ${THIN}/>
      <path d="M 500 498 L 500 532 M 484 510 L 516 510 M 480 520 Q 500 542 520 520" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Soft Floppy Retriever Ears -->
      <path d="M 362 260 C 300 274 282 362 312 414 C 334 450 384 432 390 378 Z" fill="#ffffff" ${LINE}/>
      <path d="M 638 260 C 700 274 718 362 688 414 C 666 450 616 432 610 378 Z" fill="#ffffff" ${LINE}/>

      <!-- Happy Retriever Head -->
      <path d="M 358 318 C 358 240 416 198 500 198 C 584 198 642 240 642 318 C 642 398 586 446 500 446 C 414 446 358 398 358 318 Z" fill="#ffffff" ${LINE}/>

      <!-- Water-Rescue Helmet -->
      <path d="M 356 266 C 352 146 418 102 500 102 C 582 102 648 146 644 266 C 618 228 570 218 500 218 C 430 218 382 228 356 266 Z" fill="#ffffff" ${LINE}/>
      <!-- Sporty Center Helmet Stripe & Visor -->
      <path d="M 476 104 L 524 104 L 530 218 L 470 218 Z" fill="#ffffff" ${THIN}/>
      <path d="M 382 220 Q 500 198 618 220 Q 596 250 500 248 Q 404 250 382 220 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="162" r="22" fill="#ffffff" ${THIN}/>

      <!-- Eyes, Nose & Joyful Smile -->
      <ellipse cx="442" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="436" cy="307" r="7" fill="#ffffff"/>
      <ellipse cx="558" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="552" cy="307" r="7" fill="#ffffff"/>

      <path d="M 474 352 C 474 338 526 338 526 352 C 526 368 508 378 500 378 C 492 378 474 368 474 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 462 394 Q 500 422 538 394" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 484 406 C 484 434 516 434 516 406 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Ocean Wave Layer (framing bottom!) -->
      <path d="M -10 664 Q 140 606 290 664 Q 440 722 590 664 Q 740 606 890 664 Q 950 688 1010 664 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'paw-everest',
    theme: 'paw-patrol',
    title: 'Everest (Snow Pup)',
    emoji: '❄️',
    accent: '#c4f2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Snowy Mountain Hills -->
      <path d="M -10 650 Q 250 578 500 632 Q 760 684 1010 608 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Chunky Geometric Snowflakes -->
      <g>
        <path d="M 150 135 L 166 175 L 208 164 L 184 200 L 216 230 L 172 226 L 160 268 L 140 230 L 96 238 L 122 204 L 94 170 L 136 176 Z" fill="#ffffff" ${THIN}/>
        <circle cx="154" cy="202" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 850 135 L 866 175 L 908 164 L 884 200 L 916 230 L 872 226 L 860 268 L 840 230 L 796 238 L 822 204 L 794 170 L 836 176 Z" fill="#ffffff" ${THIN}/>
        <circle cx="854" cy="202" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 164 446 L 174 474 L 204 478 L 180 496 L 188 524 L 164 508 L 140 524 L 148 496 L 124 478 L 154 474 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Fluffy Curled Husky Tail -->
      <path d="M 616 598 C 708 602 778 532 764 452 C 752 384 684 378 674 432 C 668 466 704 468 700 502 C 696 534 654 548 612 546 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Haunches & Paws -->
      <path d="M 362 558 C 324 582 324 658 370 680 L 424 680 L 424 588 Z" fill="#ffffff" ${LINE}/>
      <path d="M 638 558 C 676 582 676 658 630 680 L 576 680 L 576 588 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="368" cy="676" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="632" cy="676" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Snow Rescue Vest Body -->
      <path d="M 380 452 C 358 516 362 612 398 656 L 602 656 C 638 612 642 516 620 452 Z" fill="#ffffff" ${LINE}/>
      <rect x="478" y="484" width="44" height="170" rx="10" fill="#ffffff" ${THIN}/>
      <!-- Vest Fur Trim Hem -->
      <path d="M 386 634 Q 442 616 500 634 Q 558 616 614 634 L 606 664 Q 554 648 500 664 Q 446 648 394 664 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Snow Paws -->
      <path d="M 412 566 L 404 690 C 404 712 468 712 468 690 L 468 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 566 L 532 690 C 532 712 596 712 596 690 L 588 566 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="436" cy="694" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="564" cy="694" rx="44" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Cozy Striped Winter Scarf & Pine-Tree Badge -->
      <!-- Hanging Scarf Tail -->
      <path d="M 548 456 L 602 462 L 622 574 L 564 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 502 L 610 508 L 614 534 L 560 528 Z" fill="#ffffff" ${THIN}/>
      <!-- Scarf Wrap -->
      <path d="M 382 428 Q 500 468 618 428 L 612 480 Q 500 518 388 480 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 444 L 456 448 L 452 496 L 428 492 Z" fill="#ffffff" ${THIN}/>
      <path d="M 544 448 L 568 444 L 572 492 L 548 496 Z" fill="#ffffff" ${THIN}/>
      <!-- Pine-Tree Shield Tag -->
      <path d="M 466 478 Q 500 466 534 478 L 528 534 Q 500 562 472 534 Z" fill="#ffffff" ${LINE}/>
      <polygon points="500,486 520,518 480,518" fill="#ffffff" ${THIN}/>
      <rect x="494" y="518" width="12" height="16" fill="#ffffff" ${THIN}/>

      <!-- Pointy Fluffy Husky Ears -->
      <path d="M 366 286 L 302 152 L 426 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 368 268 L 328 188 L 406 226 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 286 L 698 152 L 574 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 632 268 L 672 188 L 594 226 Z" fill="#ffffff" ${THIN}/>

      <!-- Husky Head -->
      <path d="M 358 320 C 358 244 416 200 500 200 C 584 200 642 244 642 320 C 642 398 586 446 500 446 C 414 446 358 398 358 320 Z" fill="#ffffff" ${LINE}/>

      <!-- Classic Husky Heart-Shaped Facial Mask -->
      <path d="M 384 352 C 384 284 442 254 500 292 C 558 254 616 284 616 352 C 616 408 564 442 500 442 C 436 442 384 408 384 352 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy Beanie Hat with Big Pom-Pom -->
      <circle cx="500" cy="86" r="34" fill="#ffffff" ${LINE}/>
      <path d="M 384 216 C 384 126 434 94 500 94 C 566 94 616 126 616 216 Z" fill="#ffffff" ${LINE}/>
      <!-- Beanie Ribbed Cuff -->
      <path d="M 372 204 Q 500 184 628 204 L 626 244 Q 500 224 374 244 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 198 L 424 236 M 474 194 L 474 232 M 526 194 L 526 232 M 576 198 L 576 236" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Sweet Eyes with Lashes, Nose & Smile -->
      <ellipse cx="444" cy="322" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="438" cy="313" r="7" fill="#ffffff"/>
      <path d="M 424 304 L 410 294 M 434 296 L 424 282" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="556" cy="322" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="550" cy="313" r="7" fill="#ffffff"/>
      <path d="M 576 304 L 590 294 M 566 296 L 576 282" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <path d="M 476 356 C 476 342 524 342 524 356 C 524 370 508 380 500 380 C 492 380 476 370 476 356 Z" fill="#ffffff" ${THIN}/>
      <path d="M 466 398 Q 500 422 534 398" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-tracker',
    theme: 'paw-patrol',
    title: 'Tracker (Jungle Pup)',
    emoji: '🌴',
    accent: '#c8f0b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Jungle Ground -->
      <path d="M -10 662 Q 500 626 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Hanging Jungle Vines & Leaves -->
      <path d="M 92 -10 C 110 120 72 220 124 330" fill="none" ${LINE}/>
      <path d="M 98 110 C 148 90 176 122 142 152 C 122 168 98 142 98 110 Z" fill="#ffffff" ${THIN}/>
      <path d="M 96 224 C 46 210 24 244 62 272 C 82 286 98 258 96 224 Z" fill="#ffffff" ${THIN}/>

      <path d="M 908 -10 C 890 120 928 220 876 330" fill="none" ${LINE}/>
      <path d="M 902 110 C 852 90 824 122 858 152 C 878 168 902 142 902 110 Z" fill="#ffffff" ${THIN}/>
      <path d="M 904 224 C 954 210 976 244 938 272 C 918 286 902 258 904 224 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Tropical Palm Leaves Framing Bottom Sides -->
      <path d="M 50 692 C 74 584 156 516 244 522 C 216 574 170 634 114 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 60 704 C 132 632 214 600 282 626 C 242 664 178 696 112 714 Z" fill="#ffffff" ${LINE}/>
      <path d="M 950 692 C 926 584 844 516 756 522 C 784 574 830 634 886 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 940 704 C 868 632 786 600 718 626 C 758 664 822 696 888 714 Z" fill="#ffffff" ${LINE}/>

      <!-- Perky Tail -->
      <path d="M 608 588 C 668 584 714 536 716 480 C 718 448 682 444 670 472 C 658 500 636 526 602 536 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Paws -->
      <ellipse cx="372" cy="674" rx="42" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="628" cy="674" rx="42" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Jungle Explorer Vest -->
      <path d="M 388 450 C 366 514 370 608 404 654 L 596 654 C 630 608 634 514 612 450 Z" fill="#ffffff" ${LINE}/>
      <rect x="396" y="534" width="64" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="540" y="534" width="64" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="480" y="476" width="40" height="174" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Paws -->
      <path d="M 416 566 L 408 690 C 408 712 470 712 470 690 L 470 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 530 566 L 530 690 C 530 712 592 712 592 690 L 584 566 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="438" cy="692" rx="42" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="562" cy="692" rx="42" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Collar & Compass Shield Tag -->
      <path d="M 400 434 Q 500 472 600 434 L 592 474 Q 500 508 408 474 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 474 Q 500 462 536 474 L 530 532 Q 500 560 470 532 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 482 L 508 504 L 524 510 L 508 516 L 500 536 L 492 516 L 476 510 L 492 504 Z" fill="#ffffff" ${THIN}/>

      <!-- HUGE Adorable Chihuahua Ears! -->
      <path d="M 374 334 C 242 326 178 228 202 152 C 266 136 370 190 408 264 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 312 C 276 302 228 232 238 184 C 284 176 352 218 386 272 Z" fill="#ffffff" ${THIN}/>

      <path d="M 626 334 C 758 326 822 228 798 152 C 734 136 630 190 592 264 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 312 C 724 302 772 232 762 184 C 716 176 648 218 614 272 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Chihuahua Head -->
      <path d="M 368 322 C 368 244 422 204 500 204 C 578 204 632 244 632 322 C 632 398 580 446 500 446 C 420 446 368 398 368 322 Z" fill="#ffffff" ${LINE}/>

      <!-- Safari Explorer Hat -->
      <path d="M 392 206 C 398 122 436 96 500 96 C 564 96 602 122 608 206 Z" fill="#ffffff" ${LINE}/>
      <!-- Hat Band -->
      <path d="M 394 174 Q 500 160 606 174 L 608 206 Q 500 192 392 206 Z" fill="#ffffff" ${THIN}/>
      <!-- Wide Safari Hat Brim -->
      <path d="M 326 218 Q 500 176 674 218 Q 664 252 500 238 Q 336 252 326 218 Z" fill="#ffffff" ${LINE}/>
      <!-- Compass Hat Pin -->
      <circle cx="500" cy="144" r="22" fill="#ffffff" ${THIN}/>

      <!-- Big Expressive Eyes, Nose & Smile -->
      <ellipse cx="444" cy="316" rx="20" ry="24" fill="#2b2236"/>
      <circle cx="437" cy="306" r="8" fill="#ffffff"/>
      <ellipse cx="556" cy="316" rx="20" ry="24" fill="#2b2236"/>
      <circle cx="549" cy="306" r="8" fill="#ffffff"/>

      <path d="M 476 356 C 476 342 524 342 524 356 C 524 370 508 380 500 380 C 492 380 476 370 476 356 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 398 Q 500 424 536 398" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-liberty',
    theme: 'paw-patrol',
    title: 'Liberty (City Pup)',
    emoji: '🛵',
    accent: '#ffd4e6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Adventure City Skyline Silhouettes -->
      <rect x="52" y="340" width="118" height="330" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="78" y="376" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="118" y="376" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="78" y="432" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="118" y="432" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>

      <rect x="170" y="424" width="104" height="246" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="194" y="456" width="24" height="28" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="230" y="456" width="24" height="28" rx="4" fill="#ffffff" ${THIN}/>

      <rect x="726" y="408" width="108" height="262" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="750" y="442" width="24" height="28" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="786" y="442" width="24" height="28" rx="4" fill="#ffffff" ${THIN}/>

      <rect x="834" y="316" width="116" height="354" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="860" y="352" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="900" y="352" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="860" y="410" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="900" y="410" width="26" height="32" rx="4" fill="#ffffff" ${THIN}/>

      <!-- Floating City Stars -->
      <path d="M 186 154 L 200 186 L 234 190 L 208 212 L 216 246 L 186 228 L 156 246 L 164 212 L 138 190 L 172 186 Z" fill="#ffffff" ${THIN}/>
      <path d="M 814 148 L 828 180 L 862 184 L 836 206 L 844 240 L 814 222 L 784 240 L 792 206 L 766 184 L 800 180 Z" fill="#ffffff" ${THIN}/>

      <!-- City Sidewalk Ground -->
      <path d="M -10 662 L 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Perky Wagging Dachshund Tail -->
      <path d="M 610 584 C 676 580 726 528 730 468 C 732 436 694 434 684 464 C 672 496 646 524 606 534 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Paws -->
      <ellipse cx="378" cy="676" rx="42" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="622" cy="676" rx="42" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Sporty City Scooter Vest -->
      <path d="M 388 446 C 366 514 370 612 406 656 L 594 656 C 630 612 634 514 612 446 Z" fill="#ffffff" ${LINE}/>
      <!-- Racing Stripes on Vest -->
      <path d="M 384 522 L 478 522 L 478 560 L 380 560 Z" fill="#ffffff" ${THIN}/>
      <path d="M 522 522 L 616 522 L 620 560 L 522 560 Z" fill="#ffffff" ${THIN}/>
      <rect x="478" y="472" width="44" height="180" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Cute Little Dachshund Front Legs & Paws -->
      <path d="M 418 572 L 412 692 C 412 712 472 712 472 692 L 470 572 Z" fill="#ffffff" ${LINE}/>
      <path d="M 530 572 L 528 692 C 528 712 588 712 588 692 L 582 572 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="442" cy="694" rx="42" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="558" cy="694" rx="42" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Collar & Star Shield Badge -->
      <path d="M 400 430 Q 500 468 600 430 L 592 470 Q 500 506 408 470 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 472 Q 500 460 536 472 L 530 530 Q 500 558 470 530 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 482 L 506 498 L 522 500 L 510 510 L 514 526 L 500 517 L 486 526 L 490 510 L 478 500 L 494 498 Z" fill="#ffffff" ${THIN}/>

      <!-- BIG Long Bouncy Dachshund Ears! -->
      <path d="M 380 232 C 296 244 252 362 276 476 C 288 532 346 534 366 474 C 384 420 390 330 396 276 Z" fill="#ffffff" ${LINE}/>
      <path d="M 620 232 C 704 244 748 362 724 476 C 712 532 654 534 634 474 C 616 420 610 330 604 276 Z" fill="#ffffff" ${LINE}/>

      <!-- Energetic Dachshund Head -->
      <path d="M 366 306 C 366 226 422 184 500 184 C 578 184 634 226 634 306 C 634 392 580 442 500 442 C 420 442 366 392 366 306 Z" fill="#ffffff" ${LINE}/>

      <!-- Bouncy Fluffy Hair Tuft on Top -->
      <path d="M 442 198 C 446 144 486 128 508 156 C 534 128 574 152 558 202 C 532 194 468 194 442 198 Z" fill="#ffffff" ${LINE}/>

      <!-- Sporty Headband Visor -->
      <path d="M 378 238 Q 500 202 622 238 L 616 266 Q 500 232 384 266 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Big Sparkling Eyes, Nose & Smile -->
      <ellipse cx="408" cy="360" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="592" cy="360" rx="22" ry="14" fill="#ffffff" ${THIN}/>

      <ellipse cx="444" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="438" cy="307" r="7" fill="#ffffff"/>
      <path d="M 424 298 L 410 288 M 434 290 L 424 276" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="556" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="550" cy="307" r="7" fill="#ffffff"/>
      <path d="M 576 298 L 590 288 M 566 290 L 576 276" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <path d="M 476 352 C 476 338 524 338 524 352 C 524 368 508 378 500 378 C 492 378 476 368 476 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 394 Q 500 422 536 394" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 484 406 C 484 432 516 432 516 406 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-rex',
    theme: 'paw-patrol',
    title: 'Rex (Dino Pup)',
    emoji: '🦕',
    accent: '#d2f5c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Prehistoric Ground Hill -->
      <path d="M -10 662 Q 480 622 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Dino Footprints in Upper Corners -->
      <g>
        <ellipse cx="148" cy="212" rx="34" ry="30" fill="#ffffff" ${LINE}/>
        <ellipse cx="114" cy="166" rx="14" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="148" cy="152" rx="14" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="182" cy="166" rx="14" ry="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="852" cy="212" rx="34" ry="30" fill="#ffffff" ${LINE}/>
        <ellipse cx="818" cy="166" rx="14" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="852" cy="152" rx="14" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="886" cy="166" rx="14" ry="22" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Prehistoric Fern Leaves -->
      <path d="M 74 676 C 84 590 132 538 192 544 C 174 594 146 644 108 682 Z" fill="#ffffff" ${LINE}/>
      <path d="M 926 676 C 916 590 868 538 808 544 C 826 594 854 644 892 682 Z" fill="#ffffff" ${LINE}/>

      <!-- Wagging Fluffy Bernese Tail -->
      <path d="M 656 544 C 734 532 786 474 786 418 C 786 382 746 380 734 414 C 722 448 696 482 652 496 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Back Wheel of Rex's Cart -->
      <circle cx="574" cy="636" r="80" fill="#ffffff" ${LINE}/>
      <circle cx="574" cy="636" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="574" cy="636" r="18" fill="#ffffff" ${THIN}/>

      <!-- Pup Body (Side-Angled Heroic Stance!) -->
      <path d="M 358 438 C 350 510 384 584 474 594 L 622 594 C 668 584 686 520 662 470 C 638 424 556 426 480 430 Z" fill="#ffffff" ${LINE}/>

      <!-- Dino Rescue Vest -->
      <path d="M 366 436 C 436 426 524 434 566 468 L 548 586 C 474 594 402 586 368 534 Z" fill="#ffffff" ${LINE}/>
      <rect x="448" y="484" width="66" height="58" rx="14" fill="#ffffff" ${THIN}/>

      <!-- Wheeled Cart Harness Frame -->
      <path d="M 556 468 L 664 476 L 680 512 L 548 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 504 L 642 636 L 672 624 L 618 498 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 564 L 646 620 L 634 646 L 526 590 Z" fill="#ffffff" ${LINE}/>

      <!-- Near Chunky Off-Road Wheel of Rex's Cart -->
      <circle cx="678" cy="636" r="88" fill="#ffffff" ${LINE}/>
      <circle cx="678" cy="636" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="678" cy="636" r="20" fill="#ffffff" ${THIN}/>

      <!-- Strong Front Legs & Paws -->
      <path d="M 342 544 L 328 690 C 328 712 390 712 390 690 L 398 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 552 L 424 690 C 424 712 486 712 486 690 L 480 554 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="358" cy="692" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="456" cy="692" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Collar & Dino-Paw Shield Badge -->
      <path d="M 332 418 Q 414 456 502 424 L 494 462 Q 412 492 338 456 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 462 Q 412 450 446 462 L 440 516 Q 412 542 384 516 Z" fill="#ffffff" ${LINE}/>
      <circle cx="412" cy="496" r="14" fill="#ffffff" ${THIN}/>

      <!-- Floppy Bernese Ears -->
      <path d="M 294 260 C 238 274 222 356 248 408 C 266 442 316 426 320 374 Z" fill="#ffffff" ${LINE}/>
      <path d="M 546 260 C 602 274 618 356 592 408 C 574 442 524 426 520 374 Z" fill="#ffffff" ${LINE}/>

      <!-- Cheerful Bernese Head -->
      <path d="M 288 312 C 288 234 344 192 420 192 C 496 192 552 234 552 312 C 552 392 498 440 420 440 C 342 440 288 392 288 312 Z" fill="#ffffff" ${LINE}/>

      <!-- Bernese Muzzle Mask & Eyebrow Spots -->
      <path d="M 334 366 C 334 326 376 318 420 326 C 464 318 506 326 506 366 C 506 414 464 436 420 436 C 376 436 334 414 334 366 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="364" cy="272" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="476" cy="272" rx="18" ry="12" fill="#ffffff" ${THIN}/>

      <!-- Rugged Dino-Whisperer Helmet -->
      <path d="M 288 242 C 288 134 346 94 420 94 C 494 94 552 134 552 242 Q 420 212 288 242 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 96 L 442 96 L 448 214 L 392 214 Z" fill="#ffffff" ${THIN}/>
      <!-- Helmet Front Visor -->
      <path d="M 284 226 Q 420 198 556 226 Q 536 258 420 250 Q 304 258 284 226 Z" fill="#ffffff" ${LINE}/>
      <circle cx="420" cy="156" r="24" fill="#ffffff" ${THIN}/>

      <!-- Eyes, Nose & Joyful Grin -->
      <ellipse cx="368" cy="312" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="362" cy="303" r="7" fill="#ffffff"/>
      <ellipse cx="472" cy="312" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="466" cy="303" r="7" fill="#ffffff"/>

      <path d="M 396 350 C 396 336 444 336 444 350 C 444 366 428 374 420 374 C 412 374 396 366 396 350 Z" fill="#ffffff" ${THIN}/>
      <path d="M 384 390 Q 420 416 456 390" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 404 402 C 404 428 436 428 436 402 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-ryder',
    theme: 'paw-patrol',
    title: 'Ryder & Rescue ATV',
    emoji: '🏍️',
    accent: '#ffd2cc',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Road & Hills Ground -->
      <path d="M -10 662 Q 500 626 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Clouds & Stars -->
      <path d="M 76 196 C 54 196 46 164 72 152 C 70 124 106 110 132 126 C 154 106 198 116 204 146 C 228 150 234 182 214 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 850 130 L 864 166 L 902 170 L 872 194 L 880 232 L 850 212 L 820 232 L 828 194 L 798 170 L 836 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 142 356 L 154 382 L 182 388 L 154 398 L 142 426 L 130 398 L 102 388 L 130 382 Z" fill="#ffffff" ${THIN}/>

      <!-- Chunky Rescue ATV on Right -->
      <!-- ATV Handlebars & Mirror -->
      <path d="M 656 358 L 836 358" fill="none" stroke="#2b2236" stroke-width="14" stroke-linecap="round"/>
      <rect x="636" y="344" width="44" height="28" rx="12" fill="#ffffff" ${LINE}/>
      <rect x="812" y="344" width="44" height="28" rx="12" fill="#ffffff" ${LINE}/>
      <!-- ATV Front Shield Cowling -->
      <path d="M 664 380 Q 746 354 828 380 L 856 544 L 636 544 Z" fill="#ffffff" ${LINE}/>
      <!-- ATV Windshield & Headlight -->
      <path d="M 692 388 Q 746 372 800 388 L 792 442 Q 746 432 700 442 Z" fill="#ffffff" ${THIN}/>
      <path d="M 712 462 Q 746 452 780 462 L 774 510 Q 746 534 718 510 Z" fill="#ffffff" ${THIN}/>
      <!-- ATV Front Bumper -->
      <rect x="620" y="544" width="252" height="44" rx="18" fill="#ffffff" ${LINE}/>
      <!-- Big Chunky Knobby ATV Wheels -->
      <rect x="590" y="556" width="84" height="148" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 596 592 L 668 592 M 596 630 L 668 630 M 596 668 L 668 668" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <rect x="818" y="556" width="84" height="148" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 824 592 L 896 592 M 824 630 L 896 630 M 824 668 L 896 668" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <!-- ATV Under-chassis -->
      <rect x="674" y="588" width="144" height="58" rx="14" fill="#ffffff" ${LINE}/>

      <!-- Ryder (Boy Leader on Left-Center) -->
      <!-- Pants & Legs -->
      <path d="M 272 536 L 260 662 L 330 662 L 344 568 L 358 662 L 428 662 L 416 536 Z" fill="#ffffff" ${LINE}/>
      <!-- Chunky Rescue Boots -->
      <path d="M 248 656 L 336 656 L 336 708 C 336 722 238 722 238 700 C 238 682 248 672 248 656 Z" fill="#ffffff" ${LINE}/>
      <path d="M 352 656 L 440 656 C 440 672 450 682 450 700 C 450 722 352 722 352 708 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Arm Waving / On Hip -->
      <path d="M 262 390 C 216 404 196 456 216 502 L 260 502 C 254 468 264 446 286 436 Z" fill="#ffffff" ${LINE}/>
      <circle cx="236" cy="510" r="24" fill="#ffffff" ${LINE}/>

      <!-- Right Arm Holding Pup Pad -->
      <path d="M 426 390 C 468 404 498 424 522 406 L 542 442 C 498 468 456 462 412 436 Z" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Rescue Vest & Torso -->
      <path d="M 260 368 L 428 368 L 434 548 L 254 548 Z" fill="#ffffff" ${LINE}/>
      <!-- High Vest Collar -->
      <path d="M 284 350 L 404 350 L 414 390 L 274 390 Z" fill="#ffffff" ${LINE}/>
      <!-- Vest Stripes & Chest Shield -->
      <rect x="330" y="388" width="28" height="158" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="262" y="476" width="68" height="44" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="358" y="476" width="68" height="44" rx="10" fill="#ffffff" ${THIN}/>
      <path d="M 316 410 Q 344 400 372 410 L 368 454 Q 344 474 320 454 Z" fill="#ffffff" ${LINE}/>

      <!-- Pup Pad Tablet in Hand -->
      <rect x="492" y="318" width="114" height="148" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="510" y="340" width="78" height="96" rx="10" fill="#ffffff" ${THIN}/>
      <!-- Paw Icon on Pup Pad Screen -->
      <circle cx="549" cy="396" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="534" cy="374" r="6" fill="#ffffff" ${THIN}/>
      <circle cx="549" cy="368" r="6" fill="#ffffff" ${THIN}/>
      <circle cx="564" cy="374" r="6" fill="#ffffff" ${THIN}/>
      <circle cx="516" cy="422" r="24" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Ears -->
      <circle cx="242" cy="272" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="446" cy="272" r="24" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Friendly Cartoon Face -->
      <path d="M 248 258 C 248 186 292 152 344 152 C 396 152 440 186 440 258 C 440 330 396 368 344 368 C 292 368 248 330 248 258 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Tall Spiky Hair -->
      <path d="M 242 252 C 228 200 250 144 294 134 L 284 96 L 336 122 L 366 72 L 386 120 L 434 94 L 424 148 C 454 166 456 218 442 252 C 424 206 394 188 344 188 C 294 188 264 206 242 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Eyes, Brows, Nose & Big Smile -->
      <ellipse cx="304" cy="262" rx="15" ry="20" fill="#2b2236"/>
      <circle cx="299" cy="254" r="6" fill="#ffffff"/>
      <ellipse cx="384" cy="262" rx="15" ry="20" fill="#2b2236"/>
      <circle cx="379" cy="254" r="6" fill="#ffffff"/>
      <path d="M 284 234 Q 304 224 322 234 M 366 234 Q 384 224 404 234" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 336 294 Q 344 304 352 294" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 304 318 Q 344 352 384 318 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-badge',
    theme: 'paw-patrol',
    title: 'Big Paw Shield',
    emoji: '🐾',
    accent: '#ffe29e',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Twinkling Decorative Stars Around Shield -->
      <path d="M 136 132 L 154 176 L 200 182 L 164 212 L 174 258 L 136 234 L 98 258 L 108 212 L 72 182 L 118 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 864 132 L 882 176 L 928 182 L 892 212 L 902 258 L 864 234 L 826 258 L 836 212 L 800 182 L 846 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 118 424 L 132 458 L 168 466 L 132 478 L 118 512 L 104 478 L 68 466 L 104 458 Z" fill="#ffffff" ${THIN}/>
      <path d="M 882 424 L 896 458 L 932 466 L 896 478 L 882 512 L 868 478 L 832 466 L 868 458 Z" fill="#ffffff" ${THIN}/>

      <!-- Mini Hearts -->
      <path d="M 132 612 C 132 588 164 584 170 606 C 176 584 208 588 208 612 C 208 638 170 666 170 666 C 170 666 132 638 132 612 Z" fill="#ffffff" ${THIN}/>
      <path d="M 792 612 C 792 588 824 584 830 606 C 836 584 868 588 868 612 C 868 638 830 666 830 666 C 830 666 792 638 792 612 Z" fill="#ffffff" ${THIN}/>

      <!-- Huge Ornate Rescue Shield (Outer Border) -->
      <path d="M 244 136 Q 372 72 500 108 Q 628 72 756 136 L 746 392 C 742 544 632 652 500 714 C 368 652 258 544 254 392 Z" fill="#ffffff" ${LINE}/>

      <!-- Inner Shield Field -->
      <path d="M 294 174 Q 396 122 500 154 Q 604 122 706 174 L 698 386 C 694 510 604 602 500 656 C 396 602 306 510 302 386 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Chunky Paw Print Inside Shield -->
      <!-- 4 Plump Oval Toe Pads -->
      <ellipse cx="372" cy="316" rx="34" ry="48" transform="rotate(-24 372 316)" fill="#ffffff" ${LINE}/>
      <ellipse cx="452" cy="256" rx="36" ry="52" transform="rotate(-8 452 256)" fill="#ffffff" ${LINE}/>
      <ellipse cx="548" cy="256" rx="36" ry="52" transform="rotate(8 548 256)" fill="#ffffff" ${LINE}/>
      <ellipse cx="628" cy="316" rx="34" ry="48" transform="rotate(24 628 316)" fill="#ffffff" ${LINE}/>

      <!-- Giant Main Paw Pad -->
      <path d="M 392 468 C 378 408 424 344 500 344 C 576 344 622 408 608 468 C 596 518 546 532 500 512 C 454 532 404 518 392 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Bone-Ended Ribbon Banner Across Bottom -->
      <!-- Left Bone End -->
      <path d="M 186 586 C 156 566 124 598 144 628 C 120 656 154 694 188 674 L 274 662 L 266 594 Z" fill="#ffffff" ${LINE}/>
      <!-- Right Bone End -->
      <path d="M 814 586 C 844 566 876 598 856 628 C 880 656 846 694 812 674 L 726 662 L 734 594 Z" fill="#ffffff" ${LINE}/>
      <!-- Center Curved Ribbon -->
      <path d="M 244 574 Q 500 626 756 574 L 748 666 Q 500 718 252 666 Z" fill="#ffffff" ${LINE}/>
      <!-- Banner Decorative Stars -->
      <circle cx="330" cy="636" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="670" cy="636" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 500 618 L 510 640 L 534 642 L 516 658 L 520 680 L 500 668 L 480 680 L 484 658 L 466 642 L 490 640 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'paw-patroller',
    theme: 'paw-patrol',
    title: 'PAW Patroller Bus',
    emoji: '🚌',
    accent: '#d4e2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sky Clouds -->
      <path d="M 84 190 C 60 190 52 158 78 144 C 76 112 116 96 146 114 C 168 92 218 104 224 136 C 250 140 258 176 236 188 Z" fill="#ffffff" ${LINE}/>
      <path d="M 736 184 C 712 184 704 152 730 138 C 728 106 768 90 798 108 C 820 86 870 98 876 130 C 902 134 910 170 888 182 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Cartoon Road -->
      <path d="M -10 642 L 1010 642 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <rect x="64" y="718" width="110" height="26" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="284" y="718" width="110" height="26" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="504" y="718" width="110" height="26" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="724" y="718" width="110" height="26" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Roof Rescue Lightbar & Antenna -->
      <rect x="206" y="216" width="104" height="44" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="244" y="218" width="28" height="40" fill="#ffffff" ${THIN}/>
      <!-- Exhaust Puff Cloud on Back -->
      <path d="M 898 258 C 878 258 872 232 894 224 C 896 202 924 196 942 210 C 962 204 980 226 966 246 C 958 258 932 258 898 258 Z" fill="#ffffff" ${THIN}/>
      <rect x="868" y="266" width="28" height="90" rx="8" fill="#ffffff" ${LINE}/>

      <!-- Main Chunky PAW Patroller Bus Body -->
      <path d="M 114 446 C 114 358 158 256 266 256 L 866 256 C 900 256 916 278 916 312 L 916 588 C 916 610 898 624 872 624 L 138 624 C 102 624 86 600 88 564 Z" fill="#ffffff" ${LINE}/>

      <!-- Sweeping Side Racing Stripe -->
      <path d="M 332 454 L 916 392 L 916 476 L 332 528 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Cab Windshield -->
      <path d="M 148 432 C 154 358 188 292 268 292 L 326 292 L 326 432 Z" fill="#ffffff" ${LINE}/>
      <!-- Cab Side Door Window -->
      <rect x="352" y="294" width="114" height="122" rx="16" fill="#ffffff" ${LINE}/>
      <!-- Upper Side Bus Windows -->
      <rect x="498" y="294" width="110" height="82" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="632" y="294" width="110" height="82" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="766" y="294" width="110" height="82" rx="14" fill="#ffffff" ${THIN}/>

      <!-- Big Paw Shield Emblem on Trailer Side -->
      <path d="M 548 410 Q 624 390 700 410 L 692 508 Q 624 556 556 508 Z" fill="#ffffff" ${LINE}/>
      <path d="M 594 494 C 588 474 604 456 624 456 C 644 456 660 474 654 494 C 648 510 634 514 624 508 C 614 514 600 510 594 494 Z" fill="#ffffff" ${THIN}/>
      <circle cx="592" cy="446" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="614" cy="434" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="634" cy="434" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="656" cy="446" r="11" fill="#ffffff" ${THIN}/>

      <!-- Friendly Headlight & Front Bumper -->
      <circle cx="132" cy="512" r="28" fill="#ffffff" ${LINE}/>
      <rect x="76" y="556" width="84" height="46" rx="16" fill="#ffffff" ${LINE}/>
      <!-- Happy Smiling Grille -->
      <path d="M 184 532 Q 214 554 244 532" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Three Giant Chunky Tires -->
      <g>
        <circle cx="242" cy="624" r="78" fill="#ffffff" ${LINE}/>
        <circle cx="242" cy="624" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="242" cy="624" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="660" cy="624" r="78" fill="#ffffff" ${LINE}/>
        <circle cx="660" cy="624" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="660" cy="624" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="826" cy="624" r="78" fill="#ffffff" ${LINE}/>
        <circle cx="826" cy="624" r="44" fill="#ffffff" ${LINE}/>
        <circle cx="826" cy="624" r="18" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'paw-air-patroller',
    theme: 'paw-patrol',
    title: 'Air Patroller Jet',
    emoji: '✈️',
    accent: '#d0ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 74 198 C 48 198 40 164 68 150 C 66 118 106 100 138 118 C 160 94 214 106 220 140 C 248 144 256 182 232 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 744 194 C 718 194 710 160 738 146 C 736 114 776 96 808 114 C 830 90 884 102 890 136 C 918 140 926 178 902 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 104 716 C 74 716 62 674 96 658 C 96 620 146 602 180 624 C 208 592 276 604 284 644 C 318 650 326 698 298 714 Z" fill="#ffffff" ${LINE}/>
      <path d="M 686 716 C 656 716 644 674 678 658 C 678 620 728 602 762 624 C 790 592 858 604 866 644 C 900 650 908 698 880 714 Z" fill="#ffffff" ${LINE}/>

      <!-- Twinkling Sky Stars -->
      <path d="M 500 84 L 512 114 L 544 118 L 520 138 L 526 170 L 500 152 L 474 170 L 480 138 L 456 118 L 488 114 Z" fill="#ffffff" ${THIN}/>
      <path d="M 148 564 L 158 588 L 184 594 L 158 604 L 148 628 L 138 604 L 112 594 L 138 588 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 564 L 862 588 L 888 594 L 862 604 L 852 628 L 842 604 L 816 594 L 842 588 Z" fill="#ffffff" ${THIN}/>

      <!-- Twin Angled Tail Fins -->
      <path d="M 412 316 L 348 168 L 434 188 L 472 308 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 316 L 652 168 L 566 188 L 528 308 Z" fill="#ffffff" ${LINE}/>

      <!-- Swept Rescue Jet Wings -->
      <path d="M 380 412 L 158 370 L 142 456 L 386 508 Z" fill="#ffffff" ${LINE}/>
      <path d="M 620 412 L 842 370 L 858 456 L 614 508 Z" fill="#ffffff" ${LINE}/>
      <!-- Wing Stripe Bands -->
      <path d="M 346 426 L 204 402 L 198 438 L 348 466 Z" fill="#ffffff" ${THIN}/>
      <path d="M 654 426 L 796 402 L 802 438 L 652 466 Z" fill="#ffffff" ${THIN}/>

      <!-- Twin Tilt-Rotor Propeller Pods (Left & Right) -->
      <!-- Left Rotor Blades & Pod -->
      <ellipse cx="144" cy="326" rx="18" ry="64" fill="#ffffff" ${LINE}/>
      <ellipse cx="144" cy="494" rx="18" ry="64" fill="#ffffff" ${LINE}/>
      <ellipse cx="76" cy="410" rx="54" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="212" cy="410" rx="54" ry="18" fill="#ffffff" ${LINE}/>
      <circle cx="144" cy="410" r="50" fill="#ffffff" ${LINE}/>
      <circle cx="144" cy="410" r="22" fill="#ffffff" ${THIN}/>

      <!-- Right Rotor Blades & Pod -->
      <ellipse cx="856" cy="326" rx="18" ry="64" fill="#ffffff" ${LINE}/>
      <ellipse cx="856" cy="494" rx="18" ry="64" fill="#ffffff" ${LINE}/>
      <ellipse cx="788" cy="410" rx="54" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="924" cy="410" rx="54" ry="18" fill="#ffffff" ${LINE}/>
      <circle cx="856" cy="410" r="50" fill="#ffffff" ${LINE}/>
      <circle cx="856" cy="410" r="22" fill="#ffffff" ${THIN}/>

      <!-- Chunky Jet Fuselage Body -->
      <path d="M 358 468 C 358 326 420 256 500 256 C 580 256 642 326 642 468 C 642 590 584 646 500 646 C 416 646 358 590 358 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Curved Cockpit Window -->
      <path d="M 392 432 C 398 344 442 304 500 304 C 558 304 602 344 608 432 Q 500 404 392 432 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 306 L 500 416" fill="none" ${THIN}/>

      <!-- Nose Stripe & Shield Emblem -->
      <path d="M 374 522 Q 500 554 626 522 L 614 570 Q 500 600 386 570 Z" fill="#ffffff" ${LINE}/>
      <path d="M 454 468 Q 500 452 546 468 L 540 538 Q 500 572 460 538 Z" fill="#ffffff" ${LINE}/>
      <!-- Paw Pad on Nose Shield -->
      <circle cx="500" cy="522" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="480" cy="496" r="8" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="488" r="8" fill="#ffffff" ${THIN}/>
      <circle cx="520" cy="496" r="8" fill="#ffffff" ${THIN}/>

      <!-- Cute Landing Skids / Thrusters Underneath -->
      <rect x="412" y="622" width="44" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="544" y="622" width="44" height="44" rx="14" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'paw-chickaletta',
    theme: 'paw-patrol',
    title: 'Chickaletta & Purse',
    emoji: '🐔',
    accent: '#fff2c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts -->
      <path d="M 142 192 C 142 162 182 158 190 186 C 198 158 238 162 238 192 C 238 224 190 258 190 258 C 190 258 142 224 142 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 762 184 C 762 154 802 150 810 178 C 818 150 858 154 858 184 C 858 216 810 250 810 250 C 810 250 762 216 762 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Drifting Cute Feathers -->
      <path d="M 122 446 C 122 396 174 370 198 394 C 218 416 196 468 144 472 Z" fill="#ffffff" ${THIN}/>
      <path d="M 878 446 C 878 396 826 370 802 394 C 782 416 804 468 856 472 Z" fill="#ffffff" ${THIN}/>

      <!-- Purse Back Handle Arch -->
      <path d="M 332 426 C 332 284 668 284 668 426 L 626 426 C 626 336 374 336 374 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Puffed Tail Feathers (behind body) -->
      <path d="M 594 388 C 658 344 714 352 708 394 C 734 402 728 446 686 456 C 696 482 652 504 606 472 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Plump Body Peeking Out -->
      <path d="M 374 456 C 362 356 410 282 496 282 C 582 282 630 356 618 456 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Fluffy Scalloped Crest Comb -->
      <path d="M 426 206 C 414 152 460 132 480 166 C 494 120 546 124 544 172 C 574 152 604 186 574 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Head -->
      <ellipse cx="496" cy="276" rx="108" ry="96" fill="#ffffff" ${LINE}/>

      <!-- Big Wide Funny Kawaii Eyes -->
      <circle cx="448" cy="264" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="452" cy="264" r="14" fill="#2b2236"/>
      <circle cx="447" cy="258" r="5" fill="#ffffff"/>

      <circle cx="544" cy="264" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="540" cy="264" r="14" fill="#2b2236"/>
      <circle cx="535" cy="258" r="5" fill="#ffffff"/>

      <!-- Cute Beak & Wattle -->
      <path d="M 468 302 L 496 340 L 524 302 Q 496 290 468 302 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 334 C 468 364 494 378 496 356 C 498 378 524 364 512 334 Z" fill="#ffffff" ${THIN}/>

      <!-- Fancy Mayor Handbag / Purse Body -->
      <path d="M 244 432 L 756 432 L 788 672 C 794 716 762 742 716 742 L 284 742 C 238 742 206 716 212 672 Z" fill="#ffffff" ${LINE}/>

      <!-- Purse Patterned Stripe Panels -->
      <path d="M 224 592 L 776 592 L 786 664 L 214 664 Z" fill="#ffffff" ${THIN}/>
      <path d="M 366 432 L 352 742 M 634 432 L 648 742" fill="none" ${THIN}/>

      <!-- Fancy Decorative Purse Flap & Gold Clasp -->
      <path d="M 278 432 L 722 432 L 690 524 Q 500 568 310 524 Z" fill="#ffffff" ${LINE}/>
      <rect x="466" y="494" width="68" height="62" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="525" r="14" fill="#ffffff" ${THIN}/>

      <!-- Big Cute Ribbon Bow on Purse Corner -->
      <path d="M 332 464 C 282 422 252 462 280 492 C 254 518 290 546 332 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 464 C 408 422 438 462 410 492 C 436 518 400 546 358 504 Z" fill="#ffffff" ${LINE}/>
      <circle cx="345" cy="484" r="22" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Happy Flapping Wings Resting on Purse Rim -->
      <path d="M 386 382 C 324 388 306 446 346 468 C 382 486 420 458 416 422 Z" fill="#ffffff" ${LINE}/>
      <path d="M 606 382 C 668 388 686 446 646 468 C 610 486 572 458 576 422 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'paw-wildcat',
    theme: 'paw-patrol',
    title: 'Wild Cat',
    emoji: '🐱',
    accent: '#ffe0b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ground Track -->
      <path d="M -10 664 Q 500 634 1010 664 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Comic Lightning Bolts -->
      <polygon points="186,122 114,242 168,242 132,356 238,216 180,216" fill="#ffffff" ${LINE}/>
      <polygon points="846,122 774,242 828,242 792,356 898,216 840,216" fill="#ffffff" ${LINE}/>

      <!-- Stars -->
      <path d="M 164 476 L 176 506 L 208 510 L 182 530 L 190 562 L 164 544 L 138 562 L 146 530 L 120 510 L 152 506 Z" fill="#ffffff" ${THIN}/>
      <path d="M 836 476 L 848 506 L 880 510 L 854 530 L 862 562 L 836 544 L 810 562 L 818 530 L 792 510 L 824 506 Z" fill="#ffffff" ${THIN}/>

      <!-- Curved Striped Cat Tail -->
      <path d="M 616 586 C 704 584 762 522 750 450 C 740 392 686 388 682 428 C 678 454 708 456 706 488 C 704 522 664 538 612 538 Z" fill="#ffffff" ${LINE}/>
      <path d="M 692 522 L 720 554 M 714 484 L 748 492" fill="none" ${THIN}/>

      <!-- Back Paws -->
      <ellipse cx="366" cy="674" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="634" cy="674" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Racing Jacket Body -->
      <path d="M 380 448 C 356 512 362 610 398 656 L 602 656 C 638 610 644 512 620 448 Z" fill="#ffffff" ${LINE}/>
      <!-- Racing Jacket Stripes & Zip -->
      <path d="M 382 522 L 478 522 L 478 558 L 378 558 Z" fill="#ffffff" ${THIN}/>
      <path d="M 522 522 L 618 522 L 622 558 L 522 558 Z" fill="#ffffff" ${THIN}/>
      <rect x="478" y="472" width="44" height="180" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Paws -->
      <path d="M 412 566 L 404 690 C 404 712 468 712 468 690 L 468 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 566 L 532 690 C 532 712 596 712 596 690 L 588 566 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="436" cy="692" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="564" cy="692" rx="44" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Collar & Star Emblem Badge -->
      <path d="M 392 434 Q 500 472 608 434 L 600 474 Q 500 508 400 474 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="508" r="36" fill="#ffffff" ${LINE}/>
      <path d="M 500 482 L 508 500 L 526 502 L 512 514 L 516 532 L 500 522 L 484 532 L 488 514 L 474 502 L 492 500 Z" fill="#ffffff" ${THIN}/>

      <!-- Motorcycle Helmet with Molded Cat Ears! -->
      <path d="M 358 242 L 328 112 L 444 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 220 L 350 148 L 418 184 Z" fill="#ffffff" ${THIN}/>
      <path d="M 642 242 L 672 112 L 556 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 220 L 650 148 L 582 184 Z" fill="#ffffff" ${THIN}/>

      <!-- Outer Helmet Shell -->
      <path d="M 332 308 C 332 192 404 140 500 140 C 596 140 668 192 668 308 C 668 398 608 446 500 446 C 392 446 332 398 332 308 Z" fill="#ffffff" ${LINE}/>
      <!-- Helmet Racing Stripe -->
      <path d="M 476 142 L 524 142 L 528 244 L 472 244 Z" fill="#ffffff" ${THIN}/>

      <!-- Kitten Face Opening Inside Helmet -->
      <path d="M 374 334 C 374 268 424 242 500 242 C 576 242 626 268 626 334 C 626 402 574 440 500 440 C 426 440 374 402 374 334 Z" fill="#ffffff" ${LINE}/>

      <!-- Racing Goggles Perched on Helmet Brow -->
      <rect x="366" y="198" width="268" height="32" rx="12" fill="#ffffff" ${THIN}/>
      <rect x="386" y="178" width="104" height="68" rx="28" fill="#ffffff" ${LINE}/>
      <rect x="404" y="194" width="68" height="36" rx="16" fill="#ffffff" ${THIN}/>
      <rect x="510" y="178" width="104" height="68" rx="28" fill="#ffffff" ${LINE}/>
      <rect x="528" y="194" width="68" height="36" rx="16" fill="#ffffff" ${THIN}/>

      <!-- Kitten Eyes, Triangle Nose, Whiskers & Confident Grin -->
      <ellipse cx="444" cy="322" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="438" cy="313" r="7" fill="#ffffff"/>
      <ellipse cx="556" cy="322" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="550" cy="313" r="7" fill="#ffffff"/>

      <polygon points="482,350 518,350 500,372" fill="#ffffff" ${THIN}/>
      <path d="M 470 388 Q 485 404 500 388 Q 515 404 530 388" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 382 346 L 420 354 M 380 374 L 418 374 M 618 346 L 580 354 M 620 374 L 582 374" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-sweetie',
    theme: 'paw-patrol',
    title: 'Sweetie Royal Pup',
    emoji: '👑',
    accent: '#f0d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Royal Gems & Twinkling Stars -->
      <polygon points="154,174 196,222 154,274 112,222" fill="#ffffff" ${LINE}/>
      <polygon points="154,196 176,222 154,250 132,222" fill="#ffffff" ${THIN}/>

      <polygon points="846,174 888,222 846,274 804,222" fill="#ffffff" ${LINE}/>
      <polygon points="846,196 868,222 846,250 824,222" fill="#ffffff" ${THIN}/>

      <path d="M 164 416 L 176 444 L 206 450 L 176 460 L 164 488 L 152 460 L 122 450 L 152 444 Z" fill="#ffffff" ${THIN}/>
      <path d="M 836 416 L 848 444 L 878 450 L 848 460 L 836 488 L 824 460 L 794 450 L 824 444 Z" fill="#ffffff" ${THIN}/>

      <!-- Royal Pillow Cushion with Corner Tassels -->
      <circle cx="174" cy="610" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="826" cy="610" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="178" cy="726" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="822" cy="726" r="24" fill="#ffffff" ${LINE}/>
      <path d="M 192 606 Q 500 564 808 606 C 858 644 850 722 786 742 Q 500 778 214 742 C 150 722 142 644 192 606 Z" fill="#ffffff" ${LINE}/>
      <!-- Pillow Decorative Stripe -->
      <path d="M 176 672 Q 500 704 824 672" fill="none" ${THIN}/>

      <!-- Fluffy Curled Terrier Tail -->
      <path d="M 618 586 C 682 582 728 530 718 476 C 712 444 674 444 666 472 C 658 502 638 524 608 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Terrier Body -->
      <path d="M 374 442 C 344 514 350 618 398 660 C 454 680 546 680 602 660 C 650 618 656 514 626 442 Z" fill="#ffffff" ${LINE}/>
      <!-- Fluffy Chest Patch -->
      <path d="M 434 494 C 414 554 436 624 500 632 C 564 624 586 554 566 494 Z" fill="#ffffff" ${THIN}/>

      <!-- Dainty Front Paws -->
      <ellipse cx="430" cy="656" rx="44" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="570" cy="656" rx="44" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Fancy Scalloped Royal Collar & Crown Tag -->
      <path d="M 384 432 Q 500 470 616 432 L 606 474 Q 554 504 500 492 Q 446 504 394 474 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="508" r="34" fill="#ffffff" ${LINE}/>
      <path d="M 480 518 L 484 496 L 494 506 L 500 490 L 506 506 L 516 496 L 520 518 Z" fill="#ffffff" ${THIN}/>

      <!-- Pointy Westie Terrier Ears -->
      <path d="M 366 286 L 314 148 L 434 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 370 266 L 340 184 L 412 222 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 286 L 686 148 L 566 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 630 266 L 660 184 L 588 222 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Scalloped Westie Terrier Head -->
      <path d="M 358 312 C 358 238 416 198 500 198 C 584 198 642 238 642 312 C 674 334 670 384 632 396 C 626 434 574 452 500 450 C 426 452 374 434 368 396 C 330 384 326 334 358 312 Z" fill="#ffffff" ${LINE}/>

      <!-- Jeweled Royal Tiara -->
      <path d="M 418 206 L 402 122 L 456 158 L 500 96 L 544 158 L 598 122 L 582 206 Q 500 222 418 206 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="166" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="180" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="554" cy="180" r="11" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Lashed Eyes, Nose & Sweet Royal Smile -->
      <ellipse cx="404" cy="356" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="596" cy="356" rx="22" ry="14" fill="#ffffff" ${THIN}/>

      <ellipse cx="444" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="438" cy="307" r="7" fill="#ffffff"/>
      <path d="M 424 298 L 406 288 M 434 290 L 422 276" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="556" cy="316" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="550" cy="307" r="7" fill="#ffffff"/>
      <path d="M 576 298 L 594 288 M 566 290 L 578 276" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <path d="M 476 352 C 476 338 524 338 524 352 C 524 366 508 376 500 376 C 492 376 476 366 476 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 468 394 Q 500 416 532 394" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-mighty-pups',
    theme: 'paw-patrol',
    title: 'Mighty Super Pup',
    emoji: '⚡',
    accent: '#ffe49e',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Big Comic Stars & Energy Bolts -->
      <path d="M 136 144 L 154 184 L 198 190 L 164 218 L 174 260 L 136 238 L 98 260 L 108 218 L 74 190 L 118 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 132 L 870 172 L 914 178 L 880 206 L 890 248 L 852 226 L 814 248 L 824 206 L 790 178 L 834 172 Z" fill="#ffffff" ${LINE}/>
      <polygon points="154,370 102,456 144,456 116,540 198,434 152,434" fill="#ffffff" ${THIN}/>
      <polygon points="864,370 812,456 854,456 826,540 908,434 862,434" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Sky Clouds Below -->
      <path d="M 88 712 C 58 712 46 670 80 654 C 80 616 130 598 164 620 C 192 588 260 600 268 640 C 302 646 310 694 282 710 Z" fill="#ffffff" ${LINE}/>
      <path d="M 690 712 C 660 712 648 670 682 654 C 682 616 732 598 766 620 C 794 588 862 600 870 640 C 904 646 912 694 884 710 Z" fill="#ffffff" ${LINE}/>

      <!-- Billowing Flowing Superhero Cape! -->
      <path d="M 412 412 C 294 434 190 524 148 632 C 216 648 286 632 346 594 C 360 638 418 656 490 618 C 562 656 640 638 654 594 C 714 632 784 648 852 632 C 810 524 706 434 588 412 Z" fill="#ffffff" ${LINE}/>

      <!-- Flying Super-Suit Back Legs & Boots -->
      <path d="M 418 564 C 392 622 396 694 436 708 C 474 720 492 678 486 606 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 658 L 484 658 L 480 688 C 468 716 420 716 408 688 Z" fill="#ffffff" ${THIN}/>

      <path d="M 582 564 C 608 622 604 694 564 708 C 526 720 508 678 514 606 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 658 L 598 658 L 592 688 C 580 716 532 716 520 688 Z" fill="#ffffff" ${THIN}/>

      <!-- Heroic Flying Front Arms / Paws -->
      <path d="M 412 450 C 344 374 282 324 246 346 C 216 364 244 426 322 478 L 410 510 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 450 C 656 374 718 324 754 346 C 784 364 756 426 678 478 L 590 510 Z" fill="#ffffff" ${LINE}/>

      <!-- Super-Suit Torso Body -->
      <path d="M 402 426 C 384 494 396 588 446 626 L 554 626 C 604 588 616 494 598 426 Z" fill="#ffffff" ${LINE}/>
      <!-- Utility Belt -->
      <rect x="404" y="556" width="192" height="32" rx="12" fill="#ffffff" ${THIN}/>
      <rect x="476" y="550" width="48" height="44" rx="10" fill="#ffffff" ${LINE}/>

      <!-- Glowing Chest Lightning-Paw Shield Emblem -->
      <path d="M 442 442 Q 500 426 558 442 L 550 518 Q 500 554 450 518 Z" fill="#ffffff" ${LINE}/>
      <polygon points="508,448 476,494 500,494 486,534 526,484 502,484" fill="#ffffff" ${THIN}/>

      <!-- Pointy Superhero Pup Ears -->
      <path d="M 372 260 L 298 112 L 434 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 374 242 L 326 150 L 412 204 Z" fill="#ffffff" ${THIN}/>
      <path d="M 628 260 L 702 112 L 566 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 626 242 L 674 150 L 588 204 Z" fill="#ffffff" ${THIN}/>

      <!-- Mighty Pup Head -->
      <path d="M 358 298 C 358 220 416 178 500 178 C 584 178 642 220 642 298 C 642 378 586 426 500 426 C 414 426 358 378 358 298 Z" fill="#ffffff" ${LINE}/>

      <!-- Cool Superhero Domino Eye Mask! -->
      <path d="M 352 272 C 378 242 436 246 500 268 C 564 246 622 242 648 272 C 638 320 582 340 534 328 C 516 322 508 310 500 310 C 492 310 484 322 466 328 C 418 340 362 320 352 272 Z" fill="#ffffff" ${LINE}/>

      <!-- Bright Eyes Inside Mask -->
      <ellipse cx="442" cy="292" rx="28" ry="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="444" cy="292" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="439" cy="285" r="5" fill="#ffffff"/>

      <ellipse cx="558" cy="292" rx="28" ry="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="556" cy="292" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="551" cy="285" r="5" fill="#ffffff"/>

      <!-- Nose & Heroic Grin -->
      <path d="M 476 340 C 476 326 524 326 524 340 C 524 354 508 364 500 364 C 492 364 476 354 476 340 Z" fill="#ffffff" ${THIN}/>
      <path d="M 462 380 Q 500 408 538 380" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'paw-sea-patroller',
    theme: 'paw-patrol',
    title: 'Sea Patroller Boat',
    emoji: '⛵',
    accent: '#b8ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sun with Rays -->
      <circle cx="144" cy="136" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 144 54 L 156 76 L 132 76 Z" fill="#ffffff" ${THIN}/>
      <path d="M 144 218 L 156 196 L 132 196 Z" fill="#ffffff" ${THIN}/>
      <path d="M 62 136 L 84 124 L 84 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 226 136 L 204 124 L 204 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 78 L 110 90 L 96 104 Z" fill="#ffffff" ${THIN}/>
      <path d="M 202 78 L 190 104 L 176 90 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Sky Cloud -->
      <path d="M 736 176 C 712 176 704 144 730 130 C 728 98 768 82 798 100 C 820 78 870 90 876 122 C 902 126 910 162 888 174 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Cartoon Seagulls -->
      <path d="M 272 220 Q 302 184 332 216 Q 362 184 392 220" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 676 266 Q 700 236 724 262 Q 748 236 772 266" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Back Ocean Wave Layer -->
      <path d="M -10 584 Q 125 530 250 584 Q 375 638 500 584 Q 625 530 750 584 Q 880 638 1010 584 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Flagpole & Waving Paw Pennant Flag -->
      <rect x="616" y="128" width="18" height="176" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 634 136 Q 716 116 786 154 Q 718 192 634 218 Z" fill="#ffffff" ${LINE}/>
      <circle cx="688" cy="172" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="672" cy="154" r="6" fill="#ffffff" ${THIN}/>
      <circle cx="688" cy="148" r="6" fill="#ffffff" ${THIN}/>
      <circle cx="704" cy="154" r="6" fill="#ffffff" ${THIN}/>

      <!-- Radar Dome & Rescue Lightbar on Bridge -->
      <rect x="444" y="218" width="94" height="36" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="478" y="220" width="26" height="32" fill="#ffffff" ${THIN}/>

      <!-- Upper Bridge Cabin -->
      <path d="M 326 420 L 368 254 L 642 254 L 672 420 Z" fill="#ffffff" ${LINE}/>
      <!-- Wide Captain's Bridge Windows -->
      <path d="M 366 382 L 392 288 L 494 288 L 494 382 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 382 L 516 288 L 618 288 L 636 382 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Rescue Boat Hull -->
      <path d="M 116 436 C 176 418 326 412 500 412 C 674 412 818 418 878 446 L 832 618 L 194 618 Z" fill="#ffffff" ${LINE}/>

      <!-- Waterline Hull Stripe -->
      <path d="M 142 504 L 860 504 L 844 562 L 166 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Circular Porthole Windows -->
      <circle cx="294" cy="462" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="294" cy="462" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="404" cy="462" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="404" cy="462" r="14" fill="#ffffff" ${THIN}/>

      <!-- Big Striped Lifebuoy Ring Hung on Hull -->
      <circle cx="574" cy="498" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="574" cy="498" r="26" fill="#ffffff" ${LINE}/>
      <path d="M 556 444 L 592 444 L 586 474 L 562 474 Z" fill="#ffffff" ${THIN}/>
      <path d="M 556 552 L 592 552 L 586 522 L 562 522 Z" fill="#ffffff" ${THIN}/>
      <path d="M 520 480 L 520 516 L 550 510 L 550 486 Z" fill="#ffffff" ${THIN}/>
      <path d="M 628 480 L 628 516 L 598 510 L 598 486 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Paw Shield on Boat Bow -->
      <path d="M 702 448 Q 752 436 802 448 L 796 516 Q 752 548 708 516 Z" fill="#ffffff" ${LINE}/>
      <circle cx="752" cy="498" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="734" cy="474" r="7" fill="#ffffff" ${THIN}/>
      <circle cx="752" cy="466" r="7" fill="#ffffff" ${THIN}/>
      <circle cx="770" cy="474" r="7" fill="#ffffff" ${THIN}/>

      <!-- Front Ocean Wave Layer (Boat Riding the Waves!) -->
      <path d="M -10 644 Q 115 586 240 644 Q 365 702 490 644 Q 615 586 740 644 Q 875 702 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Foam Swirl Highlights on Wave -->
      <path d="M -10 726 Q 160 676 330 726 Q 500 776 670 726 Q 840 676 1010 726 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  }
];
