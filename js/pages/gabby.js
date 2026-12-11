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
      <path d="M 108 188 C 108 162 144 158 152 182 C 160 158 196 162 196 188 C 196 218 152 248 152 248 C 152 248 108 218 108 188 Z" fill="#ffffff" ${LINE}/>
      <path d="M 816 174 C 816 152 846 148 852 168 C 858 148 888 152 888 174 C 888 198 852 222 852 222 C 852 222 816 198 816 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 148 396 L 160 428 L 194 436 L 160 446 L 148 478 L 136 446 L 102 436 L 136 428 Z" fill="#ffffff" ${THIN}/>
      <path d="M 862 432 L 874 462 L 906 470 L 874 480 L 862 510 L 850 480 L 818 470 L 850 462 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy floor mat -->
      <ellipse cx="500" cy="738" rx="284" ry="36" fill="#ffffff" ${LINE}/>

      <!-- Continuous voluminous curly hair framing head smoothly (single cohesive silhouette!) -->
      <path d="M 350 202
               C 316 188 278 216 286 254
               C 242 260 226 306 252 340
               C 226 376 248 424 294 428
               C 302 464 348 478 384 454
               L 616 454
               C 652 478 698 464 706 428
               C 752 424 774 376 748 340
               C 774 306 758 260 714 254
               C 722 216 684 188 650 202
               C 626 154 558 146 500 156
               C 442 146 374 154 350 202 Z" fill="#ffffff" ${LINE}/>
      <!-- Subtle curl texture arcs inside hair silhouette -->
      <path d="M 284 304 C 304 296 314 316 300 330 M 280 382 C 300 374 316 392 302 408 M 716 304 C 696 296 686 316 700 330 M 720 382 C 700 374 684 392 698 408" fill="none" ${THIN}/>

      <!-- Energetic Waving Right Arm (striped long sleeve) -->
      <path d="M 594 470 C 668 450 726 404 762 332 L 808 358 C 766 444 698 498 604 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 456 L 656 504 M 676 432 L 708 474 M 714 396 L 754 430 M 744 360 L 788 388" fill="none" ${THIN}/>
      <!-- Open waving hand with cute fingers -->
      <path d="M 758 332 C 742 306 756 280 776 288 C 782 264 808 264 812 290 C 826 276 850 290 836 312 C 852 318 850 342 828 346 C 830 364 808 378 788 368 L 756 350 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Arm on Hip (striped long sleeve) -->
      <path d="M 406 470 C 330 482 282 526 296 576 C 308 614 358 618 398 598 L 402 556 C 374 566 350 560 346 546 C 342 530 368 514 412 508 Z" fill="#ffffff" ${LINE}/>
      <path d="M 364 480 L 380 522 M 322 504 L 352 538 M 302 556 L 348 554 M 328 606 L 354 564" fill="none" ${THIN}/>
      <ellipse cx="394" cy="576" rx="22" ry="18" fill="#ffffff" ${LINE}/>

      <!-- Legs and High-Top Sneakers -->
      <path d="M 418 620 L 410 704 L 478 704 L 484 620 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 620 L 522 704 L 590 704 L 582 620 Z" fill="#ffffff" ${LINE}/>
      <!-- Rolled denim cuffs -->
      <rect x="404" y="676" width="80" height="28" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="516" y="676" width="80" height="28" rx="10" fill="#ffffff" ${THIN}/>
      <!-- Sneakers -->
      <path d="M 384 704 C 368 706 364 744 392 746 L 478 746 C 492 746 494 704 476 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 374 730 L 486 730" fill="none" ${THIN}/>
      <path d="M 524 704 C 506 704 508 746 522 746 L 608 746 C 636 744 632 706 616 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 514 730 L 626 730" fill="none" ${THIN}/>

      <!-- Striped Long-Sleeve Shirt Torso -->
      <path d="M 402 448 C 440 434 560 434 598 448 L 614 626 C 556 642 444 642 386 626 Z" fill="#ffffff" ${LINE}/>
      <path d="M 400 480 L 600 480 M 396 512 L 604 512 M 392 544 L 608 544" fill="none" ${THIN}/>

      <!-- Denim Overalls with Straps & Cute Kitty Pocket -->
      <path d="M 426 442 L 456 442 L 456 516 L 426 516 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 442 L 574 442 L 574 516 L 544 516 Z" fill="#ffffff" ${LINE}/>
      <path d="M 406 508 L 594 508 L 610 628 C 552 642 448 642 390 628 Z" fill="#ffffff" ${LINE}/>
      <!-- Denim Jacket Lapels framing overalls -->
      <path d="M 398 446 L 428 442 L 418 544 L 388 534 Z" fill="#ffffff" ${LINE}/>
      <path d="M 602 446 L 572 442 L 582 544 L 612 534 Z" fill="#ffffff" ${LINE}/>
      <!-- Overall Buttons -->
      <circle cx="441" cy="524" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="559" cy="524" r="10" fill="#ffffff" ${THIN}/>
      <!-- Cute Cat-Face Pocket on Overalls -->
      <path d="M 462 558 L 468 536 L 486 550 L 514 550 L 532 536 L 538 558 L 538 600 C 538 614 462 614 462 600 Z" fill="#ffffff" ${THIN}/>
      <circle cx="486" cy="574" r="5" fill="#2b2236"/>
      <circle cx="514" cy="574" r="5" fill="#2b2236"/>
      <polygon points="495,582 505,582 500,588" fill="#2b2236"/>
      <path d="M 490 594 Q 500 602 510 594" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <!-- Neck -->
      <rect x="472" y="400" width="56" height="50" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Signature Striped Cat-Ear Headband -->
      <path d="M 352 248 C 362 146 638 146 648 248 L 620 256 C 614 176 386 176 380 256 Z" fill="#ffffff" ${LINE}/>
      <!-- Left Cat Ear with Signature Stripes -->
      <path d="M 358 198 L 330 78 L 444 156 Z" fill="#ffffff" ${LINE}/>
      <path d="M 348 152 L 408 134 M 340 116 L 376 106" fill="none" ${THIN}/>
      <path d="M 372 184 L 358 122 L 418 162 Z" fill="#ffffff" ${THIN}/>
      <!-- Right Cat Ear with Signature Stripes -->
      <path d="M 642 198 L 670 78 L 556 156 Z" fill="#ffffff" ${LINE}/>
      <path d="M 652 152 L 592 134 M 660 116 L 624 106" fill="none" ${THIN}/>
      <path d="M 628 184 L 642 122 L 582 162 Z" fill="#ffffff" ${THIN}/>

      <!-- Gabby's Head & Cute Ears -->
      <circle cx="364" cy="332" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="636" cy="332" r="24" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="312" rx="134" ry="122" fill="#ffffff" ${LINE}/>

      <!-- Curly Forehead Bangs seamlessly connecting to hair silhouette -->
      <path d="M 366 296
               C 366 220 426 184 494 188
               C 534 174 596 192 624 238
               C 636 258 638 282 634 298
               C 608 284 584 268 558 264
               C 534 282 504 264 476 258
               C 448 280 416 266 392 284
               C 380 292 372 296 366 296 Z" fill="#ffffff" ${LINE}/>

      <!-- Expressive Big Cartoon Eyes with Lashes & Eyebrows -->
      <path d="M 418 282 Q 444 266 470 280" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 530 280 Q 556 266 582 282" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Left Eye -->
      <ellipse cx="444" cy="322" rx="28" ry="30" fill="#ffffff" ${THIN}/>
      <ellipse cx="448" cy="324" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="440" cy="314" r="7" fill="#ffffff"/>
      <circle cx="456" cy="334" r="4" fill="#ffffff"/>
      <path d="M 416 308 L 400 296 M 422 298 L 412 284" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Right Eye -->
      <ellipse cx="556" cy="322" rx="28" ry="30" fill="#ffffff" ${THIN}/>
      <ellipse cx="552" cy="324" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="544" cy="314" r="7" fill="#ffffff"/>
      <circle cx="560" cy="334" r="4" fill="#ffffff"/>
      <path d="M 584 308 L 600 296 M 578 298 L 588 284" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Cute Nose, Cheeks & Joyful Open Smile -->
      <ellipse cx="404" cy="360" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="596" cy="360" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <path d="M 494 348 Q 500 356 506 348" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 456 368 Q 500 416 544 368 Q 500 378 456 368 Z" fill="#ffffff" ${THIN}/>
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

      <!-- Fluffy clouds and sparkles -->
      <path d="M 70 166 C 50 166 44 138 66 128 C 66 98 104 86 130 102 C 152 82 198 92 202 122 C 226 126 232 156 212 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 168 C 766 168 760 140 782 130 C 782 100 820 88 846 104 C 868 84 914 94 918 124 C 942 128 948 158 928 168 Z" fill="#ffffff" ${LINE}/>
      <path d="M 116 296 L 128 326 L 160 332 L 128 342 L 116 372 L 104 342 L 72 332 L 104 326 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 280 L 896 310 L 928 316 L 896 326 L 884 356 L 872 326 L 840 316 L 872 310 Z" fill="#ffffff" ${THIN}/>

      <!-- Rolling garden hill -->
      <path d="M -10 704 Q 250 666 500 694 Q 750 720 1010 684 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Whimsical Dollhouse Side Wings (gives true tiered fairytale silhouette!) -->
      <path d="M 184 446 C 184 402 222 384 260 384 L 260 712 L 184 712 Z" fill="#ffffff" ${LINE}/>
      <path d="M 740 384 C 778 384 816 402 816 446 L 816 712 L 740 712 Z" fill="#ffffff" ${LINE}/>
      <!-- Side Wing Scalloped Roofs -->
      <path d="M 168 446 C 176 382 222 362 268 368 L 268 446 Z" fill="#ffffff" ${LINE}/>
      <path d="M 832 446 C 824 382 778 362 732 368 L 732 446 Z" fill="#ffffff" ${LINE}/>
      <!-- Side Wing Arched Windows -->
      <path d="M 204 544 L 204 494 A 22 22 0 0 1 248 494 L 248 544 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 652 L 204 602 A 22 22 0 0 1 248 602 L 248 652 Z" fill="#ffffff" ${THIN}/>
      <path d="M 752 544 L 752 494 A 22 22 0 0 1 796 494 L 796 544 Z" fill="#ffffff" ${THIN}/>
      <path d="M 752 652 L 752 602 A 22 22 0 0 1 796 602 L 796 652 Z" fill="#ffffff" ${THIN}/>

      <!-- Chimney with Heart Puff -->
      <rect x="646" y="168" width="54" height="86" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 656 122 C 656 104 676 102 682 116 C 688 102 708 104 708 122 C 708 140 682 156 682 156 C 682 156 656 140 656 122 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Pointy Cat Ears on Top of Attic Dome -->
      <path d="M 294 242 L 264 62 L 424 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 312 214 L 292 106 L 392 168 Z" fill="#ffffff" ${THIN}/>
      <path d="M 706 242 L 736 62 L 576 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 688 214 L 708 106 L 608 168 Z" fill="#ffffff" ${THIN}/>

      <!-- Main Tall 3-Level Dollhouse Facade -->
      <rect x="256" y="330" width="488" height="384" rx="18" fill="#ffffff" ${LINE}/>
      <!-- Floor Divider Cornices -->
      <rect x="242" y="450" width="516" height="22" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="242" y="572" width="516" height="22" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Rounded Domed Cat-Face Attic Roof -->
      <path d="M 218 340 C 228 192 340 138 500 138 C 660 138 772 192 782 340 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped Roof Eave Trim -->
      <path d="M 206 334 Q 248 370 290 334 Q 332 370 374 334 Q 416 370 458 334 Q 500 370 542 334 Q 584 370 626 334 Q 668 370 710 334 Q 752 370 794 334 L 794 316 L 206 316 Z" fill="#ffffff" ${LINE}/>

      <!-- Cat-Face Attic Windows (Two Cat-Eye Windows + Nose Emblem + Whisker Bars!) -->
      <path d="M 382 268 C 382 218 454 218 454 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 418 230 L 418 268" fill="none" ${THIN}/>
      <path d="M 546 268 C 546 218 618 218 618 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 582 230 L 582 268" fill="none" ${THIN}/>
      <!-- Cat Nose Roof Emblem & Smile -->
      <polygon points="480,276 520,276 500,298" fill="#ffffff" ${THIN}/>
      <path d="M 476 306 Q 488 318 500 306 Q 512 318 524 306" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <!-- Cat-Whisker Attic Bars -->
      <path d="M 264 246 L 348 258 M 256 276 L 346 280 M 266 304 L 348 298" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 736 246 L 652 258 M 744 276 L 654 280 M 734 304 L 652 298" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- 3rd Floor Arched Rooms & Center Balcony with Scalloped Railing -->
      <path d="M 284 446 L 284 398 A 34 34 0 0 1 352 398 L 352 446 Z" fill="#ffffff" ${LINE}/>
      <path d="M 648 446 L 648 398 A 34 34 0 0 1 716 398 L 716 446 Z" fill="#ffffff" ${LINE}/>
      <!-- Center Arched Balcony Door -->
      <path d="M 432 450 L 432 396 A 68 50 0 0 1 568 396 L 568 450 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 346 L 500 450" fill="none" ${THIN}/>
      <!-- Scalloped Balcony Railing -->
      <path d="M 412 426 Q 434 446 456 426 Q 478 446 500 426 Q 522 446 544 426 Q 566 446 588 426 L 588 454 L 412 454 Z" fill="#ffffff" ${THIN}/>

      <!-- 2nd Floor Arched Windows & Scalloped Awnings -->
      <path d="M 282 568 L 282 518 A 36 36 0 0 1 354 518 L 354 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 318 482 L 318 568 M 282 532 L 354 532" fill="none" ${THIN}/>
      <path d="M 442 568 L 442 518 A 58 42 0 0 1 558 518 L 558 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 476 L 500 568 M 442 530 L 558 530" fill="none" ${THIN}/>
      <path d="M 646 568 L 646 518 A 36 36 0 0 1 718 518 L 718 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 682 482 L 682 568 M 646 532 L 718 532" fill="none" ${THIN}/>

      <!-- 1st Floor Side Windows with Flower Boxes -->
      <rect x="284" y="612" width="84" height="68" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 326 612 L 326 680 M 284 646 L 368 646" fill="none" ${THIN}/>
      <rect x="274" y="672" width="104" height="24" rx="8" fill="#ffffff" ${THIN}/>

      <rect x="632" y="612" width="84" height="68" rx="14" fill="#ffffff" ${LINE}/>
      <path d="M 674 612 L 674 680 M 632 646 L 716 646" fill="none" ${THIN}/>
      <rect x="622" y="672" width="104" height="24" rx="8" fill="#ffffff" ${THIN}/>

      <!-- Big Cat-Ear / Heart Arched Front Doorway -->
      <path d="M 436 604 L 424 552 L 474 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 604 L 576 552 L 526 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 714 L 432 616 A 68 60 0 0 1 568 616 L 568 714 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 624 C 472 606 496 602 500 618 C 504 602 528 606 528 624 C 528 644 500 662 500 662 C 500 662 472 644 472 624 Z" fill="#ffffff" ${THIN}/>
      <circle cx="542" cy="672" r="9" fill="#ffffff" ${THIN}/>

      <!-- Stepping Stone Path -->
      <ellipse cx="500" cy="748" rx="86" ry="22" fill="#ffffff" ${LINE}/>

      <!-- Cute Cat-Ear Meow-Mail Mailbox on the Right Side! -->
      <g>
        <rect x="874" y="622" width="24" height="106" rx="10" fill="#ffffff" ${LINE}/>
        <!-- Raised Flag -->
        <path d="M 930 582 L 950 582 L 950 524 L 982 524 L 982 552 L 950 552" fill="none" ${THIN}/>
        <rect x="950" y="524" width="32" height="28" rx="4" fill="#ffffff" ${THIN}/>
        <!-- Mailbox Cat Ears -->
        <path d="M 852 544 L 844 494 L 886 528 Z" fill="#ffffff" ${LINE}/>
        <path d="M 922 544 L 930 494 L 888 528 Z" fill="#ffffff" ${LINE}/>
        <!-- Mailbox Body -->
        <path d="M 842 626 L 842 562 A 44 40 0 0 1 930 562 L 930 626 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Cat Face on Mailbox -->
        <circle cx="870" cy="576" r="6" fill="#2b2236"/>
        <circle cx="902" cy="576" r="6" fill="#2b2236"/>
        <polygon points="880,588 892,588 886,596" fill="#2b2236"/>
        <path d="M 874 604 Q 886 614 898 604" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Garden Flower on Left -->
      <g>
        <circle cx="88" cy="722" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="122" cy="722" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="105" cy="702" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="105" cy="742" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="105" cy="722" r="14" fill="#ffffff" ${THIN}/>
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

      <!-- Floating stars & hearts -->
      <path d="M 152 168 L 166 206 L 208 212 L 176 238 L 184 280 L 152 258 L 120 280 L 128 238 L 96 212 L 138 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 848 164 L 862 202 L 904 208 L 872 234 L 880 276 L 848 254 L 816 276 L 824 234 L 792 208 L 834 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 796 426 C 796 404 828 400 834 420 C 840 400 872 404 872 426 C 872 452 834 476 834 476 C 834 476 796 452 796 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Ground cushion -->
      <ellipse cx="500" cy="730" rx="258" ry="36" fill="#ffffff" ${LINE}/>

      <!-- Cute Slender Cat Tail curling up behind -->
      <path d="M 608 614 C 696 618 764 574 762 512 C 760 468 716 462 708 496 C 702 520 726 528 718 552 C 708 576 664 584 610 578 Z" fill="#ffffff" ${LINE}/>

      <!-- Open "Hug Attack!" Plush Arms with Paw Pads -->
      <path d="M 382 478 C 304 452 248 408 218 344 C 200 306 244 280 274 312 C 304 344 340 388 398 422 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="242" cy="322" rx="18" ry="14" fill="#ffffff" ${THIN}/>
      <path d="M 618 478 C 696 452 752 408 782 344 C 800 306 756 280 726 312 C 696 344 660 388 602 422 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="758" cy="322" rx="18" ry="14" fill="#ffffff" ${THIN}/>

      <!-- Chubby Plush Legs & Feet with Paw Pads -->
      <path d="M 402 624 C 384 676 394 732 444 732 C 480 732 490 696 484 632 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="440" cy="696" rx="24" ry="18" fill="#ffffff" ${THIN}/>
      <path d="M 598 624 C 616 676 606 732 556 732 C 520 732 510 696 516 632 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="560" cy="696" rx="24" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Plush Half-Panda Half-Cat Body -->
      <path d="M 380 426 C 344 504 350 622 414 664 C 466 686 534 686 586 664 C 650 622 656 504 620 426 Z" fill="#ffffff" ${LINE}/>
      <!-- Classic Panda Shoulder Band smoothly following body contour -->
      <path d="M 380 426 Q 500 462 620 426 C 626 444 632 464 635 484 Q 500 518 365 484 C 368 464 374 444 380 426 Z" fill="#ffffff" ${LINE}/>
      <!-- Soft Round Tummy Patch -->
      <ellipse cx="500" cy="574" rx="92" ry="74" fill="#ffffff" ${THIN}/>

      <!-- Signature Striped Waist Pandy Pack (Fanny Pack buckled around waist!) -->
      <!-- Waist Belt -->
      <path d="M 358 552 Q 500 584 642 552 L 644 584 Q 500 616 356 584 Z" fill="#ffffff" ${LINE}/>
      <!-- Pandy Pack Pouch centered on waist -->
      <path d="M 412 544 L 588 544 C 600 544 606 558 602 582 C 596 618 564 636 500 636 C 436 636 404 618 398 582 C 394 558 400 544 412 544 Z" fill="#ffffff" ${LINE}/>
      <!-- Stripes across the Pandy Pack -->
      <path d="M 440 578 L 444 628 M 478 584 L 478 635 M 522 584 L 522 635 M 560 578 L 556 628" fill="none" ${THIN}/>
      <!-- Curved Top Flap & Cute Paw Buckle -->
      <path d="M 404 544 L 596 544 L 594 568 Q 500 598 406 568 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="576" r="14" fill="#ffffff" ${THIN}/>

      <!-- Round Plush Panda Ears (distinctly rounded!) -->
      <circle cx="364" cy="184" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="368" cy="188" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="636" cy="184" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="632" cy="188" r="28" fill="#ffffff" ${THIN}/>

      <!-- Big Plush Rounded Head with Soft Cheek Curves -->
      <path d="M 500 162 C 594 162 666 216 666 300 C 666 382 598 438 500 438 C 402 438 334 382 334 300 C 334 216 406 162 500 162 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Top Hair Tuft -->
      <path d="M 474 166 C 482 132 508 130 512 162 C 524 140 544 150 532 170 Z" fill="#ffffff" ${LINE}/>

      <!-- Soft Organic Teardrop/Angled Panda Eye Patches (clearly panda patches, NOT round spectacles!) -->
      <path d="M 454 252 C 426 244 384 268 378 308 C 374 338 398 356 426 352 C 454 348 474 322 474 290 C 474 268 468 256 454 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 546 252 C 574 244 616 268 622 308 C 626 338 602 356 574 352 C 546 348 526 322 526 290 C 526 268 532 256 546 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Sparkling Eyes inside the Panda Patches -->
      <ellipse cx="432" cy="298" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="426" cy="288" r="7" fill="#ffffff"/>
      <circle cx="438" cy="308" r="4" fill="#ffffff"/>
      <ellipse cx="568" cy="298" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="562" cy="288" r="7" fill="#ffffff"/>
      <circle cx="574" cy="308" r="4" fill="#ffffff"/>

      <!-- Cute Triangular Cat Nose, Rosy Cheeks, :3 Smile & Whiskers -->
      <ellipse cx="384" cy="364" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="616" cy="364" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <polygon points="482,332 518,332 500,352" fill="#ffffff" ${THIN}/>
      <path d="M 468 368 Q 484 388 500 368 Q 516 388 532 368" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 320 326 L 364 334 M 316 356 L 362 356 M 680 326 L 636 334 M 684 356 L 638 356" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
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

      <!-- Floating candy sprinkles & sparkles -->
      <rect x="134" y="168" width="54" height="20" rx="10" transform="rotate(-26 161 178)" fill="#ffffff" ${THIN}/>
      <rect x="818" y="176" width="54" height="20" rx="10" transform="rotate(24 845 186)" fill="#ffffff" ${THIN}/>
      <rect x="116" y="458" width="50" height="20" rx="10" transform="rotate(30 141 468)" fill="#ffffff" ${THIN}/>
      <rect x="832" y="470" width="50" height="20" rx="10" transform="rotate(-28 857 480)" fill="#ffffff" ${THIN}/>
      <path d="M 192 294 L 204 324 L 236 330 L 204 340 L 192 370 L 180 340 L 148 330 L 180 324 Z" fill="#ffffff" ${THIN}/>
      <path d="M 812 310 L 824 340 L 856 346 L 824 356 L 812 386 L 800 356 L 768 346 L 800 340 Z" fill="#ffffff" ${THIN}/>

      <!-- Scalloped dessert plate -->
      <ellipse cx="500" cy="722" rx="284" ry="42" fill="#ffffff" ${LINE}/>

      <!-- Tiny Stubby Joyful Cat Paws & Little Feet -->
      <path d="M 346 534 C 288 514 260 476 280 452 C 300 428 334 456 362 490 Z" fill="#ffffff" ${LINE}/>
      <path d="M 654 534 C 712 514 740 476 720 452 C 700 428 666 456 638 490 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="434" cy="712" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="566" cy="712" rx="44" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Pleated Paper Cupcake Wrapper Body -->
      <path d="M 332 486 L 668 486 L 626 696 Q 500 724 374 696 Z" fill="#ffffff" ${LINE}/>
      <path d="M 390 486 L 414 704 M 446 486 L 458 708 M 500 486 L 500 710 M 554 486 L 542 708 M 610 486 L 586 704" fill="none" ${THIN}/>
      <!-- Scalloped Wrapper Rim -->
      <path d="M 326 484 Q 360 508 394 484 Q 430 508 466 484 Q 500 508 534 484 Q 570 508 606 484 Q 640 508 674 484 L 668 466 L 332 466 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears emerging from Frosting Dome -->
      <path d="M 340 310 L 314 176 L 428 242 Z" fill="#ffffff" ${LINE}/>
      <path d="M 354 286 L 338 214 L 404 250 Z" fill="#ffffff" ${THIN}/>
      <path d="M 660 310 L 686 176 L 572 242 Z" fill="#ffffff" ${LINE}/>
      <path d="M 646 286 L 662 214 L 596 250 Z" fill="#ffffff" ${THIN}/>

      <!-- Soft Rounded Cat Face Base -->
      <path d="M 326 392 C 306 320 364 258 500 258 C 636 258 694 320 674 392 C 690 444 654 486 594 486 L 406 486 C 346 486 310 444 326 392 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Swirled Whipped-Frosting Dome Sitting on Top of Cakey's Head -->
      <path d="M 316 322
               C 300 274 336 232 384 228
               C 396 178 446 156 500 156
               C 554 156 604 178 616 228
               C 664 232 700 274 684 322
               C 656 336 630 314 604 310
               C 574 328 542 304 500 304
               C 458 304 426 328 396 310
               C 370 314 344 336 316 322 Z" fill="#ffffff" ${LINE}/>
      <!-- Frosting Swirl Ridge -->
      <path d="M 386 234 Q 500 268 614 234" fill="none" ${THIN}/>

      <!-- Plump Strawberry/Berry Topping right on top of the Frosting Swirl! -->
      <g>
        <path d="M 454 128 C 446 156 472 198 500 198 C 528 198 554 156 546 128 C 538 104 462 104 454 128 Z" fill="#ffffff" ${LINE}/>
        <path d="M 464 114 Q 482 128 500 106 Q 518 128 536 114 L 522 86 L 500 98 L 478 86 Z" fill="#ffffff" ${LINE}/>
        <circle cx="482" cy="144" r="4" fill="#2b2236"/>
        <circle cx="518" cy="144" r="4" fill="#2b2236"/>
        <circle cx="500" cy="168" r="4" fill="#2b2236"/>
      </g>

      <!-- Colorful Candy Sprinkles on Frosting Dome -->
      <rect x="404" y="196" width="38" height="15" rx="7" transform="rotate(-24 423 203)" fill="#ffffff" ${THIN}/>
      <rect x="558" y="196" width="38" height="15" rx="7" transform="rotate(24 577 203)" fill="#ffffff" ${THIN}/>
      <rect x="342" y="268" width="38" height="15" rx="7" transform="rotate(28 361 275)" fill="#ffffff" ${THIN}/>
      <rect x="468" y="264" width="40" height="15" rx="7" transform="rotate(-10 488 271)" fill="#ffffff" ${THIN}/>
      <rect x="618" y="268" width="38" height="15" rx="7" transform="rotate(-28 637 275)" fill="#ffffff" ${THIN}/>

      <!-- Adorable Cakey Cat Face -->
      <ellipse cx="394" cy="422" rx="26" ry="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="606" cy="422" rx="26" ry="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="436" cy="384" rx="20" ry="24" fill="#2b2236"/>
      <circle cx="429" cy="375" r="7" fill="#ffffff"/>
      <circle cx="442" cy="394" r="4" fill="#ffffff"/>
      <ellipse cx="564" cy="384" rx="20" ry="24" fill="#2b2236"/>
      <circle cx="557" cy="375" r="7" fill="#ffffff"/>
      <circle cx="570" cy="394" r="4" fill="#ffffff"/>
      <polygon points="484,406 516,406 500,424" fill="#ffffff" ${THIN}/>
      <path d="M 468 436 Q 484 456 500 436 Q 516 456 532 436" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 332 390 L 374 398 M 328 418 L 372 420 M 668 390 L 626 398 M 672 418 L 628 420" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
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

      <!-- Floating Underwater Bubbles -->
      <circle cx="144" cy="176" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="206" cy="126" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="122" cy="268" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="844" cy="166" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="782" cy="122" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="876" cy="256" r="22" fill="#ffffff" ${THIN}/>

      <!-- Sandy Ocean Floor -->
      <path d="M -10 704 Q 260 668 500 698 Q 740 726 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Swaying Seaweed -->
      <path d="M 106 718 C 78 652 124 592 94 522 C 136 548 154 618 138 718 Z" fill="#ffffff" ${LINE}/>
      <path d="M 880 718 C 854 652 904 594 872 522 C 914 552 928 624 912 718 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Starfish on Seafloor -->
      <path d="M 218 658 L 234 696 L 274 700 L 244 726 L 254 766 L 218 744 L 182 766 L 192 726 L 162 700 L 202 696 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Fluttering Twin Mermaid Tail Fins with Delicate Fin Rays -->
      <path d="M 684 574 C 734 494 834 480 864 532 C 884 568 836 624 746 618 Z" fill="#ffffff" ${LINE}/>
      <path d="M 716 584 Q 778 552 838 544 M 722 598 Q 782 580 840 578" fill="none" ${THIN}/>
      <path d="M 686 594 C 760 598 852 630 854 686 C 856 728 776 742 706 664 Z" fill="#ffffff" ${LINE}/>
      <path d="M 716 616 Q 778 640 826 670 M 712 632 Q 764 668 800 704" fill="none" ${THIN}/>

      <!-- Graceful S-Curved Sparkly Mermaid Fishtail with Layered Scales -->
      <path d="M 384 510 C 374 622 454 698 584 684 C 648 676 694 644 714 588 C 678 574 628 594 584 576 C 546 560 532 532 536 504 Z" fill="#ffffff" ${LINE}/>
      <!-- Layered Fish Scale Rows (clean edge-to-edge scallops for coloring!) -->
      <path d="M 390 554 Q 424 580 460 554 Q 498 580 538 548" fill="none" ${THIN}/>
      <path d="M 404 606 Q 444 634 484 606 Q 528 632 568 592 Q 598 614 626 588" fill="none" ${THIN}/>
      <path d="M 448 656 Q 496 678 542 646 Q 590 668 634 630 Q 664 642 692 608" fill="none" ${THIN}/>

      <!-- Scalloped Waist Fin Peplum -->
      <path d="M 374 512 Q 406 544 438 514 Q 470 544 502 514 Q 532 544 552 508 L 538 480 L 386 480 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Arm Holding Sparkly Spa Potion Bottle! -->
      <path d="M 394 428 C 330 434 282 414 256 376 C 242 354 270 332 292 352 C 318 376 352 388 400 388 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Spa Potion Bottle -->
      <g>
        <circle cx="242" cy="294" r="16" fill="#ffffff" ${THIN}/>
        <rect x="228" y="310" width="28" height="24" rx="6" fill="#ffffff" ${THIN}/>
        <circle cx="242" cy="376" r="44" fill="#ffffff" ${LINE}/>
        <path d="M 200 384 Q 242 368 284 384" fill="none" ${THIN}/>
        <circle cx="232" cy="356" r="9" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <circle cx="256" cy="364" r="6" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
      </g>

      <!-- Graceful Right Arm -->
      <path d="M 532 428 C 598 440 644 420 672 382 C 686 362 660 338 638 358 C 612 378 580 390 528 388 Z" fill="#ffffff" ${LINE}/>

      <!-- Slender Cat Torso -->
      <path d="M 392 388 L 534 388 L 540 492 L 386 492 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Scalloped Spa Scarf / Neck Collar -->
      <path d="M 382 390 Q 418 432 462 414 Q 508 432 544 390 L 530 374 L 396 374 Z" fill="#ffffff" ${LINE}/>
      <circle cx="463" cy="422" r="14" fill="#ffffff" ${THIN}/>

      <!-- Sleek Pointy Cat Ears with Tiny Fin-Scallop Accents -->
      <path d="M 326 266 L 294 128 L 414 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 336 244 L 318 168 L 388 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 600 266 L 632 128 L 512 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 590 244 L 608 168 L 538 206 Z" fill="#ffffff" ${THIN}/>

      <!-- Sleek Rounded MerCat Head -->
      <ellipse cx="463" cy="296" rx="146" ry="120" fill="#ffffff" ${LINE}/>

      <!-- Cute Scalloped Seashell Emblem RIGHT on her Forehead (NOT a star!) -->
      <g>
        <path d="M 434 226 C 420 202 436 184 452 190 C 456 176 470 176 474 190 C 490 184 506 202 492 226 L 478 242 L 448 242 Z" fill="#ffffff" ${LINE}/>
        <path d="M 463 242 L 463 184 M 454 242 L 442 194 M 472 242 L 484 194" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Glamorous Expressive Eyes with Lashes -->
      <ellipse cx="372" cy="336" rx="22" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="554" cy="336" rx="22" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="408" cy="300" rx="24" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="412" cy="302" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="406" cy="294" r="6" fill="#ffffff"/>
      <path d="M 384 286 L 368 274 M 390 278 L 380 264" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="518" cy="300" rx="24" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="514" cy="302" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="508" cy="294" r="6" fill="#ffffff"/>
      <path d="M 542 286 L 558 274 M 536 278 L 546 264" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Cute Cat Nose, :3 Smile & Whiskers -->
      <polygon points="448,324 478,324 463,342" fill="#ffffff" ${THIN}/>
      <path d="M 436 354 Q 450 370 463 354 Q 476 370 490 354" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 300 310 L 344 318 M 296 338 L 342 340 M 626 310 L 582 318 M 630 338 L 584 340" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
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
      <path d="M 142 164 L 154 198 L 190 206 L 154 216 L 142 250 L 130 216 L 94 206 L 130 198 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 146 L 866 184 L 906 192 L 866 204 L 852 242 L 838 204 L 798 192 L 838 184 Z" fill="#ffffff" ${THIN}/>
      <path d="M 886 356 L 896 382 L 924 388 L 896 396 L 886 422 L 876 396 L 848 388 L 876 382 Z" fill="#ffffff" ${THIN}/>

      <!-- Floor shadow -->
      <ellipse cx="470" cy="734" rx="314" ry="36" fill="#ffffff" ${LINE}/>

      <!-- Long Sinuous Striped Tail -->
      <path d="M 326 608 C 216 626 126 558 134 468 C 142 396 206 384 222 428 C 234 460 196 472 204 508 C 214 552 268 564 334 558 Z" fill="#ffffff" ${LINE}/>
      <path d="M 136 488 L 200 498 M 156 554 L 218 524 M 228 598 L 254 548 M 284 612 L 298 558" fill="none" ${THIN}/>

      <!-- Sleek Agile Legs & Paws -->
      <path d="M 358 608 L 342 716 C 340 734 404 734 406 716 L 414 616 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 608 L 478 716 C 480 734 544 734 542 716 L 524 608 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Long-Bodied Mischievous Cat Torso -->
      <path d="M 352 406 C 322 476 324 584 366 636 C 412 658 474 658 518 636 C 562 584 562 476 530 406 Z" fill="#ffffff" ${LINE}/>
      <!-- Striped Belly Patch -->
      <ellipse cx="442" cy="532" rx="64" ry="96" fill="#ffffff" ${THIN}/>
      <path d="M 382 496 Q 442 512 502 496 M 378 538 Q 442 554 506 538 M 388 580 Q 442 594 496 580" fill="none" ${THIN}/>

      <!-- Left Swagger Arm on Hip -->
      <path d="M 356 446 C 284 466 248 518 276 566 C 296 598 342 590 368 562 L 366 526 C 340 544 316 544 312 530 C 308 514 330 494 366 486 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Pointed Tuft Ears -->
      <path d="M 314 272 L 270 112 L 404 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 326 246 L 302 158 L 376 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 570 272 L 614 112 L 480 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 246 L 582 158 L 508 206 Z" fill="#ffffff" ${THIN}/>

      <!-- Sleek Tapered CatRat Head with Rounded Muzzle & Cheek Fur Tufts -->
      <path d="M 304 282 C 304 206 376 176 442 176 C 508 176 580 206 580 282 C 606 310 594 352 556 364 C 534 406 492 422 442 422 C 392 422 350 406 328 364 C 290 352 278 310 304 282 Z" fill="#ffffff" ${LINE}/>
      <!-- Forehead Stripes -->
      <path d="M 412 180 L 424 228 L 438 228 L 444 176 Z" fill="#ffffff" ${THIN}/>
      <path d="M 448 176 L 456 228 L 470 228 L 478 180 Z" fill="#ffffff" ${THIN}/>

      <!-- Bright Expressive Sly Happy Eyes & Playful Raised Eyebrows -->
      <path d="M 358 250 Q 388 232 418 254" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 466 254 Q 496 232 526 250" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="392" cy="290" rx="24" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="396" cy="292" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="390" cy="284" r="6" fill="#ffffff"/>
      <ellipse cx="492" cy="290" rx="24" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="496" cy="292" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="490" cy="284" r="6" fill="#ffffff"/>

      <!-- Rounded Muzzle with Sly Wide Grin -->
      <ellipse cx="442" cy="364" rx="76" ry="44" fill="#ffffff" ${THIN}/>
      <polygon points="424,324 460,324 442,344" fill="#ffffff" ${THIN}/>
      <path d="M 384 358 Q 442 406 500 358 Q 442 374 384 358 Z" fill="#ffffff" ${THIN}/>
      <path d="M 278 314 L 330 324 M 272 346 L 326 348 M 606 314 L 554 324 M 612 346 L 558 348" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Sparkling Faceted Diamond Gem Held Proudly -->
      <polygon points="656,372 822,372 878,446 739,616 600,446" fill="#ffffff" ${LINE}/>
      <path d="M 600 446 L 878 446 M 656 372 L 692 446 L 739 616 M 822 372 L 786 446 L 739 616 M 692 446 L 739 372 L 786 446" fill="none" ${THIN}/>

      <!-- Right Arm Reaching Out to Hold the Diamond -->
      <path d="M 526 458 C 570 486 610 494 654 484 C 684 478 692 522 654 538 C 602 558 552 542 520 508 Z" fill="#ffffff" ${LINE}/>

      <!-- Extra Shiny Gem on Floor -->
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

      <!-- Dreamy Crescent Moon & Hanging Stars -->
      <path d="M 192 98 C 118 106 78 184 112 250 C 142 306 220 318 266 274 C 212 278 170 236 172 182 C 174 144 182 116 192 98 Z" fill="#ffffff" ${LINE}/>
      <path d="M 824 118 L 840 160 L 884 166 L 850 194 L 860 238 L 824 214 L 788 238 L 798 194 L 764 166 L 808 160 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 258 L 748 286 L 778 292 L 748 300 L 738 328 L 728 300 L 698 292 L 728 286 Z" fill="#ffffff" ${THIN}/>
      <path d="M 272 332 L 282 360 L 312 366 L 282 374 L 272 402 L 262 374 L 232 366 L 262 360 Z" fill="#ffffff" ${THIN}/>

      <!-- Billowing Dream Clouds Underneath -->
      <path d="M 86 720 C 48 720 40 660 80 642 C 80 590 148 560 198 594 C 242 548 332 560 356 610 C 414 574 518 574 570 618 C 620 564 716 560 756 608 C 808 568 898 590 900 646 C 944 656 952 720 904 732 L 102 732 Z" fill="#ffffff" ${LINE}/>

      <!-- Soft Curled Plush Pillow Tail -->
      <path d="M 738 552 C 814 546 876 494 866 434 C 858 392 808 392 804 428 C 802 452 826 460 816 484 C 808 508 770 516 728 512 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Corner Tassels / Plush Paws at All 4 Pillow Corners! -->
      <path d="M 244 334 C 198 326 172 292 194 268 C 216 244 256 268 274 308 Z" fill="#ffffff" ${LINE}/>
      <path d="M 756 334 C 802 326 828 292 806 268 C 784 244 744 268 726 308 Z" fill="#ffffff" ${LINE}/>
      <path d="M 248 580 C 198 588 172 624 196 650 C 220 676 268 648 286 606 Z" fill="#ffffff" ${LINE}/>
      <path d="M 752 580 C 802 588 828 624 804 650 C 780 676 732 648 714 606 Z" fill="#ffffff" ${LINE}/>

      <!-- Ruffled / Scalloped Pillow Trim around the Plush Horizontal Cushion -->
      <path d="M 232 332 C 204 374 222 414 206 456 C 194 498 220 538 234 584
               C 298 630 374 622 426 634 C 474 646 526 646 574 634 C 626 622 702 630 766 584
               C 780 538 806 498 794 456 C 778 414 796 374 768 332
               C 706 290 632 298 580 288 C 528 278 472 278 420 288 C 368 298 294 290 232 332 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Tiny Cat Ears perched on Top of Pillow -->
      <path d="M 384 308 L 362 198 L 456 274 Z" fill="#ffffff" ${LINE}/>
      <path d="M 394 288 L 382 230 L 434 272 Z" fill="#ffffff" ${THIN}/>
      <path d="M 616 308 L 638 198 L 544 274 Z" fill="#ffffff" ${LINE}/>
      <path d="M 606 288 L 618 230 L 566 272 Z" fill="#ffffff" ${THIN}/>

      <!-- Soft Squishy Horizontal Throw-Pillow Body (indented curved plush sides & pinched corners!) -->
      <path d="M 250 320
               Q 500 280 750 320
               Q 728 456 750 594
               Q 500 628 250 594
               Q 272 456 250 320 Z" fill="#ffffff" ${LINE}/>

      <!-- Soft Quilted Patchwork Stripes curving gently with the cushion -->
      <path d="M 260 492 Q 500 528 740 492" fill="none" ${THIN}/>
      <path d="M 256 548 Q 500 584 744 548" fill="none" ${THIN}/>
      <path d="M 384 508 L 378 606 M 616 508 L 622 606" fill="none" ${THIN}/>

      <!-- Sweet Heart Pillow Patch -->
      <path d="M 466 544 C 466 524 494 520 500 538 C 506 520 534 524 534 544 C 534 568 500 590 500 590 C 500 590 466 568 466 544 Z" fill="#ffffff" ${THIN}/>

      <!-- Sweet Sleepy Half-Closed Smiling Eyelids & Serene Face -->
      <ellipse cx="368" cy="430" rx="28" ry="16" fill="#ffffff" ${THIN}/>
      <ellipse cx="632" cy="430" rx="28" ry="16" fill="#ffffff" ${THIN}/>
      <!-- Downward-curving peaceful sleeping smile eyelids + cute lashes -->
      <path d="M 386 382 Q 424 414 462 382" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 394 392 L 380 404 M 414 398 L 406 412" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 538 382 Q 576 414 614 382" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 606 392 L 620 404 M 586 398 L 594 412" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Tiny Cat Nose, Cozy Smile & Whiskers -->
      <polygon points="484,412 516,412 500,430" fill="#ffffff" ${THIN}/>
      <path d="M 470 444 Q 485 462 500 444 Q 515 462 530 444" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 294 396 L 344 404 M 290 428 L 342 428 M 706 396 L 656 404 M 710 428 L 658 428" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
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

      <!-- Floating Music Notes & Sparkles -->
      <g>
        <path d="M 134 268 L 134 146 L 218 122 L 218 244 L 194 244 L 194 162 L 158 172 L 158 268 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="128" cy="274" rx="30" ry="20" transform="rotate(-18 128 274)" fill="#ffffff" ${LINE}/>
        <ellipse cx="194" cy="250" rx="30" ry="20" transform="rotate(-18 194 250)" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 822 238 L 822 120 L 890 140 L 890 174 L 846 162 L 846 238 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="816" cy="244" rx="30" ry="20" transform="rotate(-18 816 244)" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 122 362 L 132 390 L 162 396 L 132 406 L 122 434 L 112 406 L 82 396 L 112 390 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 334 L 894 362 L 924 368 L 894 378 L 884 406 L 874 378 L 844 368 L 874 362 Z" fill="#ffffff" ${THIN}/>

      <!-- Oversized Hoodie Torso -->
      <path d="M 358 408 C 330 452 318 506 318 552 L 682 552 C 682 506 670 452 642 408 Z" fill="#ffffff" ${LINE}/>
      <!-- Hoodie Kangaroo Pocket -->
      <path d="M 412 490 L 588 490 L 606 544 L 394 544 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Long Wavy Stretchy Noodle Arms looping wide out & curving onto the records! -->
      <!-- Left Long Wavy Stretchy Noodle Arm -->
      <path d="M 352 434
               C 292 386 218 396 186 446
               C 150 502 104 510 108 566
               C 112 624 198 634 272 596
               L 262 560
               C 202 588 148 584 146 558
               C 144 532 184 518 218 468
               C 242 432 292 430 342 474 Z" fill="#ffffff" ${LINE}/>
      <!-- Right Long Wavy Stretchy Noodle Arm -->
      <path d="M 648 434
               C 708 386 782 396 814 446
               C 850 502 896 510 892 566
               C 888 624 802 634 728 596
               L 738 560
               C 798 588 852 584 854 558
               C 856 532 816 518 782 468
               C 758 432 708 430 658 474 Z" fill="#ffffff" ${LINE}/>

      <!-- Hoodie Collar & Cute Dangling Drawstrings -->
      <path d="M 378 398 Q 500 456 622 398 L 614 442 Q 500 496 386 442 Z" fill="#ffffff" ${LINE}/>
      <path d="M 448 446 C 444 476 456 498 448 524" fill="none" ${LINE}/>
      <circle cx="448" cy="532" r="12" fill="#ffffff" ${THIN}/>
      <path d="M 552 446 C 556 476 544 498 552 524" fill="none" ${LINE}/>
      <circle cx="552" cy="532" r="12" fill="#ffffff" ${THIN}/>

      <!-- Oversized Hoodie Pulled UP Over Head with Cat-Ear Hood Points! -->
      <path d="M 332 308
               C 324 226 352 174 360 112
               L 436 164
               Q 500 148 564 164
               L 640 112
               C 648 174 676 226 668 308
               C 664 384 600 434 500 434
               C 400 434 336 384 332 308 Z" fill="#ffffff" ${LINE}/>
      <!-- Inner Ear Hood Stitching -->
      <path d="M 368 192 L 372 144 L 418 176 Z" fill="#ffffff" ${THIN}/>
      <path d="M 632 192 L 628 144 L 582 176 Z" fill="#ffffff" ${THIN}/>

      <!-- Cat Face Opening Inside Hoodie -->
      <ellipse cx="500" cy="306" rx="126" ry="104" fill="#ffffff" ${LINE}/>

      <!-- Groovy Laid-Back Eyes, Nose, Whiskers & Iconic Single Tiny Fang Grin! -->
      <path d="M 420 274 Q 448 260 474 274" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 526 274 Q 552 260 580 274" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="448" cy="296" rx="18" ry="20" fill="#2b2236"/>
      <circle cx="442" cy="288" r="6" fill="#ffffff"/>
      <ellipse cx="552" cy="296" rx="18" ry="20" fill="#2b2236"/>
      <circle cx="546" cy="288" r="6" fill="#ffffff"/>
      <ellipse cx="412" cy="336" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="588" cy="336" rx="20" ry="12" fill="#ffffff" ${THIN}/>
      <polygon points="484,318 516,318 500,336" fill="#ffffff" ${THIN}/>
      <!-- Big Mischievous Grin with Single Tiny Fang! -->
      <path d="M 454 348 Q 500 392 546 348 Q 500 362 454 348 Z" fill="#ffffff" ${THIN}/>
      <polygon points="516,356 534,354 526,376" fill="#ffffff" stroke="#2b2236" stroke-width="6" stroke-linejoin="round"/>
      <path d="M 358 308 L 396 316 M 356 336 L 394 336 M 642 308 L 604 316 M 644 336 L 606 336" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Funky Cat-Shaped Turntable DJ Deck -->
      <path d="M 204 548 L 194 494 L 254 534 Z" fill="#ffffff" ${LINE}/>
      <path d="M 796 548 L 806 494 L 746 534 Z" fill="#ffffff" ${LINE}/>
      <rect x="148" y="536" width="704" height="214" rx="30" fill="#ffffff" ${LINE}/>
      <rect x="176" y="564" width="648" height="158" rx="20" fill="#ffffff" ${THIN}/>

      <!-- Left & Right Vinyl Turntables -->
      <circle cx="312" cy="642" r="82" fill="#ffffff" ${LINE}/>
      <circle cx="312" cy="642" r="56" fill="none" stroke="#2b2236" stroke-width="5"/>
      <circle cx="312" cy="642" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="688" cy="642" r="82" fill="#ffffff" ${LINE}/>
      <circle cx="688" cy="642" r="56" fill="none" stroke="#2b2236" stroke-width="5"/>
      <circle cx="688" cy="642" r="28" fill="#ffffff" ${THIN}/>

      <!-- Center Mixer Controls -->
      <rect x="434" y="586" width="132" height="112" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="454" y="608" width="22" height="68" rx="9" fill="#ffffff" ${THIN}/>
      <rect x="524" y="608" width="22" height="68" rx="9" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="642" r="14" fill="#ffffff" ${THIN}/>

      <!-- Stretchy Noodle Paws Spinning the Vinyls! -->
      <ellipse cx="294" cy="580" rx="44" ry="26" transform="rotate(14 294 580)" fill="#ffffff" ${LINE}/>
      <ellipse cx="706" cy="580" rx="44" ry="26" transform="rotate(-14 706 580)" fill="#ffffff" ${LINE}/>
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

      <!-- Rolling Magical Garden Hill -->
      <path d="M -10 680 Q 250 640 500 676 Q 750 710 1010 666 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Magic Sparkles -->
      <path d="M 152 152 L 164 184 L 196 190 L 164 200 L 152 232 L 140 200 L 108 190 L 140 184 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 158 L 864 190 L 896 196 L 864 206 L 852 238 L 840 206 L 808 196 L 840 190 Z" fill="#ffffff" ${THIN}/>

      <!-- Delicate Veined Butterfly Wings -->
      <!-- Left Wings -->
      <path d="M 446 432 C 350 278 180 256 172 358 C 166 432 258 486 382 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 414 446 Q 312 372 204 344 M 404 466 Q 312 436 226 426" fill="none" ${THIN}/>
      <ellipse cx="268" cy="390" rx="34" ry="24" transform="rotate(-18 268 390)" fill="#ffffff" ${THIN}/>
      <path d="M 434 476 C 334 476 238 530 264 600 C 284 654 378 624 436 546 Z" fill="#ffffff" ${LINE}/>
      <circle cx="330" cy="558" r="22" fill="#ffffff" ${THIN}/>

      <!-- Right Wings -->
      <path d="M 554 432 C 650 278 820 256 828 358 C 834 432 742 486 618 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 586 446 Q 688 372 796 344 M 596 466 Q 688 436 774 426" fill="none" ${THIN}/>
      <ellipse cx="732" cy="390" rx="34" ry="24" transform="rotate(18 732 390)" fill="#ffffff" ${THIN}/>
      <path d="M 566 476 C 666 476 762 530 736 600 C 716 654 622 624 564 546 Z" fill="#ffffff" ${LINE}/>
      <circle cx="670" cy="558" r="22" fill="#ffffff" ${THIN}/>

      <!-- Fairy Legs & Petal Slippers -->
      <path d="M 456 584 L 444 658 C 442 678 484 678 484 658 L 490 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 510 584 L 516 658 C 516 678 558 678 556 658 L 544 584 Z" fill="#ffffff" ${LINE}/>

      <!-- Layered Leaf-and-Blossom Petal Dress -->
      <path d="M 436 410 L 564 410 L 628 574 Q 582 612 552 570 Q 526 618 500 578 Q 474 618 448 570 Q 418 612 372 574 Z" fill="#ffffff" ${LINE}/>
      <!-- Layered Upper Petal Peplum -->
      <path d="M 432 456 Q 466 512 500 472 Q 534 512 568 456 L 562 414 L 438 414 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped Leaf Neck Collar -->
      <path d="M 412 406 Q 456 452 500 418 Q 544 452 588 406 L 560 392 L 440 392 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Arms (Right Holding Flower Watering Can) -->
      <path d="M 436 426 C 378 444 348 482 370 504 C 388 520 418 490 442 464 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 426 C 622 444 662 472 694 470 C 716 468 716 506 684 508 C 642 510 596 490 558 462 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Flower Watering Can Pouring Water Drops -->
      <g>
        <path d="M 672 472 C 650 450 660 412 696 418 L 708 460 Z" fill="#ffffff" ${LINE}/>
        <rect x="692" y="452" width="96" height="84" rx="18" fill="#ffffff" ${LINE}/>
        <path d="M 788 492 L 848 448 L 866 472 L 788 522 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="860" cy="456" rx="14" ry="22" transform="rotate(-34 860 456)" fill="#ffffff" ${THIN}/>
        <!-- Daisy Emblem on Can -->
        <circle cx="740" cy="494" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="740" cy="494" r="7" fill="#ffffff" ${THIN}/>
        <!-- Falling Water Drops -->
        <path d="M 886 506 C 886 506 902 530 886 538 C 870 530 886 506 886 506 Z" fill="#ffffff" ${THIN}/>
        <path d="M 862 552 C 862 552 878 576 862 584 C 846 576 862 552 862 552 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Pointy Cat Ears -->
      <path d="M 366 254 L 336 132 L 444 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 376 234 L 360 170 L 420 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 254 L 664 132 L 556 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 624 234 L 640 170 L 580 206 Z" fill="#ffffff" ${THIN}/>

      <!-- Kitty Fairy Head -->
      <ellipse cx="500" cy="296" rx="142" ry="116" fill="#ffffff" ${LINE}/>

      <!-- Delicate Floral Headband Crown -->
      <path d="M 384 218 Q 500 184 616 218" fill="none" ${LINE}/>
      <path d="M 402 204 C 386 168 430 150 454 186 Z" fill="#ffffff" ${THIN}/>
      <path d="M 598 204 C 614 168 570 150 546 186 Z" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="192" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="554" cy="192" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="172" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="172" r="11" fill="#ffffff" ${THIN}/>

      <!-- Sweet Fairy Face with Lashes -->
      <ellipse cx="412" cy="332" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="588" cy="332" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="448" cy="294" rx="22" ry="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="450" cy="296" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="444" cy="288" r="6" fill="#ffffff"/>
      <path d="M 426 282 L 412 272" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="552" cy="294" rx="22" ry="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="550" cy="296" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="544" cy="288" r="6" fill="#ffffff"/>
      <path d="M 574 282 L 588 272" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <polygon points="484,318 516,318 500,336" fill="#ffffff" ${THIN}/>
      <path d="M 472 348 Q 486 364 500 348 Q 514 364 528 348" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 342 304 L 386 312 M 338 332 L 384 334 M 658 304 L 614 312 M 662 332 L 616 334" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Giant Blooming Garden Flowers -->
      <g>
        <path d="M 142 660 L 142 758" fill="none" ${LINE}/>
        <path d="M 142 718 C 96 704 88 666 126 672 C 142 676 148 698 142 718 Z" fill="#ffffff" ${THIN}/>
        <circle cx="106" cy="642" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="178" cy="642" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="142" cy="606" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="142" cy="678" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="142" cy="642" r="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 858 660 L 858 758" fill="none" ${LINE}/>
        <path d="M 858 718 C 904 704 912 666 874 672 C 858 676 852 698 858 718 Z" fill="#ffffff" ${THIN}/>
        <circle cx="822" cy="642" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="894" cy="642" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="858" cy="606" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="858" cy="678" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="858" cy="642" r="22" fill="#ffffff" ${THIN}/>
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

      <!-- Floating Craft Stars & Hearts -->
      <path d="M 152 172 L 168 214 L 212 220 L 178 248 L 188 292 L 152 268 L 116 292 L 126 248 L 92 220 L 136 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 844 172 L 860 214 L 904 220 L 870 248 L 880 292 L 844 268 L 808 292 L 818 248 L 784 220 L 828 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 118 534 C 118 512 150 508 156 528 C 162 508 194 512 194 534 C 194 560 156 584 156 584 C 156 584 118 560 118 534 Z" fill="#ffffff" ${THIN}/>

      <!-- Craft Table Surface -->
      <path d="M -10 708 L 1010 708 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Craft Arm Holding Giant Craft Star -->
      <path d="M 358 518 C 292 512 246 480 226 436 L 272 418 C 288 452 322 474 366 476 Z" fill="#ffffff" ${LINE}/>
      <path d="M 198 332 L 216 378 L 264 384 L 226 416 L 236 464 L 198 438 L 160 464 L 170 416 L 132 384 L 180 378 Z" fill="#ffffff" ${LINE}/>

      <!-- Right Craft Arm Holding Chunky Kid Scissors -->
      <path d="M 642 518 C 704 512 746 480 764 436 L 718 418 C 702 452 674 474 634 476 Z" fill="#ffffff" ${LINE}/>
      <g>
        <path d="M 738 438 L 814 342 L 832 362 L 764 452 Z" fill="#ffffff" ${LINE}/>
        <path d="M 756 446 L 866 416 L 866 442 L 758 470 Z" fill="#ffffff" ${LINE}/>
        <circle cx="722" cy="482" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="722" cy="482" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="776" cy="508" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="776" cy="508" r="12" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Little Cardboard Legs -->
      <rect x="406" y="654" width="66" height="64" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="528" y="654" width="66" height="64" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Open-Flap Cardboard Craft Box Body -->
      <rect x="358" y="450" width="284" height="218" rx="18" fill="#ffffff" ${LINE}/>
      <!-- Open Side Cardboard Flaps sticking out -->
      <path d="M 358 450 L 306 492 L 358 524 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 450 L 694 492 L 642 524 Z" fill="#ffffff" ${LINE}/>
      <!-- Craft Heart Patch on Front of Box -->
      <path d="M 454 562 C 454 536 492 532 500 556 C 508 532 546 536 546 562 C 546 594 500 624 500 624 C 500 624 454 594 454 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Scalloped Ruffled Paper Collar around Neck! -->
      <path d="M 342 454 Q 376 494 412 466 Q 456 504 500 472 Q 544 504 588 466 Q 624 494 658 454 L 642 428 L 358 428 Z" fill="#ffffff" ${LINE}/>

      <!-- Cutout Cardboard Cat Ears with Fold Creases -->
      <path d="M 348 242 L 328 118 L 444 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 360 222 L 350 158 L 416 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 652 242 L 672 118 L 556 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 640 222 L 650 158 L 584 206 Z" fill="#ffffff" ${THIN}/>

      <!-- Open Top Craft Cup / Paper Hat -->
      <path d="M 424 214 L 448 122 Q 500 104 552 122 L 576 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 416 216 Q 444 238 472 216 Q 500 238 528 216 Q 556 238 584 216 L 580 196 L 420 196 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="98" r="22" fill="#ffffff" ${LINE}/>

      <!-- Authentic Open-Flap Cardboard Box Head (with top box flaps!) -->
      <path d="M 334 216 L 284 248 L 334 290 Z" fill="#ffffff" ${LINE}/>
      <path d="M 666 216 L 716 248 L 666 290 Z" fill="#ffffff" ${LINE}/>
      <rect x="334" y="214" width="332" height="232" rx="28" fill="#ffffff" ${LINE}/>

      <!-- Big Adorable Expressive Eyes, Rosy Cheeks & Pipe-Cleaner Whiskers -->
      <circle cx="430" cy="316" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="432" cy="318" r="18" fill="#2b2236"/>
      <circle cx="424" cy="310" r="6" fill="#ffffff"/>
      <circle cx="438" cy="326" r="3" fill="#ffffff"/>

      <circle cx="570" cy="316" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="568" cy="318" r="18" fill="#2b2236"/>
      <circle cx="560" cy="310" r="6" fill="#ffffff"/>
      <circle cx="574" cy="326" r="3" fill="#ffffff"/>

      <circle cx="384" cy="374" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="616" cy="374" r="20" fill="#ffffff" ${THIN}/>
      <polygon points="482,350 518,350 500,372" fill="#ffffff" ${THIN}/>
      <path d="M 466 388 Q 484 408 500 388 Q 516 408 534 388" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Curly Pipe-Cleaner Whiskers -->
      <path d="M 334 334 Q 308 310 288 334 Q 268 358 248 334 M 334 374 Q 308 398 288 374 Q 268 350 248 374" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 666 334 Q 692 310 712 334 Q 732 358 752 334 M 666 374 Q 692 398 712 374 Q 732 350 752 374" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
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
      <path d="M -10 664 Q 500 628 1010 664 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <rect x="108" y="726" width="122" height="22" rx="11" fill="#ffffff" ${THIN}/>
      <rect x="440" y="726" width="122" height="22" rx="11" fill="#ffffff" ${THIN}/>
      <rect x="772" y="726" width="122" height="22" rx="11" fill="#ffffff" ${THIN}/>

      <!-- Puffy Speed Clouds zooming behind -->
      <path d="M 80 584 C 54 584 46 548 74 534 C 72 500 116 482 148 502 C 174 478 226 492 228 528 C 254 534 258 574 230 584 Z" fill="#ffffff" ${LINE}/>

      <!-- Crossed Checkered Racing Flags! -->
      <g>
        <rect x="794" y="136" width="16" height="260" rx="8" fill="#ffffff" ${LINE}/>
        <path d="M 810 144 Q 874 126 938 154 L 938 256 Q 874 228 810 246 Z" fill="#ffffff" ${LINE}/>
        <path d="M 852 138 L 852 240 M 895 140 L 895 242 M 810 194 Q 874 176 938 204" fill="none" ${THIN}/>
      </g>
      <g>
        <rect x="190" y="136" width="16" height="260" rx="8" fill="#ffffff" ${LINE}/>
        <path d="M 190 144 Q 126 126 62 154 L 62 256 Q 126 228 190 246 Z" fill="#ffffff" ${LINE}/>
        <path d="M 148 138 L 148 240 M 105 140 L 105 242 M 190 194 Q 126 176 62 204" fill="none" ${THIN}/>
      </g>

      <!-- Convertible Rear Seat Headrests & Sporty Spoiler peeking behind open convertible windshield -->
      <path d="M 244 432 L 182 374 L 234 362 L 310 416 Z" fill="#ffffff" ${LINE}/>
      <rect x="276" y="370" width="76" height="58" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="648" y="370" width="76" height="58" rx="22" fill="#ffffff" ${LINE}/>

      <!-- Pointy Cat Ears Right on Top of the Convertible Windshield Frame! -->
      <path d="M 356 322 L 326 184 L 448 262 Z" fill="#ffffff" ${LINE}/>
      <path d="M 370 298 L 352 224 L 422 268 Z" fill="#ffffff" ${THIN}/>
      <path d="M 644 322 L 674 184 L 552 262 Z" fill="#ffffff" ${LINE}/>
      <path d="M 630 298 L 648 224 L 578 268 Z" fill="#ffffff" ${THIN}/>

      <!-- Curved Convertible Windshield Frame (open convertible look!) -->
      <path d="M 304 426 C 324 294 402 258 500 258 C 598 258 676 294 696 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 334 422 C 350 320 416 290 500 290 C 584 290 650 320 666 422 Z" fill="#ffffff" ${LINE}/>
      <!-- Big Expressive Eyes on Windshield with Cute Lashes -->
      <ellipse cx="432" cy="364" rx="26" ry="30" fill="#ffffff" ${THIN}/>
      <ellipse cx="434" cy="366" rx="16" ry="22" fill="#2b2236"/>
      <circle cx="428" cy="356" r="7" fill="#ffffff"/>
      <path d="M 406 346 L 390 334 M 414 338 L 404 324" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="568" cy="364" rx="26" ry="30" fill="#ffffff" ${THIN}/>
      <ellipse cx="566" cy="366" rx="16" ry="22" fill="#2b2236"/>
      <circle cx="560" cy="356" r="7" fill="#ffffff"/>
      <path d="M 594 346 L 610 334 M 586 338 L 596 324" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Sleek Rounded Convertible Race Car Body -->
      <path d="M 204 548 C 204 456 266 416 364 416 L 636 416 C 734 416 796 456 796 548 L 796 610 C 796 636 776 648 746 648 L 254 648 C 224 648 204 636 204 610 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Checkered Racing Stripe down the Hood! -->
      <path d="M 446 416 L 554 416 L 566 502 L 434 502 Z" fill="#ffffff" ${THIN}/>
      <path d="M 500 416 L 500 502 M 442 458 L 558 458 M 472 416 L 466 502 M 528 416 L 534 502" fill="none" ${THIN}/>

      <!-- Big Glowing Round Headlights -->
      <circle cx="294" cy="516" r="48" fill="#ffffff" ${LINE}/>
      <circle cx="294" cy="516" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="706" cy="516" r="48" fill="#ffffff" ${LINE}/>
      <circle cx="706" cy="516" r="24" fill="#ffffff" ${THIN}/>

      <!-- Cute Cat Nose, Big Smiling Grille & Whiskers -->
      <polygon points="480,504 520,504 500,528" fill="#ffffff" ${THIN}/>
      <path d="M 424 552 Q 500 606 576 552 Q 500 572 424 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 522 L 408 528 M 356 550 L 406 550 M 642 522 L 592 528 M 644 550 L 594 550" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Chunky Tires with Cute Paw-Print Hubcaps! -->
      <g>
        <circle cx="316" cy="646" r="74" fill="#ffffff" ${LINE}/>
        <circle cx="316" cy="646" r="42" fill="#ffffff" ${THIN}/>
        <ellipse cx="316" cy="656" rx="16" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="298" cy="634" r="7" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <circle cx="316" cy="626" r="7" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <circle cx="334" cy="634" r="7" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
      </g>
      <g>
        <circle cx="684" cy="646" r="74" fill="#ffffff" ${LINE}/>
        <circle cx="684" cy="646" r="42" fill="#ffffff" ${THIN}/>
        <ellipse cx="684" cy="656" rx="16" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="666" cy="634" r="7" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <circle cx="684" cy="626" r="7" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <circle cx="702" cy="634" r="7" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
      </g>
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

      <!-- Floating Craft Hearts & Stars -->
      <path d="M 134 182 C 134 156 170 152 178 176 C 186 152 222 156 222 182 C 222 212 178 242 178 242 C 178 242 134 212 134 182 Z" fill="#ffffff" ${LINE}/>
      <path d="M 832 170 L 848 210 L 890 216 L 858 244 L 866 286 L 832 264 L 798 286 L 806 244 L 774 216 L 816 210 Z" fill="#ffffff" ${LINE}/>

      <!-- Craft Table Ground -->
      <path d="M -10 718 L 1010 718 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Arm Holding Craft Glue Bottle -->
      <path d="M 346 476 C 282 478 242 452 222 414 L 266 392 C 282 422 308 438 352 436 Z" fill="#ffffff" ${LINE}/>
      <g>
        <path d="M 192 336 L 234 336 L 213 280 Z" fill="#ffffff" ${LINE}/>
        <rect x="184" y="336" width="58" height="24" rx="8" fill="#ffffff" ${THIN}/>
        <rect x="166" y="360" width="94" height="122" rx="20" fill="#ffffff" ${LINE}/>
        <path d="M 190 412 C 190 398 210 396 213 408 C 216 396 236 398 236 412 C 236 428 213 444 213 444 C 213 444 190 428 190 412 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Right Arm Holding Paper Craft Hearts -->
      <path d="M 654 476 C 718 478 758 452 778 414 L 734 392 C 718 422 692 438 648 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 730 392 C 730 358 776 352 786 384 C 796 352 842 358 842 392 C 842 434 786 476 786 476 C 786 476 730 434 730 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 816 322 C 816 306 838 302 842 316 C 846 302 868 306 868 322 C 868 342 842 360 842 360 C 842 360 816 342 816 322 Z" fill="#ffffff" ${THIN}/>

      <!-- Tall Cardboard Feet -->
      <rect x="406" y="662" width="66" height="64" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="528" y="662" width="66" height="64" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Tall Warm Cardboard Craft-Box Body -->
      <rect x="348" y="408" width="304" height="268" rx="22" fill="#ffffff" ${LINE}/>

      <!-- Ruffled Floral Craft Apron -->
      <path d="M 382 440 L 618 440 L 638 652 Q 586 686 544 652 Q 500 688 456 652 Q 414 686 362 652 Z" fill="#ffffff" ${LINE}/>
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
      <path d="M 352 216 L 336 96 L 444 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 364 196 L 356 136 L 418 178 Z" fill="#ffffff" ${THIN}/>
      <path d="M 648 216 L 664 96 L 556 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 636 196 L 644 136 L 582 178 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Ribbon Bow on Top of Head -->
      <path d="M 494 164 C 448 114 398 134 412 184 C 420 216 468 206 494 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 506 164 C 552 114 602 134 588 184 C 580 216 532 206 506 184 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="176" r="22" fill="#ffffff" ${LINE}/>

      <!-- Tall Mama Box Head -->
      <rect x="336" y="186" width="328" height="232" rx="34" fill="#ffffff" ${LINE}/>

      <!-- Stylish Cat-Eye Glasses! -->
      <path d="M 366 266 C 392 260 448 264 476 286 C 476 322 444 338 414 334 C 384 330 374 298 366 266 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 266 C 608 260 552 264 524 286 C 524 322 556 338 586 334 C 616 330 626 298 634 266 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 290 Q 500 282 524 290" fill="none" ${LINE}/>

      <!-- Warm Smiling Eyes Inside Cat-Eye Glasses -->
      <ellipse cx="426" cy="296" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="420" cy="288" r="5" fill="#ffffff"/>
      <ellipse cx="574" cy="296" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="568" cy="288" r="5" fill="#ffffff"/>

      <ellipse cx="386" cy="354" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="614" cy="354" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <polygon points="484,328 516,328 500,348" fill="#ffffff" ${THIN}/>
      <path d="M 466 364 Q 500 396 534 364" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Curly Pipe-Cleaner Whiskers -->
      <path d="M 336 312 Q 296 292 272 314 M 336 350 Q 296 370 272 348 M 664 312 Q 704 292 728 314 M 664 350 Q 704 370 728 348" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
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

      <!-- Floating Paw Prints & Heart -->
      <g>
        <ellipse cx="146" cy="208" rx="26" ry="20" fill="#ffffff" ${THIN}/>
        <circle cx="118" cy="174" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="146" cy="160" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="174" cy="174" r="11" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="854" cy="214" rx="26" ry="20" fill="#ffffff" ${THIN}/>
        <circle cx="826" cy="180" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="854" cy="166" r="11" fill="#ffffff" ${THIN}/>
        <circle cx="882" cy="180" r="11" fill="#ffffff" ${THIN}/>
      </g>
      <path d="M 466 112 C 466 88 494 84 500 104 C 506 84 534 88 534 112 C 534 138 500 162 500 162 C 500 162 466 138 466 112 Z" fill="#ffffff" ${LINE}/>

      <!-- Plump Scalloped Cozy Cushion -->
      <path d="M 118 538
               Q 104 480 158 456 Q 214 422 284 434 Q 368 410 458 424
               Q 548 410 632 434 Q 702 422 758 456 Q 812 480 798 538
               Q 822 604 764 644 Q 704 696 616 706 Q 534 734 458 726
               Q 382 734 300 706 Q 212 696 152 644 Q 94 604 118 538 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="458" cy="576" rx="296" ry="118" fill="#ffffff" ${THIN}/>

      <!-- Curled Fluffy Tabby Body of Floyd -->
      <path d="M 276 474 C 240 562 294 642 444 642 C 588 642 666 580 652 484 C 638 408 548 380 460 400 C 362 420 304 414 276 474 Z" fill="#ffffff" ${LINE}/>
      <!-- Tabby Stripes on Back -->
      <path d="M 522 400 L 512 462 L 544 466 L 560 406 Z" fill="#ffffff" ${THIN}/>
      <path d="M 584 418 L 560 478 L 590 492 L 618 438 Z" fill="#ffffff" ${THIN}/>
      <path d="M 628 456 L 596 510 L 622 528 L 650 482 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Striped Tail Curled Peacefully Around Front -->
      <path d="M 632 528 C 680 562 658 642 566 658 C 490 672 450 632 474 598 C 494 572 542 598 578 584 C 604 574 612 548 610 528 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 590 L 516 658 M 554 588 L 568 654 M 600 572 L 634 620" fill="none" ${THIN}/>

      <!-- Tucked Cozy Front Paws -->
      <ellipse cx="348" cy="610" rx="48" ry="30" fill="#ffffff" ${LINE}/>
      <path d="M 332 618 L 332 636 M 362 618 L 362 636" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="446" cy="620" rx="48" ry="30" fill="#ffffff" ${LINE}/>
      <path d="M 430 628 L 430 646 M 460 628 L 460 646" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Realistic-Cute Pointy Tabby Cat Ears -->
      <path d="M 272 326 L 246 190 L 368 260 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 302 L 270 230 L 342 268 Z" fill="#ffffff" ${THIN}/>
      <path d="M 524 326 L 550 190 L 428 260 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 302 L 526 230 L 454 268 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Tabby Cat Head with Soft Cheek Tufts -->
      <path d="M 254 370 C 232 326 258 250 398 248 C 538 250 564 326 542 370 C 562 398 544 436 510 444 C 478 476 318 476 286 444 C 252 436 234 398 254 370 Z" fill="#ffffff" ${LINE}/>

      <!-- Classic Forehead Tabby Stripes -->
      <path d="M 358 252 L 368 298 L 382 298 L 386 248 Z" fill="#ffffff" ${THIN}/>
      <path d="M 392 248 L 392 302 L 406 302 L 406 248 Z" fill="#ffffff" ${THIN}/>
      <path d="M 412 248 L 416 298 L 430 298 L 438 252 Z" fill="#ffffff" ${THIN}/>

      <!-- Peaceful Purring Face -->
      <ellipse cx="312" cy="396" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="484" cy="396" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <path d="M 326 360 Q 350 336 374 360" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <path d="M 422 360 Q 446 336 470 360" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <polygon points="382,378 414,378 398,396" fill="#ffffff" ${THIN}/>
      <path d="M 372 412 Q 385 428 398 412 Q 411 428 424 412" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 228 374 L 278 382 M 224 404 L 276 404 M 568 374 L 518 382 M 572 404 L 520 404" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Playful Yarn Ball Beside Cushion -->
      <path d="M 762 724 C 708 758 644 750 614 722" fill="none" ${LINE}/>
      <circle cx="816" cy="662" r="82" fill="#ffffff" ${LINE}/>
      <path d="M 742 628 Q 816 652 890 626 M 738 676 Q 816 706 894 676 M 780 588 Q 806 662 782 738 M 850 588 Q 828 662 852 736" fill="none" ${THIN}/>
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

      <!-- Floating Sprinkles & Sparkles -->
      <rect x="132" y="178" width="52" height="20" rx="10" transform="rotate(-24 158 188)" fill="#ffffff" ${THIN}/>
      <rect x="818" y="182" width="52" height="20" rx="10" transform="rotate(28 844 192)" fill="#ffffff" ${THIN}/>
      <path d="M 162 340 L 174 372 L 206 378 L 174 388 L 162 420 L 150 388 L 118 378 L 150 372 Z" fill="#ffffff" ${THIN}/>
      <path d="M 842 340 L 854 372 L 886 378 L 854 388 L 842 420 L 830 388 L 798 378 L 830 372 Z" fill="#ffffff" ${THIN}/>

      <!-- Fancy Two-Tiered Scalloped Cake Stand -->
      <!-- Base Pedestal -->
      <path d="M 380 726 L 456 644 L 544 644 L 620 726 C 634 744 620 756 598 756 L 402 756 C 380 756 366 744 380 726 Z" fill="#ffffff" ${LINE}/>
      <!-- Center Tier Pole connecting lower & upper plate -->
      <rect x="480" y="408" width="40" height="174" fill="#ffffff" ${LINE}/>
      <!-- Lower Tier Scalloped Plate -->
      <path d="M 152 600 L 848 600 L 836 638 Q 782 668 732 638 Q 680 668 630 638 Q 578 668 528 638 Q 476 668 426 638 Q 374 668 324 638 Q 272 668 222 638 Q 172 668 152 638 Z" fill="#ffffff" ${LINE}/>
      <rect x="140" y="580" width="720" height="30" rx="15" fill="#ffffff" ${LINE}/>
      <!-- Upper Tier Scalloped Plate -->
      <path d="M 332 414 L 668 414 L 656 442 Q 618 464 582 442 Q 542 464 500 442 Q 458 464 418 442 Q 382 464 344 442 Z" fill="#ffffff" ${LINE}/>
      <rect x="322" y="396" width="356" height="26" rx="13" fill="#ffffff" ${LINE}/>

      <!-- TOP CUPCAKE COUSIN (Bakey with Cute Puffed Chef Hat!) -->
      <g>
        <!-- Tiny Waving Paws -->
        <ellipse cx="404" cy="348" rx="22" ry="14" transform="rotate(-24 404 348)" fill="#ffffff" ${LINE}/>
        <ellipse cx="596" cy="348" rx="22" ry="14" transform="rotate(24 596 348)" fill="#ffffff" ${LINE}/>
        <!-- Pleated Cupcake Wrapper -->
        <path d="M 418 310 L 582 310 L 562 396 Q 500 408 438 396 Z" fill="#ffffff" ${LINE}/>
        <path d="M 458 310 L 468 400 M 500 310 L 500 402 M 542 310 L 532 400" fill="none" ${THIN}/>
        <!-- Cat Ears -->
        <path d="M 426 226 L 408 156 L 470 194 Z" fill="#ffffff" ${LINE}/>
        <path d="M 574 226 L 592 156 L 530 194 Z" fill="#ffffff" ${LINE}/>
        <!-- Frosting Swirl Head -->
        <path d="M 406 282 C 386 270 390 230 418 222 C 426 184 462 168 500 168 C 538 168 574 184 582 222 C 610 230 614 270 594 282 C 608 308 590 330 554 322 C 526 334 474 334 446 322 C 410 330 392 308 406 282 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Tiny Chef Hat! -->
        <path d="M 464 176 L 464 146 C 444 138 446 106 474 106 C 482 86 518 86 526 106 C 554 106 556 138 536 146 L 536 176 Z" fill="#ffffff" ${LINE}/>
        <path d="M 464 152 L 536 152" fill="none" ${THIN}/>
        <!-- Face -->
        <circle cx="464" cy="256" r="12" fill="#2b2236"/>
        <circle cx="460" cy="251" r="4" fill="#ffffff"/>
        <circle cx="536" cy="256" r="12" fill="#2b2236"/>
        <circle cx="532" cy="251" r="4" fill="#ffffff"/>
        <ellipse cx="436" cy="278" rx="14" ry="9" fill="#ffffff" ${THIN}/>
        <ellipse cx="564" cy="278" rx="14" ry="9" fill="#ffffff" ${THIN}/>
        <path d="M 484 282 Q 492 294 500 282 Q 508 294 516 282" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- LEFT CUPCAKE COUSIN (Flakey with Cute Ribbon Bow & Sprinkles!) -->
      <g>
        <ellipse cx="228" cy="522" rx="24" ry="15" transform="rotate(-24 228 522)" fill="#ffffff" ${LINE}/>
        <ellipse cx="432" cy="522" rx="24" ry="15" transform="rotate(24 432 522)" fill="#ffffff" ${LINE}/>
        <!-- Pleated Wrapper -->
        <path d="M 232 478 L 428 478 L 404 580 L 256 580 Z" fill="#ffffff" ${LINE}/>
        <path d="M 278 478 L 292 580 M 330 478 L 330 580 M 382 478 L 368 580" fill="none" ${THIN}/>
        <!-- Cat Ears -->
        <path d="M 248 378 L 230 300 L 300 342 Z" fill="#ffffff" ${LINE}/>
        <path d="M 412 378 L 430 300 L 360 342 Z" fill="#ffffff" ${LINE}/>
        <!-- Frosting Head -->
        <path d="M 224 442 C 204 430 208 386 236 376 C 246 334 288 318 330 318 C 372 318 414 334 424 376 C 452 386 456 430 436 442 C 450 472 432 494 394 488 C 362 500 298 500 266 488 C 228 494 210 472 224 442 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Bow on Top -->
        <path d="M 324 314 C 294 284 264 296 274 326 C 280 346 308 340 324 326 Z" fill="#ffffff" ${THIN}/>
        <path d="M 336 314 C 366 284 396 296 386 326 C 380 346 352 340 336 326 Z" fill="#ffffff" ${THIN}/>
        <circle cx="330" cy="320" r="14" fill="#ffffff" ${THIN}/>
        <!-- Sprinkles -->
        <rect x="258" y="356" width="26" height="10" rx="5" transform="rotate(-24 271 361)" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <rect x="378" y="356" width="26" height="10" rx="5" transform="rotate(24 391 361)" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <!-- Face -->
        <circle cx="292" cy="414" r="14" fill="#2b2236"/>
        <circle cx="287" cy="408" r="5" fill="#ffffff"/>
        <circle cx="368" cy="414" r="14" fill="#2b2236"/>
        <circle cx="363" cy="408" r="5" fill="#ffffff"/>
        <ellipse cx="262" cy="440" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <ellipse cx="398" cy="440" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <path d="M 312 442 Q 321 456 330 442 Q 339 456 348 442" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- RIGHT CUPCAKE COUSIN (Marshapan with Swirled Frosting & Berry/Star!) -->
      <g>
        <ellipse cx="568" cy="522" rx="24" ry="15" transform="rotate(-24 568 522)" fill="#ffffff" ${LINE}/>
        <ellipse cx="772" cy="522" rx="24" ry="15" transform="rotate(24 772 522)" fill="#ffffff" ${LINE}/>
        <!-- Pleated Wrapper -->
        <path d="M 572 478 L 768 478 L 744 580 L 596 580 Z" fill="#ffffff" ${LINE}/>
        <path d="M 618 478 L 632 580 M 670 478 L 670 580 M 722 478 L 708 580" fill="none" ${THIN}/>
        <!-- Cat Ears -->
        <path d="M 588 378 L 570 300 L 640 342 Z" fill="#ffffff" ${LINE}/>
        <path d="M 752 378 L 770 300 L 700 342 Z" fill="#ffffff" ${LINE}/>
        <!-- Frosting Head -->
        <path d="M 564 442 C 544 430 548 386 576 376 C 586 334 628 318 670 318 C 712 318 754 334 764 376 C 792 386 796 430 776 442 C 790 472 772 494 734 488 C 702 500 638 500 606 488 C 568 494 550 472 564 442 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Berry on Swirl -->
        <path d="M 670 282 Q 686 254 712 260" fill="none" ${THIN}/>
        <circle cx="670" cy="306" r="24" fill="#ffffff" ${LINE}/>
        <!-- Sprinkles -->
        <rect x="598" y="356" width="26" height="10" rx="5" transform="rotate(-24 611 361)" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <rect x="718" y="356" width="26" height="10" rx="5" transform="rotate(24 731 361)" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
        <!-- Face -->
        <circle cx="632" cy="414" r="14" fill="#2b2236"/>
        <circle cx="627" cy="408" r="5" fill="#ffffff"/>
        <circle cx="708" cy="414" r="14" fill="#2b2236"/>
        <circle cx="703" cy="408" r="5" fill="#ffffff"/>
        <ellipse cx="602" cy="440" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <ellipse cx="738" cy="440" rx="16" ry="10" fill="#ffffff" ${THIN}/>
        <path d="M 652 442 Q 661 456 670 442 Q 679 456 688 442" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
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
      <path d="M 702 260 C 686 226 772 172 864 152 C 924 140 956 154 942 184" fill="none" ${LINE}/>
      <circle cx="822" cy="210" r="72" fill="#ffffff" ${LINE}/>
      <path d="M 758 184 Q 822 198 886 180" fill="none" ${THIN}/>
      <path d="M 696 256 C 724 284 834 266 910 222 C 946 202 958 172 942 162 C 948 180 916 208 864 232 C 794 262 720 270 696 256 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Music Notes & Space Stars -->
      <g>
        <path d="M 118 264 L 118 152 L 188 134 L 188 168 L 144 180 L 144 264 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="112" cy="270" rx="28" ry="20" transform="rotate(-18 112 270)" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 824 568 L 824 460 L 892 478 L 892 510 L 850 498 L 850 568 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="818" cy="574" rx="28" ry="20" transform="rotate(-18 818 574)" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 142 564 L 154 596 L 188 602 L 154 612 L 142 644 L 130 612 L 96 602 L 130 596 Z" fill="#ffffff" ${THIN}/>
      <path d="M 766 678 L 778 708 L 810 714 L 778 724 L 766 754 L 754 724 L 722 714 L 754 708 Z" fill="#ffffff" ${THIN}/>

      <!-- Space Cat Tail -->
      <path d="M 352 606 C 276 622 218 576 228 516 C 236 472 280 474 284 506 C 286 530 264 538 272 558 C 280 578 312 582 356 574 Z" fill="#ffffff" ${LINE}/>

      <!-- Floating Space Boots -->
      <path d="M 382 604 L 364 698 C 360 726 436 734 444 704 L 456 612 Z" fill="#ffffff" ${LINE}/>
      <path d="M 370 678 L 448 686" fill="none" ${THIN}/>
      <path d="M 498 608 L 516 702 C 524 732 600 722 592 692 L 570 600 Z" fill="#ffffff" ${LINE}/>
      <path d="M 510 682 L 588 672" fill="none" ${THIN}/>

      <!-- Wavy Stretchy Noodle Arms (Just like DJ Catnip!) -->
      <!-- Left Noodle Arm Holding Glowing Star Microphone! -->
      <path d="M 364 452
               C 298 486 244 476 204 432
               C 182 406 184 366 210 348
               L 240 374
               C 224 388 228 408 242 422
               C 268 446 310 444 366 414 Z" fill="#ffffff" ${LINE}/>
      <!-- Glowing Star Microphone -->
      <g>
        <path d="M 192 362 L 222 396 L 178 446 L 154 426 Z" fill="#ffffff" ${LINE}/>
        <path d="M 224 272 L 242 314 L 288 320 L 254 348 L 264 392 L 224 368 L 184 392 L 194 348 L 160 320 L 206 314 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Right Wavy Stretchy Noodle Arm grooving toward Saturn -->
      <path d="M 576 452
               C 634 484 688 470 728 422
               C 754 390 760 350 732 332
               C 708 318 684 342 700 364
               C 716 378 710 398 692 414
               C 664 440 624 442 574 414 Z" fill="#ffffff" ${LINE}/>

      <!-- Space Hoodie Body -->
      <path d="M 360 408 L 580 408 L 598 612 Q 470 644 342 612 Z" fill="#ffffff" ${LINE}/>
      <!-- Hoodie Drawstrings & Cosmic Star Emblem -->
      <path d="M 426 414 L 426 474 M 514 414 L 514 474" fill="none" ${THIN}/>
      <circle cx="426" cy="482" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="514" cy="482" r="10" fill="#ffffff" ${THIN}/>
      <rect x="350" y="546" width="240" height="32" rx="12" fill="#ffffff" ${THIN}/>
      <path d="M 470 444 L 482 476 L 516 480 L 490 502 L 498 534 L 470 516 L 442 534 L 450 502 L 424 480 L 458 476 Z" fill="#ffffff" ${THIN}/>

      <!-- Space Hoodie Pulled UP Over Head with Cat-Ear Hood Flaps! -->
      <path d="M 306 298
               C 298 220 328 168 334 108
               L 408 158
               Q 470 142 532 158
               L 606 108
               C 612 168 642 220 634 298
               C 630 374 568 424 470 424
               C 372 424 310 374 306 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 186 L 346 140 L 390 170 Z" fill="#ffffff" ${THIN}/>
      <path d="M 598 186 L 594 140 L 550 170 Z" fill="#ffffff" ${THIN}/>

      <!-- Cat Face Opening Inside Space Hoodie -->
      <ellipse cx="470" cy="300" rx="124" ry="102" fill="#ffffff" ${LINE}/>

      <!-- Iconic Star-Shaped Visor Shades! -->
      <path d="M 404 226 L 422 268 L 466 274 L 434 302 L 444 344 L 404 322 L 364 344 L 374 302 L 342 274 L 386 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 226 L 554 268 L 598 274 L 566 302 L 576 344 L 536 322 L 496 344 L 506 302 L 474 274 L 518 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 456 286 L 484 286" fill="none" ${LINE}/>

      <!-- Cool Grin, Nose & Whiskers -->
      <polygon points="454,344 486,344 470,360" fill="#ffffff" ${THIN}/>
      <path d="M 426 372 Q 470 408 514 372 Z" fill="#ffffff" ${THIN}/>
      <path d="M 326 332 L 364 340 M 324 358 L 362 358 M 614 332 L 576 340 M 616 358 L 578 358" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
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
      <path d="M 138 190 C 138 162 176 158 184 182 C 192 158 230 162 230 190 C 230 222 184 254 184 254 C 184 254 138 222 138 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 180 C 786 156 818 152 824 172 C 830 152 862 156 862 180 C 862 206 824 232 824 232 C 824 232 786 206 786 180 Z" fill="#ffffff" ${LINE}/>
      <path d="M 156 388 L 168 420 L 202 426 L 168 436 L 156 468 L 144 436 L 110 426 L 144 420 Z" fill="#ffffff" ${THIN}/>
      <path d="M 856 322 L 868 354 L 902 360 L 868 370 L 856 402 L 844 370 L 810 360 L 844 354 Z" fill="#ffffff" ${THIN}/>

      <!-- Dreamy Puff Cloud Platform -->
      <path d="M 148 724 C 106 724 94 666 138 650 C 140 600 210 576 260 608 C 310 564 416 576 444 626 C 504 590 612 592 656 636 C 710 588 814 598 832 654 C 874 664 878 724 830 728 L 164 728 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Curly KittyCorn Tail -->
      <path d="M 608 498 C 676 452 768 466 786 530 C 802 586 752 646 692 648 C 700 606 682 562 644 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 622 522 C 674 500 732 518 738 564 C 744 600 718 634 686 646 C 672 618 662 586 624 554 Z" fill="#ffffff" ${LINE}/>

      <!-- Tiny Fluttery KittyCorn Wings -->
      <path d="M 500 456 C 524 362 624 326 674 370 C 702 394 684 434 640 442 C 664 462 642 496 598 492 C 606 518 570 536 532 514 Z" fill="#ffffff" ${LINE}/>
      <path d="M 550 436 Q 604 398 650 398 M 544 468 Q 594 456 632 464" fill="none" ${THIN}/>

      <!-- Back Chubby Kitten Legs -->
      <path d="M 358 558 L 348 654 C 346 676 398 676 400 654 L 408 564 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 558 L 566 654 C 568 676 620 676 618 654 L 604 558 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Baby KittyCorn Body -->
      <path d="M 346 444 C 322 508 338 588 408 608 C 474 626 558 626 610 594 C 656 566 664 494 624 456 C 584 418 494 424 412 418 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Chubby Kitten Legs -->
      <path d="M 404 562 L 398 672 C 398 692 450 692 452 672 L 456 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 562 L 516 672 C 516 692 568 692 566 672 L 558 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Heart Hip Patch -->
      <path d="M 558 518 C 558 502 582 498 588 512 C 594 498 618 502 618 518 C 618 538 588 558 588 558 C 588 558 558 538 558 518 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Spiraled Unicorn Horn Between Kitty Ears -->
      <path d="M 366 208 L 396 68 L 434 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 384 122 L 414 134 M 376 164 L 424 176" fill="none" ${THIN}/>

      <!-- Pointy Kitty Ears -->
      <path d="M 272 288 L 244 160 L 356 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 264 L 268 196 L 334 232 Z" fill="#ffffff" ${THIN}/>
      <path d="M 520 288 L 548 160 L 436 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 264 L 524 196 L 458 232 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Adorable Baby KittyCorn Head -->
      <ellipse cx="396" cy="322" rx="146" ry="122" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Curly Forelock Tuft -->
      <path d="M 346 212 C 378 188 432 198 448 238 C 414 254 370 246 346 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Sparkling Baby Eyes with Lashes -->
      <ellipse cx="308" cy="360" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="484" cy="360" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="344" cy="322" rx="24" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="346" cy="324" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="340" cy="316" r="6" fill="#ffffff"/>
      <path d="M 320 308 L 304 296" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="448" cy="322" rx="24" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="446" cy="324" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="440" cy="316" r="6" fill="#ffffff"/>
      <path d="M 472 308 L 488 296" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <polygon points="380,348 412,348 396,368" fill="#ffffff" ${THIN}/>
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
      <path d="M 148 182 C 148 158 180 154 186 174 C 192 154 224 158 224 182 C 224 208 186 234 186 234 C 186 234 148 208 148 182 Z" fill="#ffffff" ${LINE}/>
      <path d="M 814 162 L 828 198 L 866 204 L 828 216 L 814 252 L 800 216 L 762 204 L 800 198 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy Floor Surface -->
      <path d="M -10 692 Q 500 658 1010 692 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Swiss Cheese Snack on Left -->
      <g>
        <path d="M 74 612 L 210 564 L 242 628 L 74 628 Z" fill="#ffffff" ${LINE}/>
        <rect x="74" y="628" width="168" height="92" rx="12" fill="#ffffff" ${LINE}/>
        <circle cx="118" cy="664" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="688" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="208" cy="656" r="12" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Plump Strawberry Snack on Right -->
      <g>
        <path d="M 778 618 C 758 650 778 726 832 726 C 886 726 906 650 886 618 C 866 590 798 590 778 618 Z" fill="#ffffff" ${LINE}/>
        <path d="M 784 608 Q 808 626 832 602 Q 856 626 880 608 L 856 576 L 832 590 L 808 576 Z" fill="#ffffff" ${LINE}/>
        <circle cx="808" cy="658" r="6" fill="#2b2236"/>
        <circle cx="856" cy="658" r="6" fill="#2b2236"/>
        <circle cx="832" cy="692" r="6" fill="#2b2236"/>
      </g>

      <!-- BOTTOM LEFT HAMSTER KITTY (Egg-shaped with Whiskers & Cookie!) -->
      <g>
        <path d="M 284 446 L 268 372 L 336 414 Z" fill="#ffffff" ${LINE}/>
        <path d="M 448 446 L 464 372 L 396 414 Z" fill="#ffffff" ${LINE}/>
        <!-- True Egg-Shaped Plump Body -->
        <path d="M 366 418 C 448 418 504 510 500 598 C 496 676 442 718 366 718 C 290 718 236 676 232 598 C 228 510 284 418 366 418 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="366" cy="628" rx="76" ry="68" fill="#ffffff" ${THIN}/>
        <!-- Tiny Paws Holding a Mini Cookie -->
        <circle cx="366" cy="614" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="358" cy="608" r="4" fill="#2b2236"/>
        <circle cx="374" cy="618" r="4" fill="#2b2236"/>
        <ellipse cx="322" cy="612" rx="24" ry="18" fill="#ffffff" ${THIN}/>
        <ellipse cx="410" cy="612" rx="24" ry="18" fill="#ffffff" ${THIN}/>
        <!-- Cute Face & Whiskers -->
        <ellipse cx="294" cy="534" rx="20" ry="12" fill="#ffffff" ${THIN}/>
        <ellipse cx="438" cy="534" rx="20" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="322" cy="504" r="15" fill="#2b2236"/>
        <circle cx="317" cy="498" r="5" fill="#ffffff"/>
        <circle cx="410" cy="504" r="15" fill="#2b2236"/>
        <circle cx="405" cy="498" r="5" fill="#ffffff"/>
        <polygon points="354,522 378,522 366,536" fill="#ffffff" ${THIN}/>
        <path d="M 344 546 Q 355 560 366 546 Q 377 560 388 546" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
        <path d="M 244 514 L 278 522 M 240 538 L 276 538 M 478 516 L 454 522 M 480 538 L 456 538" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- BOTTOM RIGHT HAMSTER KITTY (Egg-shaped with Cute Bow & Whiskers!) -->
      <g>
        <path d="M 552 446 L 536 372 L 604 414 Z" fill="#ffffff" ${LINE}/>
        <path d="M 716 446 L 732 372 L 664 414 Z" fill="#ffffff" ${LINE}/>
        <!-- True Egg-Shaped Plump Body -->
        <path d="M 634 418 C 716 418 772 510 768 598 C 764 676 710 718 634 718 C 558 718 504 676 500 598 C 496 510 552 418 634 418 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="634" cy="628" rx="76" ry="68" fill="#ffffff" ${THIN}/>
        <ellipse cx="566" cy="604" rx="26" ry="18" fill="#ffffff" ${THIN}/>
        <ellipse cx="702" cy="604" rx="26" ry="18" fill="#ffffff" ${THIN}/>
        <!-- Cute Bow by Ear -->
        <path d="M 690 426 C 674 402 648 410 656 432 Z" fill="#ffffff" ${THIN}/>
        <path d="M 704 426 C 722 402 746 410 736 432 Z" fill="#ffffff" ${THIN}/>
        <circle cx="697" cy="428" r="10" fill="#ffffff" ${THIN}/>
        <!-- Cute Face & Whiskers -->
        <ellipse cx="562" cy="534" rx="20" ry="12" fill="#ffffff" ${THIN}/>
        <ellipse cx="706" cy="534" rx="20" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="590" cy="504" r="15" fill="#2b2236"/>
        <circle cx="585" cy="498" r="5" fill="#ffffff"/>
        <circle cx="678" cy="504" r="15" fill="#2b2236"/>
        <circle cx="673" cy="498" r="5" fill="#ffffff"/>
        <polygon points="622,522 646,522 634,536" fill="#ffffff" ${THIN}/>
        <path d="M 612 546 Q 623 560 634 546 Q 645 560 656 546" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
        <path d="M 522 516 L 546 522 M 520 538 L 544 538 M 756 514 L 722 522 M 760 538 L 724 538" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- TOP HAMSTER KITTY (Stacked Happily in Pyramid Center with Big Bow & Whiskers!) -->
      <g>
        <path d="M 418 206 L 402 128 L 470 172 Z" fill="#ffffff" ${LINE}/>
        <path d="M 582 206 L 598 128 L 530 172 Z" fill="#ffffff" ${LINE}/>
        <!-- Big Top Bow -->
        <path d="M 494 166 C 460 132 426 146 436 178 C 444 202 476 196 494 180 Z" fill="#ffffff" ${LINE}/>
        <path d="M 506 166 C 540 132 574 146 564 178 C 556 202 524 196 506 180 Z" fill="#ffffff" ${LINE}/>
        <circle cx="500" cy="174" r="18" fill="#ffffff" ${LINE}/>
        <!-- True Egg-Shaped Plump Body -->
        <path d="M 500 178 C 580 178 636 266 632 350 C 628 424 574 464 500 464 C 426 464 372 424 368 350 C 364 266 420 178 500 178 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="500" cy="382" rx="74" ry="62" fill="#ffffff" ${THIN}/>
        <ellipse cx="432" cy="360" rx="26" ry="18" fill="#ffffff" ${THIN}/>
        <ellipse cx="568" cy="360" rx="26" ry="18" fill="#ffffff" ${THIN}/>
        <!-- Cute Face & Whiskers -->
        <ellipse cx="428" cy="296" rx="20" ry="12" fill="#ffffff" ${THIN}/>
        <ellipse cx="572" cy="296" rx="20" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="456" cy="268" r="15" fill="#2b2236"/>
        <circle cx="451" cy="262" r="5" fill="#ffffff"/>
        <circle cx="544" cy="268" r="15" fill="#2b2236"/>
        <circle cx="539" cy="262" r="5" fill="#ffffff"/>
        <polygon points="488,286 512,286 500,300" fill="#ffffff" ${THIN}/>
        <path d="M 478 310 Q 489 324 500 310 Q 511 324 522 310" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
        <path d="M 380 278 L 414 286 M 376 302 L 412 302 M 620 278 L 586 286 M 624 302 L 588 302" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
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

      <!-- Burst of Popping Sparkles, Stars, Hearts & Confetti -->
      <path d="M 176 146 L 192 188 L 236 194 L 202 222 L 212 266 L 176 242 L 140 266 L 150 222 L 116 194 L 160 188 Z" fill="#ffffff" ${LINE}/>
      <path d="M 824 144 L 840 186 L 884 192 L 850 220 L 860 264 L 824 240 L 788 264 L 798 220 L 764 192 L 808 186 Z" fill="#ffffff" ${LINE}/>
      <path d="M 116 352 C 116 328 148 324 154 344 C 160 324 192 328 192 352 C 192 378 154 404 154 404 C 154 404 116 378 116 352 Z" fill="#ffffff" ${LINE}/>
      <path d="M 808 350 C 808 326 840 322 846 342 C 852 322 884 326 884 350 C 884 376 846 402 846 402 C 846 402 808 376 808 350 Z" fill="#ffffff" ${LINE}/>

      <!-- Coiled Party Streamers & Sparkles -->
      <path d="M 270 236 C 240 272 294 308 270 350" fill="none" ${LINE}/>
      <path d="M 730 236 C 760 272 706 308 730 350" fill="none" ${LINE}/>
      <path d="M 296 124 L 306 150 L 334 156 L 306 164 L 296 190 L 286 164 L 258 156 L 286 150 Z" fill="#ffffff" ${THIN}/>
      <path d="M 704 124 L 714 150 L 742 156 L 714 164 L 704 190 L 694 164 L 666 156 L 694 150 Z" fill="#ffffff" ${THIN}/>

      <!-- Ground Shadow -->
      <ellipse cx="500" cy="738" rx="282" ry="34" fill="#ffffff" ${LINE}/>

      <!-- Open Hinged Box Lid with Pointy Cat Ears cleanly on top -->
      <path d="M 332 230 L 306 116 L 424 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 214 L 326 154 L 394 212 Z" fill="#ffffff" ${THIN}/>
      <path d="M 668 230 L 694 116 L 576 218 Z" fill="#ffffff" ${LINE}/>
      <path d="M 658 214 L 674 154 L 606 212 Z" fill="#ffffff" ${THIN}/>
      <path d="M 314 426 L 332 218 L 668 218 L 686 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Cat-Ear Meow-Mail Note Popping Out! -->
      <g>
        <path d="M 416 254 L 402 192 L 458 234 Z" fill="#ffffff" ${LINE}/>
        <path d="M 584 254 L 598 192 L 542 234 Z" fill="#ffffff" ${LINE}/>
        <rect x="392" y="240" width="216" height="162" rx="18" fill="#ffffff" ${LINE}/>
        <path d="M 392 252 L 500 336 L 608 252" fill="none" ${LINE}/>
        <path d="M 472 322 C 472 304 496 300 500 316 C 504 300 528 304 528 322 C 528 344 500 362 500 362 C 500 362 472 344 472 322 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Left & Right Open Box Flaps with Stripes -->
      <path d="M 300 426 L 204 374 L 236 474 L 300 502 Z" fill="#ffffff" ${LINE}/>
      <path d="M 700 426 L 796 374 L 764 474 L 700 502 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Striped Cat-Ear Parcel Box Front -->
      <rect x="300" y="426" width="400" height="304" rx="24" fill="#ffffff" ${LINE}/>
      <!-- Iconic Candy Stripes Framing Sides of Parcel Box -->
      <path d="M 358 426 L 358 730 M 642 426 L 642 730" fill="none" ${THIN}/>
      <path d="M 300 486 L 358 486 M 300 546 L 358 546 M 300 666 L 358 666" fill="none" ${THIN}/>
      <path d="M 642 486 L 700 486 M 642 546 L 700 546 M 642 666 L 700 666" fill="none" ${THIN}/>

      <!-- Horizontal Ribbon Band -->
      <rect x="300" y="616" width="400" height="42" fill="#ffffff" ${THIN}/>

      <!-- Cute Cat Face on Front of Delivery Box -->
      <ellipse cx="404" cy="548" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="596" cy="548" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="438" cy="508" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="432" cy="500" r="6" fill="#ffffff"/>
      <ellipse cx="562" cy="508" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="556" cy="500" r="6" fill="#ffffff"/>
      <polygon points="482,534 518,534 500,554" fill="#ffffff" ${THIN}/>
      <path d="M 468 568 Q 484 586 500 568 Q 516 586 532 568" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 366 518 L 398 526 M 364 548 L 396 548 M 634 518 L 602 526 M 636 548 L 604 548" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Ribbon Bow on Front -->
      <path d="M 492 634 C 446 592 396 608 410 654 C 420 684 466 674 492 650 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 634 C 554 592 604 608 590 654 C 580 684 534 674 508 650 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="640" r="24" fill="#ffffff" ${LINE}/>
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

      <!-- Hanging Party Pennant Banner Strung Across Top -->
      <path d="M 36 92 Q 500 202 964 92" fill="none" ${LINE}/>
      <polygon points="98,110 204,132 138,224" fill="#ffffff" ${LINE}/>
      <polygon points="216,134 328,150 268,246" fill="#ffffff" ${LINE}/>
      <polygon points="342,152 460,160 402,260" fill="#ffffff" ${LINE}/>
      <polygon points="540,160 658,152 598,260" fill="#ffffff" ${LINE}/>
      <polygon points="672,150 784,134 732,246" fill="#ffffff" ${LINE}/>
      <polygon points="796,132 902,110 862,224" fill="#ffffff" ${LINE}/>

      <!-- Glitter Sparkles -->
      <path d="M 500 212 L 514 246 L 550 252 L 514 262 L 500 296 L 486 262 L 450 252 L 486 246 Z" fill="#ffffff" ${THIN}/>
      <path d="M 104 294 L 114 320 L 142 326 L 114 334 L 104 360 L 94 334 L 66 326 L 94 320 Z" fill="#ffffff" ${THIN}/>
      <path d="M 896 290 L 906 316 L 934 322 L 906 330 L 896 356 L 886 330 L 858 322 L 886 316 Z" fill="#ffffff" ${THIN}/>

      <!-- Baby Box Craft Table with Scalloped Tablecloth -->
      <rect x="40" y="616" width="920" height="154" rx="18" fill="#ffffff" ${LINE}/>
      <path d="M 40 616 L 960 616 L 960 668 Q 908 708 858 668 Q 806 708 756 668 Q 704 708 654 668 Q 602 708 552 668 Q 500 708 448 668 Q 396 708 346 668 Q 294 708 244 668 Q 192 708 142 668 Q 92 708 40 668 Z" fill="#ffffff" ${LINE}/>

      <!-- Cat-Shaped Artist Paint Palette on Left! -->
      <g>
        <!-- Paintbrush tucked behind palette -->
        <path d="M 134 440 L 166 332 L 192 340 L 160 448 Z" fill="#ffffff" ${LINE}/>
        <path d="M 166 332 C 158 298 186 270 208 282 C 216 310 204 332 192 340 Z" fill="#ffffff" ${LINE}/>
        <!-- Cat Ears on the Paint Palette! -->
        <path d="M 102 450 L 88 358 L 178 404 Z" fill="#ffffff" ${LINE}/>
        <path d="M 324 450 L 338 358 L 248 404 Z" fill="#ffffff" ${LINE}/>
        <!-- Rounded Cat-Head Palette Body -->
        <path d="M 80 522 C 76 436 138 392 213 392 C 288 392 350 436 346 522 C 342 584 300 576 290 604 C 280 632 216 640 160 626 C 106 612 84 572 80 522 Z" fill="#ffffff" ${LINE}/>
        <!-- 5 Chunky Paint Blobs & Thumb Hole -->
        <circle cx="146" cy="466" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="213" cy="442" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="280" cy="466" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="288" cy="536" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="142" cy="548" r="24" fill="#ffffff" ${THIN}/>
        <ellipse cx="212" cy="580" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Striped Paper Cat-Ear Headband & Scissors in Center-Left -->
      <g>
        <path d="M 380 508 L 360 414 L 442 470 Z" fill="#ffffff" ${LINE}/>
        <path d="M 372 468 L 412 456" fill="none" ${THIN}/>
        <path d="M 552 508 L 572 414 L 490 470 Z" fill="#ffffff" ${LINE}/>
        <path d="M 560 468 L 520 456" fill="none" ${THIN}/>
        <path d="M 372 614 C 364 446 568 446 560 614 L 528 614 C 532 488 400 488 404 614 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute Craft Scissors resting neatly inside headband arch -->
        <path d="M 424 600 L 524 562 L 530 580 L 430 618 Z" fill="#ffffff" ${THIN}/>
        <path d="M 428 578 L 528 606 L 522 624 L 422 596 Z" fill="#ffffff" ${THIN}/>
        <circle cx="416" cy="580" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="416" cy="616" r="16" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Craft Glue Bottle standing cleanly beside Headband -->
      <g>
        <path d="M 602 458 L 638 458 L 620 404 Z" fill="#ffffff" ${LINE}/>
        <rect x="594" y="458" width="52" height="22" rx="6" fill="#ffffff" ${THIN}/>
        <rect x="578" y="480" width="84" height="140" rx="18" fill="#ffffff" ${LINE}/>
        <path d="M 600 542 C 600 528 618 526 620 538 C 622 526 640 528 640 542 C 640 558 620 572 620 572 C 620 572 600 558 600 542 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Striped Crayon Jar with Chunky Crayons on Right -->
      <g>
        <!-- 3 Chunky Crayons sticking out -->
        <path d="M 716 456 L 696 354 L 716 310 L 740 348 L 756 456 Z" fill="#ffffff" ${LINE}/>
        <path d="M 696 354 L 740 348 M 704 396 L 746 390" fill="none" ${THIN}/>
        <path d="M 762 456 L 760 340 L 782 294 L 804 340 L 802 456 Z" fill="#ffffff" ${LINE}/>
        <path d="M 760 340 L 804 340 M 761 384 L 803 384" fill="none" ${THIN}/>
        <path d="M 808 456 L 822 346 L 848 306 L 866 352 L 848 456 Z" fill="#ffffff" ${LINE}/>
        <path d="M 822 346 L 866 352 M 816 390 L 858 396" fill="none" ${THIN}/>

        <!-- Mason Jar Body with Cute Star Label -->
        <rect x="692" y="454" width="184" height="168" rx="28" fill="#ffffff" ${LINE}/>
        <rect x="680" y="434" width="208" height="32" rx="14" fill="#ffffff" ${LINE}/>
        <path d="M 784 492 L 798 528 L 836 532 L 806 556 L 816 592 L 784 572 L 752 592 L 762 556 L 732 532 L 770 528 Z" fill="#ffffff" ${THIN}/>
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
      <path d="M -10 700 Q 300 666 600 706 Q 820 736 1010 692 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Two Fluttering Detailed Butterflies in Sky -->
      <g>
        <path d="M 278 184 C 234 124 164 142 184 198 C 194 226 236 222 272 202 Z" fill="#ffffff" ${LINE}/>
        <circle cx="222" cy="182" r="14" fill="#ffffff" ${THIN}/>
        <path d="M 274 206 C 228 216 202 260 236 272 C 262 282 280 248 280 218 Z" fill="#ffffff" ${LINE}/>
        <path d="M 294 184 C 338 124 408 142 388 198 C 378 226 336 222 300 202 Z" fill="#ffffff" ${LINE}/>
        <circle cx="350" cy="182" r="14" fill="#ffffff" ${THIN}/>
        <path d="M 298 206 C 344 216 370 260 336 272 C 310 282 292 248 292 218 Z" fill="#ffffff" ${LINE}/>
        <rect x="274" y="164" width="24" height="84" rx="12" fill="#ffffff" ${LINE}/>
        <path d="M 280 164 Q 266 138 254 142 M 292 164 Q 306 138 318 142" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g>
        <path d="M 728 172 C 688 118 624 134 642 184 C 652 210 690 206 722 188 Z" fill="#ffffff" ${LINE}/>
        <circle cx="678" cy="172" r="12" fill="#ffffff" ${THIN}/>
        <path d="M 724 192 C 682 200 660 240 690 252 C 714 260 730 230 730 204 Z" fill="#ffffff" ${LINE}/>
        <path d="M 744 172 C 784 118 848 134 830 184 C 820 210 782 206 750 188 Z" fill="#ffffff" ${LINE}/>
        <circle cx="794" cy="172" r="12" fill="#ffffff" ${THIN}/>
        <path d="M 748 192 C 790 200 812 240 782 252 C 758 260 742 230 742 204 Z" fill="#ffffff" ${LINE}/>
        <rect x="726" y="154" width="20" height="76" rx="10" fill="#ffffff" ${LINE}/>
        <path d="M 732 154 Q 720 132 708 136 M 740 154 Q 752 132 764 136" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Giant Blooming Daisies Framing Left & Right -->
      <g>
        <path d="M 136 416 Q 112 560 142 710" fill="none" ${LINE}/>
        <path d="M 132 586 C 76 566 64 514 114 518 C 138 520 144 556 132 586 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="136" cy="336" rx="26" ry="44" fill="#ffffff" ${LINE}/>
        <ellipse cx="136" cy="456" rx="26" ry="44" fill="#ffffff" ${LINE}/>
        <ellipse cx="76" cy="396" rx="44" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="196" cy="396" rx="44" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="94" cy="354" rx="24" ry="38" transform="rotate(-45 94 354)" fill="#ffffff" ${LINE}/>
        <ellipse cx="178" cy="354" rx="24" ry="38" transform="rotate(45 178 354)" fill="#ffffff" ${LINE}/>
        <ellipse cx="94" cy="438" rx="24" ry="38" transform="rotate(45 94 438)" fill="#ffffff" ${LINE}/>
        <ellipse cx="178" cy="438" rx="24" ry="38" transform="rotate(-45 178 438)" fill="#ffffff" ${LINE}/>
        <circle cx="136" cy="396" r="36" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 864 416 Q 888 560 858 710" fill="none" ${LINE}/>
        <path d="M 868 586 C 924 566 936 514 886 518 C 862 520 856 556 868 586 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="864" cy="336" rx="26" ry="44" fill="#ffffff" ${LINE}/>
        <ellipse cx="864" cy="456" rx="26" ry="44" fill="#ffffff" ${LINE}/>
        <ellipse cx="804" cy="396" rx="44" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="924" cy="396" rx="44" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="822" cy="354" rx="24" ry="38" transform="rotate(-45 822 354)" fill="#ffffff" ${LINE}/>
        <ellipse cx="906" cy="354" rx="24" ry="38" transform="rotate(45 906 354)" fill="#ffffff" ${LINE}/>
        <ellipse cx="822" cy="438" rx="24" ry="38" transform="rotate(45 822 438)" fill="#ffffff" ${LINE}/>
        <ellipse cx="906" cy="438" rx="24" ry="38" transform="rotate(-45 906 438)" fill="#ffffff" ${LINE}/>
        <circle cx="864" cy="396" r="36" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Two Spotted Mushroom Stools -->
      <g>
        <path d="M 244 716 L 252 638 L 306 638 L 314 716 Z" fill="#ffffff" ${LINE}/>
        <path d="M 206 646 C 206 586 352 586 352 646 Z" fill="#ffffff" ${LINE}/>
        <circle cx="252" cy="618" r="14" fill="#ffffff" ${THIN}/>
        <circle cx="306" cy="620" r="12" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 686 716 L 694 638 L 748 638 L 756 716 Z" fill="#ffffff" ${LINE}/>
        <path d="M 648 646 C 648 586 794 586 794 646 Z" fill="#ffffff" ${LINE}/>
        <circle cx="694" cy="620" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="748" cy="618" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Center Spotted Mushroom Tea Table -->
      <path d="M 432 724 L 452 544 L 548 544 L 568 724 Q 500 744 432 724 Z" fill="#ffffff" ${LINE}/>
      <path d="M 290 524 C 290 436 710 436 710 524 C 710 560 638 576 500 576 C 362 576 290 560 290 524 Z" fill="#ffffff" ${LINE}/>
      <circle cx="364" cy="526" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="536" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="636" cy="526" r="24" fill="#ffffff" ${THIN}/>

      <!-- Heart Steam Puff rising from Teapot Spout -->
      <path d="M 308 308 C 308 292 328 288 332 302 C 336 288 356 292 356 308 C 356 326 332 342 332 342 C 332 342 308 326 308 308 Z" fill="#ffffff" ${THIN}/>

      <!-- Adorable Cat-Ear Teapot on Table -->
      <g>
        <path d="M 412 406 C 362 396 346 356 326 358 C 316 378 336 426 408 446 Z" fill="#ffffff" ${LINE}/>
        <path d="M 588 366 C 642 354 654 434 588 448 L 584 424 C 618 416 614 382 586 388 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="500" cy="408" rx="96" ry="82" fill="#ffffff" ${LINE}/>
        <!-- Lid with Cat Ears -->
        <path d="M 442 332 L 430 274 L 480 314 Z" fill="#ffffff" ${LINE}/>
        <path d="M 558 332 L 570 274 L 520 314 Z" fill="#ffffff" ${LINE}/>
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

      <!-- Two Cute Teacups on Saucers -->
      <g>
        <ellipse cx="365" cy="500" rx="44" ry="12" fill="#ffffff" ${THIN}/>
        <path d="M 332 456 C 310 456 310 486 334 486" fill="none" ${THIN}/>
        <path d="M 332 444 L 398 444 L 390 492 C 386 504 344 504 340 492 Z" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <ellipse cx="635" cy="500" rx="44" ry="12" fill="#ffffff" ${THIN}/>
        <path d="M 668 456 C 690 456 690 486 666 486" fill="none" ${THIN}/>
        <path d="M 602 444 L 668 444 L 660 492 C 656 504 614 504 610 492 Z" fill="#ffffff" ${LINE}/>
      </g>
    </svg>`
  }
];
