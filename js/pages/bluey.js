// Original hand-crafted Bluey & Friends SVG coloring pages (1000x800)
// Crisp closed shapes and painter-order occlusion for reliable tap-to-fill coloring

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const BLUEY_PAGES = [
  // 1. Bluey Heeler
  {
    id: 'bluey-bluey',
    theme: 'bluey',
    title: 'Bluey Heeler',
    emoji: '💙',
    accent: '#bfe4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sunny Backyard Sky: Sun & Rays -->
      <circle cx="145" cy="135" r="56" fill="#ffffff" ${LINE}/>
      <path d="M 145 52 L 158 72 L 132 72 Z" fill="#ffffff" ${THIN}/>
      <path d="M 145 218 L 158 198 L 132 198 Z" fill="#ffffff" ${THIN}/>
      <path d="M 62 135 L 82 122 L 82 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 228 135 L 208 122 L 208 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 76 L 108 82 L 92 98 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 76 L 198 98 L 182 82 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 194 L 92 172 L 108 188 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 194 L 182 188 L 198 172 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Backyard Clouds -->
      <path d="M 700 185 C 676 185 668 152 692 138 C 690 104 734 86 766 106 C 790 80 848 90 854 126 C 884 130 896 168 872 184 C 862 188 842 185 824 185 Z" fill="#ffffff" ${LINE}/>
      <path d="M 244 268 C 228 268 222 244 240 234 C 240 210 272 198 294 212 C 312 194 352 204 356 228 C 378 232 384 260 366 268 Z" fill="#ffffff" ${THIN}/>

      <!-- Rolling Backyard Grass -->
      <path d="M -10 622 Q 260 578 510 612 Q 760 644 1010 598 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Wagging Tail & Tip Patch -->
      <path d="M 608 538 C 686 522 752 464 748 410 C 745 376 704 368 686 396 C 670 422 652 468 606 490 Z" fill="#ffffff" ${LINE}/>
      <path d="M 688 456 C 718 456 746 436 748 410 C 745 376 704 368 686 396 C 678 410 676 432 688 456 Z" fill="#ffffff" ${THIN}/>

      <!-- Left Waving Arm & Right Happy Arm -->
      <path d="M 382 466 C 322 440 264 388 260 326 C 258 294 294 280 314 306 C 330 330 344 386 392 414 Z" fill="#ffffff" ${LINE}/>
      <path d="M 260 326 C 258 294 294 280 314 306 C 320 316 324 334 326 346 L 268 358 C 263 348 260 336 260 326 Z" fill="#ffffff" ${THIN}/>
      <path d="M 616 446 C 662 468 698 514 688 552 C 680 578 644 580 630 554 C 618 532 612 504 598 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 630 520 L 686 526 C 690 538 690 546 688 552 C 680 578 644 580 630 554 C 626 544 624 532 630 520 Z" fill="#ffffff" ${THIN}/>

      <!-- Stubby Legs & Paw Socks -->
      <rect x="412" y="592" width="66" height="114" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 412 652 L 478 652 L 478 678 C 478 694 466 706 450 706 L 440 706 C 424 706 412 694 412 678 Z" fill="#ffffff" ${THIN}/>
      <rect x="522" y="592" width="66" height="114" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 522 652 L 588 652 L 588 678 C 588 694 576 706 560 706 L 550 706 C 534 706 522 694 522 678 Z" fill="#ffffff" ${THIN}/>

      <!-- Pointy Heeler Ears -->
      <path d="M 384 246 L 372 104 L 472 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 222 L 395 144 L 448 198 Z" fill="#ffffff" ${THIN}/>
      <path d="M 616 246 L 628 104 L 528 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 222 L 605 144 L 552 198 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Rounded-Rectangle Bluey Body/Head -->
      <rect x="372" y="196" width="256" height="424" rx="82" fill="#ffffff" ${LINE}/>

      <!-- Side & Tummy Markings -->
      <ellipse cx="500" cy="512" rx="76" ry="82" fill="#ffffff" ${THIN}/>
      <path d="M 588 456 C 608 456 626 476 626 510 C 626 544 608 564 588 564 C 570 564 562 540 562 510 C 562 480 570 456 588 456 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Heeler Eye Mask Patches -->
      <path d="M 374 268 C 374 226 408 202 454 202 L 476 202 L 476 346 L 374 346 Z" fill="#ffffff" ${THIN}/>
      <path d="M 626 268 C 626 226 592 202 546 202 L 524 202 L 524 346 L 626 346 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Floating Capsule Eyebrows -->
      <rect x="406" y="224" width="54" height="24" rx="12" fill="#ffffff" ${THIN}/>
      <rect x="540" y="224" width="54" height="24" rx="12" fill="#ffffff" ${THIN}/>

      <!-- Big Side-by-Side Oval Eyes -->
      <ellipse cx="458" cy="306" rx="34" ry="44" fill="#ffffff" ${THIN}/>
      <ellipse cx="542" cy="306" rx="34" ry="44" fill="#ffffff" ${THIN}/>
      <ellipse cx="464" cy="308" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="458" cy="300" r="5" fill="#ffffff"/>
      <ellipse cx="536" cy="308" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="530" cy="300" r="5" fill="#ffffff"/>

      <!-- Rounded Muzzle / Snout -->
      <path d="M 380 364 Q 500 326 620 364 L 620 402 C 620 440 574 452 500 452 C 426 452 380 440 380 402 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Cute Oval Nose -->
      <ellipse cx="500" cy="364" rx="36" ry="25" fill="#ffffff" ${LINE}/>
      <ellipse cx="490" cy="356" rx="10" ry="6" fill="#2b2236"/>

      <!-- Happy Wide Open Smile & Cute Tongue -->
      <path d="M 442 404 Q 500 452 558 404 Q 500 416 442 404 Z" fill="#ffffff" ${THIN}/>
      <path d="M 474 426 Q 500 442 526 426 Q 500 412 474 426 Z" fill="#ffffff" ${THIN}/>

      <!-- Backyard Meadow Flowers -->
      <g>
        <circle cx="152" cy="680" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="198" cy="680" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="175" cy="654" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="175" cy="706" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="175" cy="680" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="802" cy="692" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="692" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="825" cy="666" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="825" cy="718" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="825" cy="692" r="18" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 2. Bingo Heeler
  {
    id: 'bluey-bingo',
    theme: 'bluey',
    title: 'Bingo Heeler',
    emoji: '🧡',
    accent: '#ffd8b0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts -->
      <path d="M 122 214 C 122 184 162 180 172 206 C 182 180 222 184 222 214 C 222 248 172 280 172 280 C 172 280 122 248 122 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 218 338 C 218 320 242 318 248 334 C 254 318 278 320 278 338 C 278 358 248 378 248 378 C 248 378 218 358 218 338 Z" fill="#ffffff" ${THIN}/>

      <!-- Cheerful Butterfly -->
      <path d="M 786 196 C 742 150 694 176 708 218 C 718 246 756 244 786 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 226 C 746 236 726 276 754 294 C 776 306 792 276 794 244 Z" fill="#ffffff" ${LINE}/>
      <path d="M 812 196 C 856 150 904 176 890 218 C 880 246 842 244 812 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 812 226 C 852 236 872 276 844 294 C 822 306 806 276 804 244 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="799" cy="226" rx="14" ry="44" fill="#ffffff" ${LINE}/>
      <path d="M 792 184 Q 778 158 766 164 M 806 184 Q 820 158 832 164" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Soft Meadow Hill -->
      <path d="M -10 634 Q 300 592 530 626 Q 780 658 1010 612 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bingo's Fluffy Tail with Tip Band -->
      <path d="M 358 564 C 290 554 246 508 256 466 C 264 438 302 436 314 462 C 324 484 334 510 368 524 Z" fill="#ffffff" ${LINE}/>
      <path d="M 256 466 C 264 438 302 436 314 462 C 318 474 320 484 316 496 L 266 504 C 256 492 252 478 256 466 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Stubby Legs & Socked Feet -->
      <rect x="384" y="606" width="60" height="104" rx="26" fill="#ffffff" ${LINE}/>
      <path d="M 384 662 L 444 662 L 444 684 C 444 698 432 710 418 710 L 410 710 C 396 710 384 698 384 684 Z" fill="#ffffff" ${THIN}/>
      <rect x="486" y="606" width="60" height="104" rx="26" fill="#ffffff" ${LINE}/>
      <path d="M 486 662 L 546 662 L 546 684 C 546 698 534 710 520 710 L 512 710 C 498 710 486 698 486 684 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Left Arm (Hugging) -->
      <path d="M 356 488 C 326 516 326 566 364 580 C 392 590 414 562 406 534 Z" fill="#ffffff" ${LINE}/>

      <!-- Bingo's Shorter Cute Pointy Ears -->
      <path d="M 362 290 L 354 176 L 444 250 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 270 L 374 206 L 422 250 Z" fill="#ffffff" ${THIN}/>
      <path d="M 568 290 L 576 176 L 486 250 Z" fill="#ffffff" ${LINE}/>
      <path d="M 552 270 L 556 206 L 508 250 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Cute Smaller Rounded-Rectangle Body -->
      <rect x="350" y="246" width="230" height="384" rx="78" fill="#ffffff" ${LINE}/>

      <!-- Tummy Patch -->
      <ellipse cx="465" cy="534" rx="66" ry="70" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Red Heeler Eye Patches -->
      <path d="M 352 312 C 352 274 382 252 422 252 L 444 252 L 444 378 L 352 378 Z" fill="#ffffff" ${THIN}/>
      <path d="M 578 312 C 578 274 548 252 508 252 L 486 252 L 486 378 L 578 378 Z" fill="#ffffff" ${THIN}/>

      <!-- Floating Eyebrows -->
      <rect x="382" y="274" width="46" height="22" rx="11" fill="#ffffff" ${THIN}/>
      <rect x="502" y="274" width="46" height="22" rx="11" fill="#ffffff" ${THIN}/>

      <!-- Big Expressive Eyes -->
      <ellipse cx="428" cy="346" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="502" cy="346" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="434" cy="348" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="428" cy="340" r="5" fill="#ffffff"/>
      <ellipse cx="496" cy="348" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="490" cy="340" r="5" fill="#ffffff"/>

      <!-- Cute Rounded Muzzle, Nose & Big Bright Smile -->
      <path d="M 358 398 Q 465 364 572 398 L 572 432 C 572 466 530 476 465 476 C 400 476 358 466 358 432 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="465" cy="396" rx="30" ry="21" fill="#ffffff" ${LINE}/>
      <path d="M 418 432 Q 465 466 512 432" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Plush Bunny "Floppy" Tucked in Bingo's Right Arm! -->
      <!-- Floppy's Long Floppy Ears -->
      <ellipse cx="642" cy="436" rx="22" ry="62" transform="rotate(-24 642 436)" fill="#ffffff" ${LINE}/>
      <ellipse cx="752" cy="436" rx="22" ry="62" transform="rotate(24 752 436)" fill="#ffffff" ${LINE}/>
      <!-- Floppy's Plump Body & Feet -->
      <ellipse cx="696" cy="566" rx="54" ry="64" fill="#ffffff" ${LINE}/>
      <ellipse cx="696" cy="574" rx="32" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="662" cy="624" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="730" cy="624" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      <!-- Floppy's Round Head & Face -->
      <circle cx="696" cy="472" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="678" cy="466" r="8" fill="#2b2236"/>
      <circle cx="714" cy="466" r="8" fill="#2b2236"/>
      <ellipse cx="696" cy="482" rx="10" ry="7" fill="#ffffff" ${THIN}/>
      <path d="M 682 496 Q 696 508 710 496" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <!-- Floppy's Cute Bow Tie -->
      <path d="M 664 516 L 696 528 L 664 540 Z" fill="#ffffff" ${THIN}/>
      <path d="M 728 516 L 696 528 L 728 540 Z" fill="#ffffff" ${THIN}/>
      <circle cx="696" cy="528" r="10" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Right Arm Hugging Around Floppy -->
      <path d="M 556 500 C 600 500 644 514 662 544 C 674 566 654 592 628 584 C 600 576 576 558 552 548 Z" fill="#ffffff" ${LINE}/>

      <!-- Meadow Flower -->
      <g>
        <circle cx="152" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="672" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="720" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="696" r="16" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 3. Dad Bandit
  {
    id: 'bluey-bandit',
    theme: 'bluey',
    title: 'Dad Bandit',
    emoji: '🐕',
    accent: '#c4dcff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Playful Stars & Clouds -->
      <path d="M 150 132 L 166 172 L 208 178 L 176 206 L 184 248 L 150 226 L 116 248 L 124 206 L 92 178 L 134 172 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 126 L 864 156 L 896 160 L 872 182 L 878 214 L 852 198 L 826 214 L 832 182 L 808 160 L 840 156 Z" fill="#ffffff" ${THIN}/>
      <path d="M 728 516 L 738 542 L 764 548 L 738 556 L 728 582 L 718 556 L 692 548 L 718 542 Z" fill="#ffffff" ${THIN}/>

      <!-- Park Grass Ground -->
      <path d="M -10 644 Q 250 612 510 638 Q 760 664 1010 626 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bandit's Bushy Striped Tail -->
      <path d="M 320 554 C 234 552 164 494 176 436 C 186 394 234 390 250 424 C 266 456 286 488 332 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 176 436 C 186 394 234 390 250 424 C 254 436 254 452 248 468 L 188 480 C 176 468 172 452 176 436 Z" fill="#ffffff" ${THIN}/>

      <!-- Sturdy Legs & Paw Socks -->
      <rect x="354" y="592" width="76" height="128" rx="32" fill="#ffffff" ${LINE}/>
      <path d="M 354 662 L 430 662 L 430 688 C 430 706 416 720 398 720 L 386 720 C 368 720 354 706 354 688 Z" fill="#ffffff" ${THIN}/>
      <rect x="478" y="592" width="76" height="128" rx="32" fill="#ffffff" ${LINE}/>
      <path d="M 478 662 L 554 662 L 554 688 C 554 706 540 720 522 720 L 510 720 C 492 720 478 706 478 688 Z" fill="#ffffff" ${THIN}/>

      <!-- Left Arm on Hip & Right Outstretched Arm Passing Ball -->
      <path d="M 326 436 C 268 456 248 518 286 558 C 306 580 342 562 340 532 C 338 510 326 494 344 476 Z" fill="#ffffff" ${LINE}/>
      <path d="M 580 424 C 638 416 694 388 730 350 C 752 328 784 352 764 382 C 734 428 666 470 578 476 Z" fill="#ffffff" ${LINE}/>
      <path d="M 702 374 L 730 350 C 752 328 784 352 764 382 L 736 412 Z" fill="#ffffff" ${THIN}/>

      <!-- Bandit's Tall Pointy Ears -->
      <path d="M 332 214 L 316 68 L 424 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 350 188 L 340 112 L 400 164 Z" fill="#ffffff" ${THIN}/>
      <path d="M 576 214 L 592 68 L 484 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 188 L 568 112 L 508 164 Z" fill="#ffffff" ${THIN}/>

      <!-- Bandit's Tall Broad Rounded-Rectangle Body -->
      <rect x="316" y="158" width="276" height="464" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Bandit's Tummy Patch & Scruffy Chest Fluff Tuft -->
      <ellipse cx="454" cy="522" rx="82" ry="82" fill="#ffffff" ${THIN}/>
      <path d="M 398 436 C 392 414 416 406 432 418 C 444 398 468 398 478 418 C 494 406 518 414 510 436 C 516 456 494 474 474 464 C 464 478 444 478 434 464 C 414 474 392 456 398 436 Z" fill="#ffffff" ${THIN}/>

      <!-- Wide Dad Eye Mask Patch Across Top of Face -->
      <path d="M 318 232 C 318 188 354 162 404 162 L 434 162 L 434 316 L 318 316 Z" fill="#ffffff" ${THIN}/>
      <path d="M 590 232 C 590 188 554 162 504 162 L 474 162 L 474 316 L 590 316 Z" fill="#ffffff" ${THIN}/>

      <!-- Dad's Thick Eyebrows -->
      <rect x="350" y="190" width="66" height="28" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="492" y="190" width="66" height="28" rx="14" fill="#ffffff" ${THIN}/>

      <!-- Big Expressive Eyes -->
      <ellipse cx="412" cy="274" rx="34" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="496" cy="274" rx="34" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="420" cy="276" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="414" cy="268" r="5" fill="#ffffff"/>
      <ellipse cx="488" cy="276" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="482" cy="268" r="5" fill="#ffffff"/>

      <!-- Broad Dad Muzzle / Beard Chin & Huge Grin -->
      <path d="M 322 330 Q 454 294 586 330 L 586 376 C 586 416 534 430 454 430 C 374 430 322 416 322 376 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="454" cy="332" rx="42" ry="28" fill="#ffffff" ${LINE}/>
      <path d="M 382 374 Q 454 422 526 374 Q 454 388 382 374 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Playful Rugby / Footy Ball -->
      <g transform="translate(804 318) rotate(-26)">
        <ellipse cx="0" cy="0" rx="96" ry="62" fill="#ffffff" ${LINE}/>
        <path d="M -52 -52 Q -30 0 -52 52" fill="none" ${THIN}/>
        <path d="M 52 -52 Q 30 0 52 52" fill="none" ${THIN}/>
        <path d="M -26 0 L 26 0 M -16 -14 L -16 14 M 0 -16 L 0 16 M 16 -14 L 16 14" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      </g>
    </svg>`
  },

  // 4. Mum Chilli
  {
    id: 'bluey-chilli',
    theme: 'bluey',
    title: 'Mum Chilli',
    emoji: '💛',
    accent: '#ffe4ba',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Fluffy Cloud -->
      <path d="M 118 190 C 118 162 156 158 166 184 C 176 158 214 162 214 190 C 214 222 166 254 166 254 C 166 254 118 222 118 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 796 154 C 796 130 828 128 836 148 C 844 128 876 130 876 154 C 876 180 836 206 836 206 C 836 206 796 180 796 154 Z" fill="#ffffff" ${LINE}/>
      <path d="M 650 166 C 632 166 626 140 644 130 C 644 104 678 90 704 106 C 722 86 766 96 770 124 C 794 128 800 158 780 166 Z" fill="#ffffff" ${THIN}/>

      <!-- Garden Hill Ground -->
      <path d="M -10 644 Q 260 606 500 634 Q 760 662 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Chilli's Graceful Long Tail with Tip Band -->
      <path d="M 326 566 C 242 562 184 510 194 452 C 202 414 242 412 256 444 C 270 476 288 506 334 522 Z" fill="#ffffff" ${LINE}/>
      <path d="M 194 452 C 202 414 242 412 256 444 C 260 456 260 470 254 484 L 204 494 C 194 480 190 466 194 452 Z" fill="#ffffff" ${THIN}/>

      <!-- Legs & Paw Socks -->
      <rect x="358" y="596" width="66" height="122" rx="30" fill="#ffffff" ${LINE}/>
      <path d="M 358 664 L 424 664 L 424 688 C 424 704 410 718 394 718 L 388 718 C 372 718 358 704 358 688 Z" fill="#ffffff" ${THIN}/>
      <rect x="464" y="596" width="66" height="122" rx="30" fill="#ffffff" ${LINE}/>
      <path d="M 464 664 L 530 664 L 530 688 C 530 704 516 718 500 718 L 494 718 C 478 718 464 704 464 688 Z" fill="#ffffff" ${THIN}/>

      <!-- Gentle Left Arm -->
      <path d="M 324 446 C 280 470 264 524 294 554 C 314 574 344 556 340 526 Z" fill="#ffffff" ${LINE}/>

      <!-- Chilli's Tall Pointy Ears -->
      <path d="M 336 220 L 324 76 L 424 170 Z" fill="#ffffff" ${LINE}/>
      <path d="M 352 196 L 344 120 L 402 172 Z" fill="#ffffff" ${THIN}/>
      <path d="M 552 220 L 564 76 L 464 170 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 196 L 544 120 L 486 172 Z" fill="#ffffff" ${THIN}/>

      <!-- Chilli's Graceful Rounded-Rectangle Body -->
      <rect x="322" y="168" width="244" height="450" rx="80" fill="#ffffff" ${LINE}/>

      <!-- Tummy Patch -->
      <ellipse cx="444" cy="522" rx="70" ry="78" fill="#ffffff" ${THIN}/>

      <!-- Chilli's Warm Heeler Eye Patches -->
      <path d="M 324 240 C 324 198 358 172 402 172 L 424 172 L 424 316 L 324 316 Z" fill="#ffffff" ${THIN}/>
      <path d="M 564 240 C 564 198 530 172 486 172 L 464 172 L 464 316 L 564 316 Z" fill="#ffffff" ${THIN}/>

      <!-- Sweet Eyebrows -->
      <rect x="356" y="198" width="52" height="22" rx="11" fill="#ffffff" ${THIN}/>
      <rect x="480" y="198" width="52" height="22" rx="11" fill="#ffffff" ${THIN}/>

      <!-- Big Warm Eyes with Lashes -->
      <ellipse cx="404" cy="278" rx="32" ry="40" fill="#ffffff" ${THIN}/>
      <ellipse cx="484" cy="278" rx="32" ry="40" fill="#ffffff" ${THIN}/>
      <ellipse cx="410" cy="280" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="404" cy="272" r="5" fill="#ffffff"/>
      <ellipse cx="478" cy="280" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="472" cy="272" r="5" fill="#ffffff"/>
      <path d="M 372 254 L 358 242 M 516 254 L 530 242" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Smooth Muzzle, Nose & Warm Smile -->
      <path d="M 328 332 Q 444 298 560 332 L 560 374 C 560 412 514 424 444 424 C 374 424 328 412 328 374 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="444" cy="332" rx="34" ry="23" fill="#ffffff" ${LINE}/>
      <path d="M 398 378 Q 444 410 490 378" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Cute Heart Cheeks (Colorable!) -->
      <path d="M 342 368 C 342 356 358 354 362 364 C 366 354 382 356 382 368 C 382 380 362 394 362 394 C 362 394 342 380 342 368 Z" fill="#ffffff" ${THIN}/>
      <path d="M 506 368 C 506 356 522 354 526 364 C 530 354 546 356 546 368 C 546 380 526 394 526 394 C 526 394 506 380 506 368 Z" fill="#ffffff" ${THIN}/>

      <!-- Right Arm Holding Birthday Cupcake Tray -->
      <path d="M 556 448 C 606 462 652 496 688 518 C 710 530 698 566 668 558 C 626 546 588 524 552 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Festive Birthday Cupcake on Plate -->
      <ellipse cx="748" cy="528" rx="112" ry="28" fill="#ffffff" ${LINE}/>
      <!-- Striped Wrapper -->
      <path d="M 674 426 L 822 426 L 802 522 L 694 522 Z" fill="#ffffff" ${LINE}/>
      <path d="M 718 426 L 726 522" fill="none" ${THIN}/>
      <path d="M 750 426 L 750 522" fill="none" ${THIN}/>
      <path d="M 782 426 L 774 522" fill="none" ${THIN}/>
      <!-- Swirly Frosting Layers -->
      <path d="M 656 428 C 646 388 684 368 748 368 C 812 368 850 388 840 428 C 824 440 792 430 748 438 C 704 430 672 440 656 428 Z" fill="#ffffff" ${LINE}/>
      <path d="M 684 374 C 680 338 712 318 748 318 C 784 318 816 338 812 374 Z" fill="#ffffff" ${LINE}/>
      <!-- Birthday Candle & Flame -->
      <rect x="734" y="252" width="28" height="70" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 734 278 L 762 270 M 734 302 L 762 294" fill="none" ${THIN}/>
      <path d="M 748 194 C 770 218 770 246 748 252 C 726 246 726 218 748 194 Z" fill="#ffffff" ${LINE}/>

      <!-- Garden Flowers -->
      <g>
        <circle cx="130" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="170" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="672" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="720" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="696" r="16" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="830" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="870" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="850" cy="672" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="850" cy="720" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="850" cy="696" r="16" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 5. Keepy Uppy Balloon
  {
    id: 'bluey-keepy-uppy',
    theme: 'bluey',
    title: 'Keepy Uppy Balloon',
    emoji: '🎈',
    accent: '#ffd0d8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 96 190 C 74 190 66 158 88 144 C 86 112 128 96 158 114 C 180 90 232 100 238 134 C 266 138 276 174 254 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 190 C 716 190 708 158 730 144 C 728 112 770 96 800 114 C 822 90 874 100 880 134 C 908 138 918 174 896 190 Z" fill="#ffffff" ${LINE}/>

      <!-- Sunny Backyard Grass -->
      <path d="M -10 676 Q 260 634 500 664 Q 760 694 1010 652 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- GIANT FLOATING SHINY BALLOON! -->
      <path d="M 500 326 Q 480 370 510 402 Q 534 428 498 468" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <polygon points="484,332 516,332 500,308" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="192" rx="108" ry="126" fill="#ffffff" ${LINE}/>
      <!-- Shiny Balloon Highlight Patch -->
      <path d="M 432 146 C 434 114 458 92 484 94 C 492 104 484 120 468 134 C 454 146 444 166 436 172 C 428 168 430 156 432 146 Z" fill="#ffffff" ${THIN}/>

      <!-- Sparkle Pop Stars Around Balloon -->
      <path d="M 332 184 L 342 208 L 366 214 L 342 222 L 332 246 L 322 222 L 298 214 L 322 208 Z" fill="#ffffff" ${THIN}/>
      <path d="M 672 192 L 682 216 L 706 222 L 682 230 L 672 254 L 662 230 L 638 222 L 662 216 Z" fill="#ffffff" ${THIN}/>

      <!-- BLUEY JUMPING ON THE LEFT! -->
      <g transform="translate(278 490) rotate(12)">
        <!-- Wagging Tail -->
        <path d="M -84 68 C -144 82 -178 48 -164 14 C -154 -8 -124 0 -118 22 C -112 40 -100 50 -78 52 Z" fill="#ffffff" ${LINE}/>
        <!-- Jumping Legs -->
        <rect x="-64" y="102" width="48" height="86" rx="22" transform="rotate(14 -40 145)" fill="#ffffff" ${LINE}/>
        <rect x="20" y="96" width="48" height="86" rx="22" transform="rotate(-18 44 139)" fill="#ffffff" ${LINE}/>
        <!-- Raised Jumping Arms Reaching Up! -->
        <path d="M -72 -18 C -116 -66 -124 -128 -94 -146 C -72 -158 -52 -130 -60 -98 C -64 -74 -58 -48 -46 -32 Z" fill="#ffffff" ${LINE}/>
        <path d="M 72 -18 C 118 -68 128 -134 98 -150 C 74 -162 56 -130 64 -96 C 68 -72 60 -46 46 -32 Z" fill="#ffffff" ${LINE}/>
        <!-- Pointy Ears -->
        <path d="M -76 -116 L -84 -216 L -12 -148 Z" fill="#ffffff" ${LINE}/>
        <path d="M -64 -132 L -68 -188 L -28 -148 Z" fill="#ffffff" ${THIN}/>
        <path d="M 76 -116 L 84 -216 L 12 -148 Z" fill="#ffffff" ${LINE}/>
        <path d="M 64 -132 L 68 -188 L 28 -148 Z" fill="#ffffff" ${THIN}/>
        <!-- Body -->
        <rect x="-86" y="-148" width="172" height="278" rx="58" fill="#ffffff" ${LINE}/>
        <ellipse cx="0" cy="60" rx="50" ry="52" fill="#ffffff" ${THIN}/>
        <!-- Eye Patches -->
        <path d="M -84 -98 C -84 -128 -60 -144 -28 -144 L -14 -144 L -14 -46 L -84 -46 Z" fill="#ffffff" ${THIN}/>
        <path d="M 84 -98 C 84 -128 60 -144 28 -144 L 14 -144 L 14 -46 L 84 -46 Z" fill="#ffffff" ${THIN}/>
        <!-- Eyes Looking Up at Balloon! -->
        <ellipse cx="-26" cy="-76" rx="24" ry="30" fill="#ffffff" ${THIN}/>
        <ellipse cx="26" cy="-76" rx="24" ry="30" fill="#ffffff" ${THIN}/>
        <circle cx="-18" cy="-86" r="10" fill="#2b2236"/>
        <circle cx="32" cy="-86" r="10" fill="#2b2236"/>
        <!-- Snout, Nose & Big Excited Laugh -->
        <path d="M -80 -36 Q 0 -62 80 -36 L 80 -8 C 80 18 48 26 0 26 C -48 26 -80 18 -80 -8 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="0" cy="-36" rx="24" ry="17" fill="#ffffff" ${LINE}/>
        <path d="M -38 -8 Q 0 24 38 -8 Q 0 0 -38 -8 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- BINGO JUMPING ON THE RIGHT! -->
      <g transform="translate(728 518) rotate(-12)">
        <!-- Wagging Tail -->
        <path d="M 76 58 C 132 70 162 40 150 10 C 142 -10 114 -4 108 16 C 102 32 92 42 72 44 Z" fill="#ffffff" ${LINE}/>
        <!-- Jumping Legs -->
        <rect x="-56" y="88" width="44" height="78" rx="20" transform="rotate(18 -34 127)" fill="#ffffff" ${LINE}/>
        <rect x="14" y="92" width="44" height="78" rx="20" transform="rotate(-14 36 131)" fill="#ffffff" ${LINE}/>
        <!-- Raised Arms Reaching Up! -->
        <path d="M -64 -16 C -106 -64 -116 -124 -88 -140 C -66 -152 -48 -124 -54 -92 C -58 -68 -52 -44 -40 -28 Z" fill="#ffffff" ${LINE}/>
        <path d="M 64 -16 C 104 -60 112 -116 84 -132 C 62 -144 46 -116 54 -86 C 58 -64 52 -42 40 -28 Z" fill="#ffffff" ${LINE}/>
        <!-- Pointy Ears -->
        <path d="M -68 -104 L -74 -188 L -10 -132 Z" fill="#ffffff" ${LINE}/>
        <path d="M -56 -118 L -60 -164 L -24 -132 Z" fill="#ffffff" ${THIN}/>
        <path d="M 68 -104 L 74 -188 L 10 -132 Z" fill="#ffffff" ${LINE}/>
        <path d="M 56 -118 L 60 -164 L 24 -132 Z" fill="#ffffff" ${THIN}/>
        <!-- Body -->
        <rect x="-78" y="-132" width="156" height="248" rx="54" fill="#ffffff" ${LINE}/>
        <ellipse cx="0" cy="52" rx="44" ry="46" fill="#ffffff" ${THIN}/>
        <!-- Eye Patches -->
        <path d="M -76 -88 C -76 -114 -54 -128 -26 -128 L -12 -128 L -12 -40 L -76 -40 Z" fill="#ffffff" ${THIN}/>
        <path d="M 76 -88 C 76 -114 54 -128 26 -128 L 12 -128 L 12 -40 L 76 -40 Z" fill="#ffffff" ${THIN}/>
        <!-- Eyes Looking Up at Balloon! -->
        <ellipse cx="-24" cy="-68" rx="22" ry="28" fill="#ffffff" ${THIN}/>
        <ellipse cx="24" cy="-68" rx="22" ry="28" fill="#ffffff" ${THIN}/>
        <circle cx="-30" cy="-78" r="9" fill="#2b2236"/>
        <circle cx="18" cy="-78" r="9" fill="#2b2236"/>
        <!-- Snout, Nose & Joyful Laugh -->
        <path d="M -72 -32 Q 0 -56 72 -32 L 72 -6 C 72 16 44 24 0 24 C -44 24 -72 16 -72 -6 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="0" cy="-32" rx="22" ry="15" fill="#ffffff" ${LINE}/>
        <path d="M -34 -6 Q 0 22 34 -6 Q 0 2 -34 -6 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Cute Grass Flowers Below -->
      <g>
        <circle cx="482" cy="726" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="518" cy="726" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="500" cy="706" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="500" cy="746" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="500" cy="726" r="14" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 6. Grannies Rita & Janet
  {
    id: 'bluey-grannies',
    theme: 'bluey',
    title: 'Grannies Rita & Janet',
    emoji: '👵',
    accent: '#f4d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sparkles -->
      <path d="M 140 132 L 152 162 L 184 166 L 160 188 L 166 220 L 140 202 L 114 220 L 120 188 L 96 166 L 128 162 Z" fill="#ffffff" ${THIN}/>
      <path d="M 862 128 L 874 158 L 906 162 L 882 184 L 888 216 L 862 198 L 836 216 L 842 184 L 818 162 L 850 158 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy Living Room Oval Rug -->
      <ellipse cx="500" cy="676" rx="420" ry="86" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="676" rx="354" ry="56" fill="#ffffff" ${THIN}/>

      <!-- === GRANNY JANET (LEFT) === -->
      <!-- Feet -->
      <rect x="246" y="608" width="52" height="78" rx="24" fill="#ffffff" ${LINE}/>
      <rect x="336" y="608" width="52" height="78" rx="24" fill="#ffffff" ${LINE}/>
      <!-- Waving Paw -->
      <path d="M 192 478 C 136 450 96 398 106 352 C 114 320 152 322 162 354 C 170 382 182 414 216 436 Z" fill="#ffffff" ${LINE}/>
      <!-- Draped Granny Blanket / Shawl Body (Polka Dots!) -->
      <path d="M 186 296 C 186 190 250 144 318 144 C 386 144 450 190 450 296 L 468 618 Q 318 648 168 618 Z" fill="#ffffff" ${LINE}/>
      <!-- Fun Polka Dots on Janet's Blanket -->
      <circle cx="222" cy="486" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="316" cy="540" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="408" cy="494" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="244" cy="576" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="394" cy="582" r="20" fill="#ffffff" ${THIN}/>
      <!-- Headscarf Face Opening -->
      <ellipse cx="318" cy="316" rx="94" ry="108" fill="#ffffff" ${LINE}/>
      <!-- Scarf Knot Under Chin -->
      <path d="M 278 418 L 318 446 L 266 472 Z" fill="#ffffff" ${THIN}/>
      <path d="M 358 418 L 318 446 L 370 472 Z" fill="#ffffff" ${THIN}/>
      <circle cx="318" cy="436" r="18" fill="#ffffff" ${THIN}/>
      <!-- Snout & Cheeky Granny Smile -->
      <path d="M 244 342 Q 318 318 392 342 L 392 372 C 392 400 360 412 318 412 C 276 412 244 400 244 372 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="318" cy="342" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      <path d="M 280 374 Q 318 400 356 374" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <!-- Oversized Round Granny Spectacles (Janet) -->
      <circle cx="272" cy="296" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="272" cy="296" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="364" cy="296" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="364" cy="296" r="28" fill="#ffffff" ${THIN}/>
      <path d="M 316 296 L 320 296" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <circle cx="276" cy="296" r="11" fill="#2b2236"/>
      <circle cx="272" cy="291" r="4" fill="#ffffff"/>
      <circle cx="360" cy="296" r="11" fill="#2b2236"/>
      <circle cx="356" cy="291" r="4" fill="#ffffff"/>

      <!-- === GRANNY RITA (RIGHT, HOLDING BEANS!) === -->
      <!-- Feet -->
      <rect x="614" y="618" width="48" height="70" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="698" y="618" width="48" height="70" rx="22" fill="#ffffff" ${LINE}/>
      <!-- Draped Granny Blanket / Shawl Body (Striped Hem!) -->
      <path d="M 556 332 C 556 232 616 188 680 188 C 744 188 804 232 804 332 L 820 626 Q 680 654 540 626 Z" fill="#ffffff" ${LINE}/>
      <!-- Patterned Stripe Band on Rita's Blanket -->
      <path d="M 544 556 Q 680 578 816 556 L 820 626 Q 680 654 540 626 Z" fill="#ffffff" ${THIN}/>
      <circle cx="604" cy="512" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="680" cy="520" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="756" cy="512" r="18" fill="#ffffff" ${THIN}/>
      <!-- Headscarf Face Opening -->
      <ellipse cx="680" cy="348" rx="86" ry="98" fill="#ffffff" ${LINE}/>
      <!-- Scarf Knot Under Chin -->
      <path d="M 644 440 L 680 466 L 634 488 Z" fill="#ffffff" ${THIN}/>
      <path d="M 716 440 L 680 466 L 726 488 Z" fill="#ffffff" ${THIN}/>
      <circle cx="680" cy="456" r="16" fill="#ffffff" ${THIN}/>
      <!-- Snout & Happy Silly Smile -->
      <path d="M 614 372 Q 680 350 746 372 L 746 398 C 746 424 716 434 680 434 C 644 434 614 424 614 398 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="680" cy="372" rx="24" ry="16" fill="#ffffff" ${LINE}/>
      <path d="M 646 402 Q 680 424 714 402" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <!-- Oversized Round Granny Spectacles (Rita) -->
      <circle cx="638" cy="330" r="40" fill="#ffffff" ${LINE}/>
      <circle cx="638" cy="330" r="25" fill="#ffffff" ${THIN}/>
      <circle cx="722" cy="330" r="40" fill="#ffffff" ${LINE}/>
      <circle cx="722" cy="330" r="25" fill="#ffffff" ${THIN}/>
      <circle cx="642" cy="330" r="10" fill="#2b2236"/>
      <circle cx="638" cy="325" r="4" fill="#ffffff"/>
      <circle cx="718" cy="330" r="10" fill="#2b2236"/>
      <circle cx="714" cy="325" r="4" fill="#ffffff"/>

      <!-- Rita's Arm Holding Can of Baked Beans! -->
      <path d="M 792 486 C 830 472 862 442 872 414 C 882 388 914 402 904 434 C 890 480 848 520 798 532 Z" fill="#ffffff" ${LINE}/>
      <!-- Giant Can of Baked Beans -->
      <rect x="814" y="294" width="102" height="126" rx="14" fill="#ffffff" ${LINE}/>
      <ellipse cx="865" cy="296" rx="51" ry="18" fill="#ffffff" ${LINE}/>
      <rect x="814" y="330" width="102" height="62" fill="#ffffff" ${THIN}/>
      <!-- Cute Bean Shapes on Label -->
      <ellipse cx="848" cy="360" rx="14" ry="10" transform="rotate(-20 848 360)" fill="#ffffff" ${THIN}/>
      <ellipse cx="882" cy="364" rx="14" ry="10" transform="rotate(20 882 364)" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  // 7. Muffin with Cone
  {
    id: 'bluey-muffin',
    theme: 'bluey',
    title: 'Muffin with Cone',
    emoji: '🧁',
    accent: '#e0d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Comic Sparkles & Stars -->
      <path d="M 148 156 L 164 196 L 206 202 L 174 230 L 182 272 L 148 250 L 114 272 L 122 230 L 90 202 L 132 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 156 L 868 196 L 910 202 L 878 230 L 886 272 L 852 250 L 818 272 L 826 230 L 794 202 L 836 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 168 468 L 178 494 L 204 500 L 178 508 L 168 534 L 158 508 L 132 500 L 158 494 Z" fill="#ffffff" ${THIN}/>
      <path d="M 832 468 L 842 494 L 868 500 L 842 508 L 832 534 L 822 508 L 796 500 L 822 494 Z" fill="#ffffff" ${THIN}/>

      <!-- Bouncy Ground Pad -->
      <ellipse cx="500" cy="708" rx="340" ry="54" fill="#ffffff" ${LINE}/>

      <!-- Muffin's Fluffy Tail -->
      <path d="M 612 600 C 678 588 726 534 714 486 C 706 456 668 456 656 482 C 646 504 636 538 604 554 Z" fill="#ffffff" ${LINE}/>

      <!-- Stubby Energetic Legs -->
      <rect x="412" y="612" width="60" height="98" rx="26" fill="#ffffff" ${LINE}/>
      <rect x="528" y="612" width="60" height="98" rx="26" fill="#ffffff" ${LINE}/>

      <!-- Stubby Energetic Arms Thrown Up! -->
      <path d="M 380 518 C 314 500 264 452 276 410 C 286 382 324 384 336 414 C 346 440 360 462 394 474 Z" fill="#ffffff" ${LINE}/>
      <path d="M 620 518 C 686 500 736 452 724 410 C 714 382 676 384 664 414 C 654 440 640 462 606 474 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Rim of Giant Plastic Cone! -->
      <path d="M 272 288 C 272 214 728 214 728 288 L 622 486 Q 500 520 378 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Cone Panel Seams -->
      <path d="M 360 242 L 420 494" fill="none" ${THIN}/>
      <path d="M 640 242 L 580 494" fill="none" ${THIN}/>

      <!-- Muffin's Lower Plump Body & Spots -->
      <path d="M 384 468 L 616 468 L 616 576 C 616 626 566 648 500 648 C 434 648 384 626 384 576 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="446" cy="560" rx="34" ry="30" fill="#ffffff" ${THIN}/>
      <ellipse cx="566" cy="580" rx="28" ry="26" fill="#ffffff" ${THIN}/>

      <!-- Muffin's Pointy Ears Peeking Out of Cone -->
      <path d="M 386 248 L 368 122 L 462 204 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 224 L 392 156 L 442 204 Z" fill="#ffffff" ${THIN}/>
      <path d="M 614 248 L 632 122 L 538 204 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 224 L 608 156 L 558 204 Z" fill="#ffffff" ${THIN}/>

      <!-- Princess Crown Perched Between Ears! -->
      <path d="M 434 202 L 420 124 L 466 158 L 500 96 L 534 158 L 580 124 L 566 202 Q 500 218 434 202 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="166" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="456" cy="176" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="544" cy="176" r="10" fill="#ffffff" ${THIN}/>

      <!-- Muffin's Fluffy Head Inside the Cone! -->
      <path d="M 384 268 C 384 216 428 196 500 196 C 572 196 616 216 616 268 L 622 362 C 622 414 576 446 500 446 C 424 446 378 414 378 362 Z" fill="#ffffff" ${LINE}/>

      <!-- Muffin's Iconic Spots on Face -->
      <path d="M 384 268 C 384 228 414 204 456 204 L 474 204 L 474 330 L 380 330 Z" fill="#ffffff" ${THIN}/>
      <path d="M 616 268 C 616 228 586 204 544 204 L 526 204 L 526 330 L 620 330 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Wide Excited Eyes -->
      <ellipse cx="458" cy="296" rx="34" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="542" cy="296" rx="34" ry="42" fill="#ffffff" ${THIN}/>
      <circle cx="464" cy="298" r="15" fill="#2b2236"/>
      <circle cx="458" cy="290" r="5" fill="#ffffff"/>
      <circle cx="536" cy="298" r="15" fill="#2b2236"/>
      <circle cx="530" cy="290" r="5" fill="#ffffff"/>

      <!-- Snout, Nose & Big Cheeky Open Grin! -->
      <path d="M 390 354 Q 500 322 610 354 L 610 388 C 610 424 568 438 500 438 C 432 438 390 424 390 388 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="354" rx="32" ry="22" fill="#ffffff" ${LINE}/>
      <path d="M 442 388 Q 500 434 558 388 Q 500 398 442 388 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Collar Lip of Plastic Cone Wrapping Under Chin! -->
      <path d="M 272 288 C 318 424 410 492 500 492 C 590 492 682 424 728 288 L 698 352 C 656 462 580 524 500 524 C 420 524 344 462 302 352 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 8. Baby Socks
  {
    id: 'bluey-socks',
    theme: 'bluey',
    title: 'Baby Socks',
    emoji: '🐾',
    accent: '#d4e2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Stars -->
      <path d="M 156 176 C 156 146 196 142 206 168 C 216 142 256 146 256 176 C 256 210 206 244 206 244 C 206 244 156 210 156 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 812 162 L 826 198 L 866 204 L 836 230 L 844 270 L 812 248 L 780 270 L 788 230 L 758 204 L 798 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 730 296 C 730 278 754 276 760 292 C 766 276 790 278 790 296 C 790 318 760 338 760 338 C 760 338 730 318 730 296 Z" fill="#ffffff" ${THIN}/>

      <!-- Soft Play Blanket / Meadow -->
      <path d="M -10 644 Q 260 606 500 632 Q 760 658 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Puppy Tail Wagging High! -->
      <path d="M 678 474 C 742 454 786 398 768 358 C 756 332 722 338 716 364 C 710 388 702 418 666 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 716 364 C 722 338 756 332 768 358 C 774 374 770 390 760 404 L 716 394 C 714 382 714 372 716 364 Z" fill="#ffffff" ${THIN}/>

      <!-- Back-Far & Front-Far Legs with Cute Sock Cuffs! -->
      <rect x="614" y="544" width="60" height="128" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 614 614 L 674 614 L 674 644 C 674 660 660 672 644 672 C 628 672 614 660 614 644 Z" fill="#ffffff" ${THIN}/>

      <rect x="442" y="546" width="60" height="128" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 442 616 L 502 616 L 502 646 C 502 662 488 674 472 674 C 456 674 442 662 442 646 Z" fill="#ffffff" ${THIN}/>

      <!-- Plump Puppy Body on All Fours -->
      <rect x="380" y="426" width="322" height="170" rx="80" fill="#ffffff" ${LINE}/>
      <!-- Cute Back Spot -->
      <ellipse cx="584" cy="480" rx="54" ry="38" fill="#ffffff" ${THIN}/>

      <!-- Near Back & Front Legs with Cute Sock Cuffs! -->
      <rect x="546" y="556" width="64" height="132" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 546 626 L 610 626 L 610 660 C 610 676 596 688 578 688 C 560 688 546 676 546 660 Z" fill="#ffffff" ${THIN}/>

      <rect x="372" y="556" width="64" height="132" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 372 626 L 436 626 L 436 660 C 436 676 422 688 404 688 C 386 688 372 676 372 660 Z" fill="#ffffff" ${THIN}/>

      <!-- Baby Socks' Big Cute Pointy Ears -->
      <path d="M 342 308 L 324 176 L 424 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 356 286 L 346 214 L 402 258 Z" fill="#ffffff" ${THIN}/>
      <path d="M 536 308 L 554 176 L 454 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 522 286 L 532 214 L 476 258 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Adorable Baby Puppy Head -->
      <rect x="326" y="252" width="226" height="222" rx="76" fill="#ffffff" ${LINE}/>

      <!-- Cute Heeler Eye Patches -->
      <path d="M 328 318 C 328 280 356 256 396 256 L 418 256 L 418 376 L 328 376 Z" fill="#ffffff" ${THIN}/>
      <path d="M 550 318 C 550 280 522 256 482 256 L 460 256 L 460 376 L 550 376 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Innocent Baby Eyes -->
      <ellipse cx="400" cy="342" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="478" cy="342" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <circle cx="394" cy="346" r="15" fill="#2b2236"/>
      <circle cx="388" cy="338" r="5" fill="#ffffff"/>
      <circle cx="472" cy="346" r="15" fill="#2b2236"/>
      <circle cx="466" cy="338" r="5" fill="#ffffff"/>

      <!-- Cute Snout & Dark Puppy Nose -->
      <path d="M 332 396 Q 439 364 546 396 L 546 432 C 546 462 504 474 439 474 C 374 474 332 462 332 432 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="439" cy="396" rx="28" ry="20" fill="#ffffff" ${LINE}/>

      <!-- Big Chunky Toy Bone Held Right in Socks' Mouth! -->
      <path d="M 218 468 C 194 468 184 440 202 424 C 184 408 194 380 218 380 C 242 380 252 398 254 410 L 396 410 C 398 398 408 380 432 380 C 456 380 466 408 448 424 C 466 440 456 468 432 468 C 408 468 398 450 396 438 L 254 438 C 252 450 242 468 218 468 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Ribbed Stripes on Toy Bone -->
      <path d="M 294 410 L 294 438 M 356 410 L 356 438" fill="none" ${THIN}/>
    </svg>`
  },

  // 9. The Heeler House
  {
    id: 'bluey-heeler-house',
    theme: 'bluey',
    title: 'The Heeler House',
    emoji: '🏡',
    accent: '#ffe4cc',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Big Cheerful Sun & Rays -->
      <circle cx="142" cy="126" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 142 48 L 154 66 L 130 66 Z" fill="#ffffff" ${THIN}/>
      <path d="M 142 204 L 154 186 L 130 186 Z" fill="#ffffff" ${THIN}/>
      <path d="M 64 126 L 82 114 L 82 138 Z" fill="#ffffff" ${THIN}/>
      <path d="M 220 126 L 202 114 L 202 138 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 70 L 106 76 L 92 92 Z" fill="#ffffff" ${THIN}/>
      <path d="M 198 70 L 192 92 L 178 76 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 262 178 C 242 178 236 150 256 138 C 256 108 294 94 322 112 C 344 90 394 100 398 130 C 424 134 432 168 410 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 678 164 C 658 164 652 136 672 124 C 672 94 710 80 738 98 C 760 76 810 86 814 116 C 840 120 848 154 826 164 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Sunny Hilltop -->
      <path d="M -10 618 Q 250 520 500 540 Q 750 560 1010 618 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Winding Garden Path -->
      <path d="M 418 606 C 412 666 370 730 330 810 L 584 810 C 556 730 518 666 512 606 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Poinciana Tree on the Right! -->
      <path d="M 822 578 L 832 396 L 878 396 L 892 586 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 412 C 702 412 688 356 724 334 C 718 282 778 250 826 276 C 864 242 938 266 938 320 C 974 334 970 402 924 412 Z" fill="#ffffff" ${LINE}/>
      <!-- Big Tree Blossoms -->
      <circle cx="776" cy="342" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="848" cy="316" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="902" cy="364" r="20" fill="#ffffff" ${THIN}/>

      <!-- Cute Bush on the Left -->
      <path d="M 74 600 C 56 600 48 564 76 552 C 76 518 122 504 150 526 C 176 508 218 528 214 562 C 234 570 228 600 202 600 Z" fill="#ffffff" ${LINE}/>

      <!-- === THE HEELER HOUSE (Queenslander) === -->
      <!-- Chimney -->
      <rect x="614" y="216" width="52" height="96" rx="6" fill="#ffffff" ${LINE}/>
      <rect x="606" y="204" width="68" height="22" rx="6" fill="#ffffff" ${LINE}/>

      <!-- Main House Body & Under-House Stilts -->
      <rect x="196" y="360" width="538" height="206" fill="#ffffff" ${LINE}/>
      <rect x="218" y="566" width="494" height="46" fill="#ffffff" ${LINE}/>

      <!-- Wide Pitched Queenslander Roof & Central Gable -->
      <polygon points="146,370 278,242 652,242 784,370" fill="#ffffff" ${LINE}/>
      <polygon points="338,370 465,196 592,370" fill="#ffffff" ${LINE}/>
      <!-- Decorative Round Gable Window -->
      <circle cx="465" cy="298" r="32" fill="#ffffff" ${LINE}/>
      <path d="M 465 266 L 465 330 M 433 298 L 497 298" fill="none" ${THIN}/>

      <!-- Side Shuttered Windows -->
      <rect x="242" y="402" width="76" height="84" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 280 402 L 280 486 M 242 444 L 318 444" fill="none" ${THIN}/>
      <rect x="612" y="402" width="76" height="84" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 650 402 L 650 486 M 612 444 L 688 444" fill="none" ${THIN}/>

      <!-- Front Arched Double Door -->
      <path d="M 418 552 L 418 438 A 47 47 0 0 1 512 438 L 512 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 465 392 L 465 552" fill="none" ${THIN}/>
      <circle cx="448" cy="488" r="7" fill="#2b2236"/>
      <circle cx="482" cy="488" r="7" fill="#2b2236"/>

      <!-- Wrap-Around Veranda Porch Posts & Railings -->
      <rect x="196" y="494" width="188" height="62" fill="#ffffff" ${LINE}/>
      <path d="M 234 494 L 234 556 M 272 494 L 272 556 M 310 494 L 310 556 M 348 494 L 348 556" fill="none" ${THIN}/>
      <rect x="546" y="494" width="188" height="62" fill="#ffffff" ${LINE}/>
      <path d="M 584 494 L 584 556 M 622 494 L 622 556 M 660 494 L 660 556 M 698 494 L 698 556" fill="none" ${THIN}/>

      <!-- Porch Columns -->
      <rect x="188" y="370" width="24" height="196" fill="#ffffff" ${LINE}/>
      <rect x="372" y="370" width="24" height="196" fill="#ffffff" ${LINE}/>
      <rect x="534" y="370" width="24" height="196" fill="#ffffff" ${LINE}/>
      <rect x="718" y="370" width="24" height="196" fill="#ffffff" ${LINE}/>

      <!-- Iconic Arched Entryway Trim Over Steps -->
      <path d="M 396 420 Q 465 372 534 420 L 534 370 L 396 370 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Front Wooden Steps -->
      <rect x="394" y="556" width="142" height="24" rx="4" fill="#ffffff" ${LINE}/>
      <rect x="382" y="580" width="166" height="24" rx="4" fill="#ffffff" ${LINE}/>
      <rect x="370" y="604" width="190" height="26" rx="4" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 10. Chattermax Toy
  {
    id: 'bluey-chattermax',
    theme: 'bluey',
    title: 'Chattermax Toy',
    emoji: '🦉',
    accent: '#ffd4f0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Dancing Musical Notes & Sparkles! -->
      <!-- Left Music Note -->
      <path d="M 168 258 L 168 144 L 224 128 L 224 166 L 194 174 L 194 258 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="164" cy="264" rx="34" ry="24" transform="rotate(-18 164 264)" fill="#ffffff" ${LINE}/>

      <!-- Right Double Music Note -->
      <path d="M 792 246 L 792 138 L 888 122 L 888 228 L 864 228 L 864 156 L 816 164 L 816 246 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="784" cy="252" rx="30" ry="22" transform="rotate(-16 784 252)" fill="#ffffff" ${LINE}/>
      <ellipse cx="860" cy="236" rx="30" ry="22" transform="rotate(-16 860 236)" fill="#ffffff" ${LINE}/>

      <!-- Sparkle Stars -->
      <path d="M 156 544 L 168 574 L 198 580 L 168 588 L 156 618 L 144 588 L 114 580 L 144 574 Z" fill="#ffffff" ${THIN}/>
      <path d="M 850 530 L 862 560 L 892 566 L 862 574 L 850 604 L 838 574 L 808 566 L 838 560 Z" fill="#ffffff" ${THIN}/>

      <!-- Ground Stand Shadow Pad -->
      <ellipse cx="500" cy="708" rx="286" ry="48" fill="#ffffff" ${LINE}/>

      <!-- Wild Tufted Crest Feathers on Top! (5 Chunky Plumes) -->
      <path d="M 442 208 C 384 146 392 86 436 96 C 464 104 474 154 476 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 208 C 616 146 608 86 564 96 C 536 104 526 154 524 198 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 232 C 334 194 316 140 356 132 C 392 126 420 174 440 212 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 232 C 666 194 684 140 644 132 C 608 126 580 174 560 212 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 198 C 462 118 480 68 500 68 C 520 68 538 118 528 198 Z" fill="#ffffff" ${LINE}/>

      <!-- Flapping Polka-Dot Wings -->
      <path d="M 326 404 C 216 346 150 404 176 488 C 196 554 274 574 342 540 Z" fill="#ffffff" ${LINE}/>
      <circle cx="242" cy="434" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="290" cy="492" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="222" cy="500" r="18" fill="#ffffff" ${THIN}/>

      <path d="M 674 404 C 784 346 850 404 824 488 C 804 554 726 574 658 540 Z" fill="#ffffff" ${LINE}/>
      <circle cx="758" cy="434" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="710" cy="492" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="778" cy="500" r="18" fill="#ffffff" ${THIN}/>

      <!-- Big Cute 3-Toed Bird Toy Feet -->
      <path d="M 392 642 L 352 698 C 344 714 366 724 384 714 L 402 700 L 414 718 C 424 730 446 724 446 706 L 444 688 L 462 706 C 476 716 494 700 480 682 L 456 642 Z" fill="#ffffff" ${LINE}/>
      <path d="M 608 642 L 648 698 C 656 714 634 724 616 714 L 598 700 L 586 718 C 576 730 554 724 554 706 L 556 688 L 538 706 C 524 716 506 700 520 682 L 544 642 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Round Pear-Shaped Chattermax Body -->
      <path d="M 326 364 C 326 244 400 186 500 186 C 600 186 674 244 674 364 C 696 474 686 658 500 658 C 314 658 304 474 326 364 Z" fill="#ffffff" ${LINE}/>

      <!-- Layered Scalloped Belly Feather Bands -->
      <path d="M 378 518 Q 418 548 458 518 Q 500 552 542 518 Q 582 548 622 518 C 626 574 584 624 500 624 C 416 624 374 574 378 518 Z" fill="#ffffff" ${THIN}/>
      <path d="M 396 574 Q 448 606 500 574 Q 552 606 604 574 C 584 614 548 632 500 632 C 452 632 416 614 396 574 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT GOOGLY OWL EYES! -->
      <!-- Outer Colorful Eye Rings -->
      <circle cx="424" cy="348" r="76" fill="#ffffff" ${LINE}/>
      <circle cx="576" cy="348" r="76" fill="#ffffff" ${LINE}/>
      <!-- Big White Eye Sclera -->
      <circle cx="424" cy="348" r="54" fill="#ffffff" ${THIN}/>
      <circle cx="576" cy="348" r="54" fill="#ffffff" ${THIN}/>
      <!-- Wild Pupils (Slightly Googly!) -->
      <circle cx="436" cy="342" r="24" fill="#2b2236"/>
      <circle cx="426" cy="332" r="8" fill="#ffffff"/>
      <circle cx="566" cy="356" r="24" fill="#2b2236"/>
      <circle cx="556" cy="346" r="8" fill="#ffffff"/>

      <!-- Big Cute Diamond Open Beak -->
      <polygon points="500,398 548,434 500,452 452,434" fill="#ffffff" ${LINE}/>
      <polygon points="458,436 542,436 500,492" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 11. Silly Unicorse Puppet
  {
    id: 'bluey-unicorse',
    theme: 'bluey',
    title: 'Silly Unicorse Puppet',
    emoji: '🦄',
    accent: '#f0d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Stars & Comic Sparkles -->
      <path d="M 154 176 L 170 216 L 212 222 L 180 250 L 188 292 L 154 270 L 120 292 L 128 250 L 96 222 L 138 216 Z" fill="#ffffff" ${LINE}/>
      <path d="M 856 168 L 872 208 L 914 214 L 882 242 L 890 284 L 856 262 L 822 284 L 830 242 L 798 214 L 840 208 Z" fill="#ffffff" ${LINE}/>
      <path d="M 838 446 L 848 472 L 874 478 L 848 486 L 838 512 L 828 486 L 802 478 L 828 472 Z" fill="#ffffff" ${THIN}/>
      <path d="M 178 488 L 188 514 L 214 520 L 188 528 L 178 554 L 168 528 L 142 520 L 168 514 Z" fill="#ffffff" ${THIN}/>

      <!-- Puppet Stage Couch/Ledge at Bottom -->
      <path d="M -10 676 Q 500 644 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Wild Curly Mane (6 Big Bubbly Curls!) -->
      <circle cx="316" cy="242" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="272" cy="316" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="268" cy="404" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="288" cy="492" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="308" cy="576" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="366" cy="202" r="46" fill="#ffffff" ${LINE}/>

      <!-- Puppet Sleeve / Neck Rising From Bottom -->
      <path d="M 332 694 L 352 406 L 542 406 L 568 694 Z" fill="#ffffff" ${LINE}/>
      <!-- Fluffy Puppet Cuff Band at Base -->
      <path d="M 314 662 C 314 634 348 626 374 644 C 398 622 436 622 456 644 C 482 622 520 622 540 644 C 566 626 594 636 592 666 L 586 714 Q 450 732 318 714 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointy Fuzzy Ears -->
      <path d="M 398 232 L 352 124 L 464 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 406 212 L 378 152 L 442 196 Z" fill="#ffffff" ${THIN}/>
      <path d="M 476 212 L 502 114 L 548 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 494 202 L 508 144 L 534 204 Z" fill="#ffffff" ${THIN}/>

      <!-- BIG SPIRAL UNICORN HORN! -->
      <path d="M 526 232 L 664 76 L 584 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 196 L 604 218" fill="none" ${THIN}/>
      <path d="M 588 160 L 626 178" fill="none" ${THIN}/>
      <path d="M 620 124 L 644 136" fill="none" ${THIN}/>

      <!-- Unicorse Head & Long Cheeky Snout! -->
      <path d="M 358 318 C 358 228 424 190 508 198 C 568 204 596 254 614 294 C 662 290 736 306 756 354 C 774 398 742 434 694 438 L 570 432 C 564 466 618 480 698 476 C 740 474 754 516 716 544 C 668 580 546 576 456 540 C 392 514 358 434 358 318 Z" fill="#ffffff" ${LINE}/>

      <!-- Silly Open Mouth Interior, Goofy Square Teeth & Sticking-Out Tongue! -->
      <path d="M 546 432 L 716 436 C 722 468 708 492 678 498 C 618 510 554 488 546 432 Z" fill="#ffffff" ${THIN}/>
      <!-- Big Goofy Square Teeth -->
      <rect x="614" y="432" width="34" height="32" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="652" y="434" width="34" height="30" rx="6" fill="#ffffff" ${THIN}/>
      <!-- Silly Wavy Tongue -->
      <path d="M 608 482 C 626 462 666 466 680 488 C 696 512 672 544 644 532 C 620 522 606 502 608 482 Z" fill="#ffffff" ${LINE}/>

      <!-- Snout Nostril -->
      <ellipse cx="708" cy="356" rx="12" ry="16" transform="rotate(-15 708 356)" fill="#2b2236"/>

      <!-- Wild Cheeky Googly Eyes & Dramatic Eyebrows! -->
      <ellipse cx="476" cy="308" rx="34" ry="44" fill="#ffffff" ${LINE}/>
      <ellipse cx="554" cy="306" rx="36" ry="46" fill="#ffffff" ${LINE}/>
      <circle cx="486" cy="312" r="15" fill="#2b2236"/>
      <circle cx="480" cy="304" r="5" fill="#ffffff"/>
      <circle cx="564" cy="300" r="16" fill="#2b2236"/>
      <circle cx="558" cy="292" r="5" fill="#ffffff"/>
      <!-- Dramatic Cheeky Eyebrows -->
      <path d="M 432 252 L 504 268 L 496 290 L 424 274 Z" fill="#ffffff" ${THIN}/>
      <path d="M 526 254 L 594 236 L 600 258 L 532 276 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  // 12. Chloe the Dalmatian
  {
    id: 'bluey-chloe',
    theme: 'bluey',
    title: 'Chloe the Dalmatian',
    emoji: '🤍',
    accent: '#e6e8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts -->
      <path d="M 134 196 C 134 168 172 164 182 190 C 192 164 230 168 230 196 C 230 228 182 260 182 260 C 182 260 134 228 134 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 176 C 786 148 824 144 834 170 C 844 144 882 148 882 176 C 882 208 834 240 834 240 C 834 240 786 208 786 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 756 322 C 756 306 778 304 784 318 C 790 304 812 306 812 322 C 812 340 784 358 784 358 C 784 358 756 340 756 322 Z" fill="#ffffff" ${THIN}/>

      <!-- Sunny Meadow Grass -->
      <path d="M -10 644 Q 260 606 500 634 Q 760 662 1010 620 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Dalmatian Spotted Tail -->
      <path d="M 358 552 C 282 544 234 494 246 446 C 254 416 290 416 302 444 C 314 472 330 498 368 510 Z" fill="#ffffff" ${LINE}/>
      <circle cx="278" cy="462" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="312" cy="512" r="14" fill="#ffffff" ${THIN}/>

      <!-- Legs -->
      <rect x="394" y="596" width="64" height="118" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="424" cy="656" r="14" fill="#ffffff" ${THIN}/>
      <rect x="510" y="596" width="64" height="118" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="542" cy="668" r="14" fill="#ffffff" ${THIN}/>

      <!-- Chloe's Rounded-Rectangle Dalmatian Body/Head -->
      <rect x="364" y="186" width="240" height="436" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Fun-to-Color Round Dalmatian Spots on Body & Forehead! -->
      <circle cx="420" cy="236" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="558" cy="244" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="496" cy="216" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="408" cy="488" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="468" cy="558" r="26" fill="#ffffff" ${THIN}/>
      <circle cx="556" cy="574" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="402" cy="578" r="18" fill="#ffffff" ${THIN}/>

      <!-- Signature Long Floppy Dalmatian Ears with Spots! -->
      <path d="M 374 218 C 314 216 284 282 292 368 C 296 408 334 416 354 388 C 372 362 376 312 376 266 Z" fill="#ffffff" ${LINE}/>
      <circle cx="332" cy="296" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="326" cy="360" r="16" fill="#ffffff" ${THIN}/>

      <path d="M 594 218 C 654 216 684 282 676 368 C 672 408 634 416 614 388 C 596 362 592 312 592 266 Z" fill="#ffffff" ${LINE}/>
      <circle cx="636" cy="296" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="642" cy="360" r="16" fill="#ffffff" ${THIN}/>

      <!-- Big Friendly Eyes with Cute Lashes -->
      <ellipse cx="446" cy="306" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="522" cy="306" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="452" cy="308" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="446" cy="300" r="5" fill="#ffffff"/>
      <ellipse cx="516" cy="308" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="510" cy="300" r="5" fill="#ffffff"/>
      <path d="M 416 286 L 402 274 M 552 286 L 566 274" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Cute Snout, Nose & Sweet Smile -->
      <path d="M 382 360 Q 484 328 586 360 L 586 394 C 586 428 544 440 484 440 C 424 440 382 428 382 394 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="484" cy="360" rx="30" ry="20" fill="#ffffff" ${LINE}/>
      <path d="M 440 398 Q 484 426 528 398" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Open Storybook Held in Chloe's Paws! -->
      <!-- Left & Right Pages -->
      <path d="M 520 448 Q 584 424 646 456 L 646 574 Q 584 548 520 572 Z" fill="#ffffff" ${LINE}/>
      <path d="M 646 456 Q 708 424 772 448 L 772 572 Q 708 548 646 574 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Star & Heart Drawings Inside Book -->
      <path d="M 582 476 L 590 494 L 610 496 L 594 508 L 598 528 L 582 518 L 566 528 L 570 508 L 554 496 L 574 494 Z" fill="#ffffff" ${THIN}/>
      <path d="M 684 492 C 684 478 704 476 710 488 C 716 476 736 478 736 492 C 736 510 710 526 710 526 C 710 526 684 510 684 492 Z" fill="#ffffff" ${THIN}/>
      <!-- Bookmark Ribbon -->
      <path d="M 636 568 L 656 568 L 656 616 L 646 602 L 636 616 Z" fill="#ffffff" ${THIN}/>

      <!-- Chloe's Paws Holding the Storybook -->
      <path d="M 380 460 C 424 468 486 484 532 500 C 550 506 544 544 518 540 C 468 532 414 518 378 504 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="764" cy="516" rx="30" ry="24" fill="#ffffff" ${LINE}/>

      <!-- Meadow Flower -->
      <g>
        <circle cx="152" cy="702" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="702" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="678" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="726" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="702" r="16" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 13. Mackenzie Border Collie
  {
    id: 'bluey-mackenzie',
    theme: 'bluey',
    title: 'Mackenzie Border Collie',
    emoji: '🖤',
    accent: '#d8e4f0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 102 184 C 80 184 72 152 94 138 C 92 106 134 90 164 108 C 186 84 238 94 244 128 C 272 132 282 168 260 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 744 176 C 722 176 714 144 736 130 C 734 98 776 82 806 100 C 828 76 880 86 886 120 C 914 124 924 160 902 176 Z" fill="#ffffff" ${LINE}/>

      <!-- Park Rolling Grass -->
      <path d="M -10 644 Q 250 596 500 628 Q 760 660 1010 612 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Park Log to Jump Over! -->
      <path d="M 272 586 L 712 586 C 742 586 756 618 756 644 C 756 670 742 702 712 702 L 272 702 C 242 702 228 670 228 644 C 228 618 242 586 272 586 Z" fill="#ffffff" ${LINE}/>
      <!-- Cut Log Wood-Grain End Rings -->
      <ellipse cx="712" cy="644" rx="44" ry="58" fill="#ffffff" ${LINE}/>
      <ellipse cx="712" cy="644" rx="22" ry="30" fill="#ffffff" ${THIN}/>
      <!-- Bark Stripe & Cute Mushroom Beside Log -->
      <path d="M 332 622 L 456 622 M 486 664 L 614 664 M 310 668 L 386 668" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <rect x="782" y="650" width="28" height="44" rx="8" fill="#ffffff" ${THIN}/>
      <path d="M 754 656 C 754 616 838 616 838 656 Z" fill="#ffffff" ${LINE}/>

      <!-- === MACKENZIE LEAPING OVER THE LOG! === -->
      <g transform="translate(500 356) rotate(-14)">
        <!-- Big Fluffy Border Collie Tail Streaming Behind! -->
        <path d="M -108 54 C -196 68 -254 22 -246 -32 C -240 -66 -194 -64 -180 -32 C -166 -4 -144 12 -102 18 Z" fill="#ffffff" ${LINE}/>
        <path d="M -246 -32 C -240 -66 -194 -64 -180 -32 C -174 -18 -172 -2 -176 14 L -232 22 C -244 8 -248 -14 -246 -32 Z" fill="#ffffff" ${THIN}/>

        <!-- Leaping Tucked Legs -->
        <rect x="-86" y="100" width="54" height="96" rx="26" transform="rotate(34 -59 148)" fill="#ffffff" ${LINE}/>
        <rect x="28" y="96" width="54" height="96" rx="26" transform="rotate(-34 55 144)" fill="#ffffff" ${LINE}/>

        <!-- Playful Outstretched Arms -->
        <path d="M -94 -8 C -156 -22 -184 -68 -164 -96 C -146 -118 -116 -100 -114 -70 C -112 -48 -102 -36 -82 -28 Z" fill="#ffffff" ${LINE}/>
        <path d="M 94 -8 C 156 -22 184 -68 164 -96 C 146 -118 116 -100 114 -70 C 112 -48 102 -36 82 -28 Z" fill="#ffffff" ${LINE}/>

        <!-- SIGNATURE EARS: Left Ear Pointy, Right Ear Floppy Bent! -->
        <!-- Left Pointy Ear -->
        <path d="M -88 -126 L -104 -244 L -18 -162 Z" fill="#ffffff" ${LINE}/>
        <path d="M -76 -144 L -86 -208 L -38 -162 Z" fill="#ffffff" ${THIN}/>
        <!-- Right Floppy Bent Ear! -->
        <path d="M 40 -164 C 84 -212 154 -206 164 -146 C 170 -114 136 -96 116 -120 C 102 -136 92 -144 74 -132 Z" fill="#ffffff" ${LINE}/>

        <!-- Rounded-Rectangle Border Collie Body -->
        <rect x="-102" y="-164" width="204" height="304" rx="70" fill="#ffffff" ${LINE}/>

        <!-- Fluffy White Chest Ruff / Bib -->
        <path d="M -68 24 C -74 72 -44 114 0 114 C 44 114 74 72 68 24 Q 34 44 0 30 Q -34 44 -68 24 Z" fill="#ffffff" ${THIN}/>

        <!-- Border Collie Face Mask Patches Leaving Iconic Center Forehead Blaze! -->
        <path d="M -100 -104 C -100 -142 -70 -160 -32 -160 L -22 -160 L -22 -48 L -100 -48 Z" fill="#ffffff" ${THIN}/>
        <path d="M 100 -104 C 100 -142 70 -160 32 -160 L 22 -160 L 22 -48 L 100 -48 Z" fill="#ffffff" ${THIN}/>

        <!-- Big Happy Eyes -->
        <ellipse cx="-32" cy="-84" rx="28" ry="36" fill="#ffffff" ${THIN}/>
        <ellipse cx="32" cy="-84" rx="28" ry="36" fill="#ffffff" ${THIN}/>
        <circle cx="-26" cy="-84" r="13" fill="#2b2236"/>
        <circle cx="-30" cy="-90" r="4.5" fill="#ffffff"/>
        <circle cx="26" cy="-84" r="13" fill="#2b2236"/>
        <circle cx="22" cy="-90" r="4.5" fill="#ffffff"/>

        <!-- Snout, Nose & Big Joyful Leap Grin -->
        <path d="M -94 -38 Q 0 -66 94 -38 L 94 -6 C 94 24 58 34 0 34 C -58 34 -94 24 -94 -6 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="0" cy="-38" rx="28" ry="19" fill="#ffffff" ${LINE}/>
        <path d="M -46 -6 Q 0 28 46 -6 Q 0 4 -46 -6 Z" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 14. Rusty Red Kelpie
  {
    id: 'bluey-rusty',
    theme: 'bluey',
    title: 'Rusty Red Kelpie',
    emoji: '🏏',
    accent: '#ffdcb8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sunny Park Stars & Cloud -->
      <path d="M 142 152 L 158 190 L 198 196 L 168 224 L 176 264 L 142 242 L 108 264 L 116 224 L 86 196 L 126 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 650 158 C 630 158 624 130 644 118 C 644 88 682 74 710 92 C 732 70 782 80 786 110 C 812 114 820 148 798 158 Z" fill="#ffffff" ${LINE}/>

      <!-- Sunny Cricket Park Ground -->
      <path d="M -10 644 Q 260 612 500 636 Q 760 660 1010 626 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cricket Wicket Stumps & Bails on the Right! -->
      <rect x="782" y="454" width="22" height="206" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="826" y="454" width="22" height="206" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="870" y="454" width="22" height="206" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="780" y="438" width="54" height="18" rx="8" fill="#ffffff" ${THIN}/>
      <rect x="840" y="438" width="54" height="18" rx="8" fill="#ffffff" ${THIN}/>

      <!-- Rusty's Happy Kelpie Tail -->
      <path d="M 284 558 C 216 550 170 498 184 452 C 194 422 230 422 242 450 C 254 476 266 504 298 518 Z" fill="#ffffff" ${LINE}/>

      <!-- Sturdy Kelpie Legs & Tan Socks -->
      <rect x="318" y="596" width="64" height="118" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 318 656 L 382 656 L 382 686 C 382 702 368 714 352 714 L 348 714 C 332 714 318 702 318 686 Z" fill="#ffffff" ${THIN}/>
      <rect x="424" y="596" width="64" height="118" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 424 656 L 488 656 L 488 686 C 488 702 474 714 458 714 L 454 714 C 438 714 424 702 424 686 Z" fill="#ffffff" ${THIN}/>

      <!-- Left Arm Supporting Bat -->
      <path d="M 294 456 C 244 474 228 526 262 558 C 282 576 312 556 308 528 Z" fill="#ffffff" ${LINE}/>

      <!-- Rusty's Big Tall Pointy Kelpie Ears -->
      <path d="M 300 228 L 284 82 L 386 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 316 204 L 306 126 L 364 178 Z" fill="#ffffff" ${THIN}/>
      <path d="M 508 228 L 524 82 L 422 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 492 204 L 502 126 L 444 178 Z" fill="#ffffff" ${THIN}/>

      <!-- Rusty's Rounded-Rectangle Kelpie Body -->
      <rect x="286" y="174" width="236" height="444" rx="80" fill="#ffffff" ${LINE}/>

      <!-- Classic Kelpie Tan Chest & Tummy Patch -->
      <ellipse cx="404" cy="516" rx="70" ry="78" fill="#ffffff" ${THIN}/>

      <!-- Signature Bold Cute Oval Kelpie Eyebrows! -->
      <ellipse cx="354" cy="236" rx="28" ry="16" transform="rotate(-10 354 236)" fill="#ffffff" ${THIN}/>
      <ellipse cx="454" cy="236" rx="28" ry="16" transform="rotate(10 454 236)" fill="#ffffff" ${THIN}/>

      <!-- Bright Determined Eyes -->
      <ellipse cx="364" cy="296" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="444" cy="296" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="372" cy="298" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="366" cy="290" r="5" fill="#ffffff"/>
      <ellipse cx="438" cy="298" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="432" cy="290" r="5" fill="#ffffff"/>

      <!-- Kelpie Muzzle, Nose & Big Proud Grin -->
      <path d="M 294 348 Q 404 316 514 348 L 514 388 C 514 424 470 436 404 436 C 338 436 294 424 294 388 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="404" cy="348" rx="32" ry="22" fill="#ffffff" ${LINE}/>
      <path d="M 352 388 Q 404 424 456 388 Q 404 398 352 388 Z" fill="#ffffff" ${THIN}/>

      <!-- CHUNKY CRICKET BAT Held Ready to Swing! -->
      <g transform="translate(612 436) rotate(24)">
        <!-- Grip Handle -->
        <rect x="-18" y="-178" width="36" height="96" rx="12" fill="#ffffff" ${LINE}/>
        <path d="M -18 -148 L 18 -148 M -18 -118 L 18 -118" fill="none" ${THIN}/>
        <!-- Wide Flat Cricket Bat Blade -->
        <path d="M -46 -82 L 46 -82 L 54 128 C 54 146 38 158 0 158 C -38 158 -54 146 -54 128 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -82 L 0 154" fill="none" ${THIN}/>
      </g>

      <!-- Rusty's Right Arm Holding the Bat Handle -->
      <path d="M 510 448 C 562 432 612 396 638 358 C 656 334 686 356 668 386 C 636 438 574 480 510 494 Z" fill="#ffffff" ${LINE}/>

      <!-- Flying Cricket Ball with Stitched Seam! -->
      <circle cx="804" cy="264" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 762 246 Q 804 278 846 246" fill="none" ${THIN}/>
      <path d="M 762 282 Q 804 250 846 282" fill="none" ${THIN}/>
    </svg>`
  },

  // 15. Snickers Sausage Dog
  {
    id: 'bluey-snickers',
    theme: 'bluey',
    title: 'Snickers Sausage Dog',
    emoji: '🌭',
    accent: '#ffe2c8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Smiling Sun & Fluffy Clouds -->
      <circle cx="144" cy="134" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 144 56 L 156 74 L 132 74 Z" fill="#ffffff" ${THIN}/>
      <path d="M 144 212 L 156 194 L 132 194 Z" fill="#ffffff" ${THIN}/>
      <path d="M 66 134 L 84 122 L 84 146 Z" fill="#ffffff" ${THIN}/>
      <path d="M 222 134 L 204 122 L 204 146 Z" fill="#ffffff" ${THIN}/>
      <path d="M 730 184 C 708 184 700 152 722 138 C 720 106 762 90 792 108 C 814 84 866 94 872 128 C 900 132 910 168 888 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Park Grass Hill -->
      <path d="M -10 644 Q 260 606 500 634 Q 760 662 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Snickers' Cute Wagging Sausage Tail -->
      <path d="M 594 598 C 656 592 706 556 704 516 C 702 490 670 486 658 510 C 646 534 628 552 592 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Super Short Stubby Dachshund Legs! -->
      <rect x="418" y="624" width="56" height="84" rx="26" fill="#ffffff" ${LINE}/>
      <rect x="526" y="624" width="56" height="84" rx="26" fill="#ffffff" ${LINE}/>

      <!-- Short Stubby Dachshund Arms! -->
      <path d="M 404 452 C 350 460 318 498 338 526 C 354 548 386 534 390 508 L 408 490 Z" fill="#ffffff" ${LINE}/>
      <path d="M 596 452 C 650 460 682 498 662 526 C 646 548 614 534 610 508 L 592 490 Z" fill="#ffffff" ${LINE}/>

      <!-- Snickers' Signature EXTRA-LONG Sausage Dog Body! -->
      <rect x="396" y="198" width="208" height="456" rx="90" fill="#ffffff" ${LINE}/>

      <!-- Long Sausage Tan Tummy Patch & Chest Marking -->
      <rect x="444" y="424" width="112" height="194" rx="54" fill="#ffffff" ${THIN}/>

      <!-- Long Floppy Dachshund Ears Peeking Out Below Sun-Hat! -->
      <path d="M 402 222 C 344 234 316 300 330 378 C 338 414 374 418 390 388 C 402 362 406 312 404 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 222 C 656 234 684 300 670 378 C 662 414 626 418 610 388 C 598 362 594 312 596 268 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Dachshund Eyebrows & Big Cheerful Eyes -->
      <ellipse cx="456" cy="252" rx="22" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="544" cy="252" rx="22" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="464" cy="300" rx="28" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="536" cy="300" rx="28" ry="36" fill="#ffffff" ${THIN}/>
      <circle cx="468" cy="302" r="13" fill="#2b2236"/>
      <circle cx="464" cy="295" r="4.5" fill="#ffffff"/>
      <circle cx="532" cy="302" r="13" fill="#2b2236"/>
      <circle cx="528" cy="295" r="4.5" fill="#ffffff"/>

      <!-- Cute Rounded Snout, Big Nose & Huge Beaming Smile -->
      <path d="M 406 346 Q 500 318 594 346 L 594 382 C 594 416 554 426 500 426 C 446 426 406 416 406 382 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="346" rx="30" ry="20" fill="#ffffff" ${LINE}/>
      <path d="M 448 380 Q 500 416 552 380 Q 500 390 448 380 Z" fill="#ffffff" ${THIN}/>

      <!-- SIGNATURE FLOPPY WIDE-BRIM SUN-HAT! -->
      <!-- Domed Crown -->
      <path d="M 384 210 C 384 114 434 86 500 86 C 566 86 616 114 616 210 Z" fill="#ffffff" ${LINE}/>
      <!-- Hat Ribbon Band -->
      <path d="M 384 178 Q 500 198 616 178 L 616 210 Q 500 230 384 210 Z" fill="#ffffff" ${THIN}/>
      <!-- Wide Wavy Floppy Sun-Hat Brim -->
      <path d="M 304 236 C 292 204 348 188 384 198 Q 500 226 616 198 C 652 188 708 204 696 236 C 680 264 606 250 500 250 C 394 250 320 264 304 236 Z" fill="#ffffff" ${LINE}/>

      <!-- Park Flowers -->
      <g>
        <circle cx="152" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="672" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="720" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="696" r="16" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="808" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="696" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="828" cy="672" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="828" cy="720" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="828" cy="696" r="16" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 16. Honey with Glasses
  {
    id: 'bluey-honey',
    theme: 'bluey',
    title: 'Honey with Glasses',
    emoji: '👓',
    accent: '#fff0c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Sparkles -->
      <path d="M 134 196 C 134 168 172 164 182 190 C 192 164 230 168 230 196 C 230 228 182 260 182 260 C 182 260 134 228 134 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 832 164 L 844 194 L 874 200 L 844 208 L 832 238 L 820 208 L 790 200 L 820 194 Z" fill="#ffffff" ${THIN}/>

      <!-- Garden Grass Hill -->
      <path d="M -10 644 Q 260 608 500 636 Q 760 662 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Honey's Cute Beagle Tail -->
      <path d="M 332 556 C 266 546 226 496 240 452 C 250 422 284 422 296 450 C 306 476 318 502 346 516 Z" fill="#ffffff" ${LINE}/>

      <!-- Legs -->
      <rect x="372" y="596" width="64" height="118" rx="28" fill="#ffffff" ${LINE}/>
      <rect x="486" y="596" width="64" height="118" rx="28" fill="#ffffff" ${LINE}/>

      <!-- Left Gentle Arm -->
      <path d="M 342 460 C 296 482 282 530 314 558 C 334 574 362 556 358 526 Z" fill="#ffffff" ${LINE}/>

      <!-- Honey's Sweet Beagle Rounded-Rectangle Body -->
      <rect x="340" y="188" width="242" height="432" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Beagle Tricolor Markings (Forehead Patches & Tummy Patch) -->
      <path d="M 342 256 C 342 216 376 192 422 192 L 440 192 L 440 318 L 342 318 Z" fill="#ffffff" ${THIN}/>
      <path d="M 580 256 C 580 216 546 192 500 192 L 482 192 L 482 318 L 580 318 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="461" cy="524" rx="70" ry="74" fill="#ffffff" ${THIN}/>

      <!-- Big Rounded Floppy Beagle Ears! -->
      <path d="M 352 224 C 284 226 254 294 266 378 C 272 418 314 424 334 394 C 350 368 354 316 354 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 570 224 C 638 226 668 294 656 378 C 650 418 608 424 588 394 C 572 368 568 316 568 268 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Snout, Nose & Gentle Sweet Smile -->
      <path d="M 352 360 Q 461 328 570 360 L 570 398 C 570 432 526 442 461 442 C 396 442 352 432 352 398 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="461" cy="360" rx="30" ry="20" fill="#ffffff" ${LINE}/>
      <path d="M 418 398 Q 461 426 504 398" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- SIGNATURE BIG ROUND EYEGLASSES! -->
      <path d="M 340 296 L 358 296 M 564 296 L 582 296" fill="none" ${LINE}/>
      <circle cx="408" cy="300" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="408" cy="300" r="38" fill="#ffffff" ${THIN}/>
      <circle cx="514" cy="300" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="514" cy="300" r="38" fill="#ffffff" ${THIN}/>
      <!-- Bridge -->
      <path d="M 456 296 Q 461 286 466 296" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <!-- Sweet Eyes Inside Glasses -->
      <ellipse cx="412" cy="300" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="406" cy="292" r="5" fill="#ffffff"/>
      <ellipse cx="510" cy="300" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="504" cy="292" r="5" fill="#ffffff"/>

      <!-- Right Arm Holding Teacup & Saucer! -->
      <path d="M 574 456 C 624 466 668 494 700 516 C 722 530 710 564 680 556 C 638 544 602 522 570 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Charming Teacup on a Saucer! -->
      <!-- Saucer -->
      <ellipse cx="758" cy="526" rx="108" ry="28" fill="#ffffff" ${LINE}/>
      <!-- Curved Teacup Handle -->
      <path d="M 818 422 C 874 420 874 494 814 494 L 814 472 C 844 472 844 442 818 442 Z" fill="#ffffff" ${LINE}/>
      <!-- Teacup Bowl -->
      <path d="M 678 408 L 838 408 L 824 486 C 818 514 794 526 758 526 C 722 526 698 514 692 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Heart Emblem on Teacup -->
      <path d="M 734 452 C 734 438 754 436 758 448 C 762 436 782 438 782 452 C 782 470 758 486 758 486 C 758 486 734 470 734 452 Z" fill="#ffffff" ${THIN}/>
      <!-- Rising Curly Steam Wisps -->
      <path d="M 730 384 Q 716 356 734 334 Q 748 314 734 294" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 780 384 Q 766 356 784 334 Q 798 314 784 294" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Pretty Flowers Left & Right -->
      <g>
        <circle cx="144" cy="696" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="190" cy="696" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="167" cy="670" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="167" cy="722" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="167" cy="696" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="814" cy="696" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="860" cy="696" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="837" cy="670" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="837" cy="722" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="837" cy="696" r="18" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  // 17. Coco Pink Poodle
  {
    id: 'bluey-coco',
    theme: 'bluey',
    title: 'Coco Pink Poodle',
    emoji: '🎀',
    accent: '#ffd0ec',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Sparkles -->
      <path d="M 134 196 C 134 168 172 164 182 190 C 192 164 230 168 230 196 C 230 228 182 260 182 260 C 182 260 134 228 134 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 786 184 C 786 156 824 152 834 178 C 844 152 882 156 882 184 C 882 216 834 248 834 248 C 834 248 786 216 786 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 186 488 L 198 518 L 228 524 L 198 532 L 186 562 L 174 532 L 144 524 L 174 518 Z" fill="#ffffff" ${THIN}/>
      <path d="M 824 468 L 836 498 L 866 504 L 836 512 L 824 542 L 812 512 L 782 504 L 812 498 Z" fill="#ffffff" ${THIN}/>

      <!-- Dance Floor Cloud Pad -->
      <ellipse cx="500" cy="708" rx="340" ry="52" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Pom-Pom Poodle Tail! -->
      <path d="M 604 548 L 680 492" fill="none" ${LINE}/>
      <path d="M 664 494 C 646 474 662 444 686 452 C 702 432 738 446 732 474 C 754 486 742 522 714 518 C 704 542 666 534 664 508 Z" fill="#ffffff" ${LINE}/>

      <!-- Dancing Legs with Fluffy Pom-Pom Ankle Cuffs! -->
      <!-- Standing Left Leg -->
      <rect x="424" y="578" width="58" height="122" rx="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="453" cy="662" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      <!-- Lifted Dancing Right Leg -->
      <g transform="translate(556 616) rotate(-32)">
        <rect x="-28" y="-32" width="56" height="114" rx="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="0" cy="48" rx="44" ry="26" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Dancing Arms Out Gracefully with Pom-Pom Wrist Cuffs! -->
      <path d="M 382 448 C 322 444 268 410 250 364 C 238 334 274 316 292 344 C 310 374 342 396 392 406 Z" fill="#ffffff" ${LINE}/>
      <circle cx="288" cy="382" r="32" fill="#ffffff" ${LINE}/>
      <path d="M 618 448 C 678 444 732 410 750 364 C 762 334 726 316 708 344 C 690 374 658 396 608 406 Z" fill="#ffffff" ${LINE}/>
      <circle cx="712" cy="382" r="32" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Poodle Rounded-Rectangle Body -->
      <rect x="380" y="216" width="240" height="392" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Cute Heart Tummy Patch -->
      <path d="M 438 492 C 438 456 490 450 500 480 C 510 450 562 456 562 492 C 562 536 500 578 500 578 C 500 578 438 536 438 492 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Curly Pom-Pom Ear Puffs (Left & Right)! -->
      <path d="M 382 248 C 350 226 306 248 312 284 C 282 296 282 346 314 358 C 296 394 334 432 368 412 C 392 414 402 384 390 362 Z" fill="#ffffff" ${LINE}/>
      <path d="M 618 248 C 650 226 694 248 688 284 C 718 296 718 346 686 358 C 704 394 666 432 632 412 C 608 414 598 384 610 362 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Curly Topknot Puff on Head -->
      <path d="M 412 232 C 396 196 434 166 468 182 C 482 152 524 152 538 182 C 572 166 604 196 588 232 C 556 246 444 246 412 232 Z" fill="#ffffff" ${LINE}/>

      <!-- BIG CUTE HAIR BOW ON TOP! -->
      <path d="M 484 148 C 424 96 382 128 398 176 C 412 214 464 198 486 172 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 148 C 576 96 618 128 602 176 C 588 214 536 198 514 172 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="158" r="24" fill="#ffffff" ${LINE}/>

      <!-- Sweet Smiling Poodle Eyes with Lashes -->
      <ellipse cx="460" cy="316" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="540" cy="316" rx="30" ry="38" fill="#ffffff" ${THIN}/>
      <ellipse cx="464" cy="318" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="458" cy="310" r="5" fill="#ffffff"/>
      <ellipse cx="536" cy="318" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="530" cy="310" r="5" fill="#ffffff"/>
      <path d="M 430 296 L 416 284 M 570 296 L 584 284" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Cute Poodle Snout, Nose & Happy Smile -->
      <path d="M 402 368 Q 500 336 598 368 L 598 400 C 598 432 558 442 500 442 C 442 442 402 432 402 400 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="368" rx="28" ry="19" fill="#ffffff" ${LINE}/>
      <path d="M 456 402 Q 500 430 544 402" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  // 18. Winton Space Bully
  {
    id: 'bluey-winton',
    theme: 'bluey',
    title: 'Winton Space Bully',
    emoji: '🚀',
    accent: '#d8f0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Outer Space Background: Crescent Moon, Ringed Planet & Stars! -->
      <path d="M 188 104 C 122 110 88 176 116 236 C 142 290 212 308 260 272 C 204 280 164 236 168 180 C 170 148 182 122 188 104 Z" fill="#ffffff" ${LINE}/>

      <!-- Ringed Planet (Saturn) -->
      <g transform="translate(824 218) rotate(-20)">
        <ellipse cx="0" cy="0" rx="112" ry="30" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="0" r="56" fill="#ffffff" ${LINE}/>
        <path d="M -112 0 A 112 30 0 0 0 112 0 L 112 12 A 112 34 0 0 1 -112 12 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Big Space Stars -->
      <path d="M 150 512 L 166 550 L 206 556 L 176 584 L 184 624 L 150 602 L 116 624 L 124 584 L 94 556 L 134 550 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 536 L 866 570 L 902 574 L 874 598 L 882 634 L 852 616 L 822 634 L 830 598 L 802 574 L 838 570 Z" fill="#ffffff" ${LINE}/>
      <circle cx="230" cy="368" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="776" cy="406" r="18" fill="#ffffff" ${THIN}/>

      <!-- Astronaut Jetpack Peeking Behind -->
      <rect x="314" y="422" width="66" height="148" rx="24" fill="#ffffff" ${LINE}/>
      <rect x="620" y="422" width="66" height="148" rx="24" fill="#ffffff" ${LINE}/>
      <!-- Jetpack Flames! -->
      <path d="M 326 570 L 347 646 L 368 570 Z" fill="#ffffff" ${THIN}/>
      <path d="M 632 570 L 653 646 L 674 570 Z" fill="#ffffff" ${THIN}/>

      <!-- Chunky Astronaut Space Boots -->
      <rect x="382" y="592" width="84" height="118" rx="34" fill="#ffffff" ${LINE}/>
      <path d="M 382 652 L 466 652 L 466 676 C 466 694 450 710 432 710 L 416 710 C 398 710 382 694 382 676 Z" fill="#ffffff" ${THIN}/>
      <rect x="534" y="592" width="84" height="118" rx="34" fill="#ffffff" ${LINE}/>
      <path d="M 534 652 L 618 652 L 618 676 C 618 694 602 710 584 710 L 568 710 C 550 710 534 694 534 676 Z" fill="#ffffff" ${THIN}/>

      <!-- Floating Spacesuit Arms & Chunky Gloves -->
      <path d="M 366 474 C 300 456 254 412 268 370 C 280 338 318 344 330 374 C 342 402 356 418 386 430 Z" fill="#ffffff" ${LINE}/>
      <circle cx="294" cy="382" r="32" fill="#ffffff" ${LINE}/>
      <path d="M 634 474 C 700 456 746 412 732 370 C 720 338 682 344 670 374 C 658 402 644 418 614 430 Z" fill="#ffffff" ${LINE}/>
      <circle cx="706" cy="382" r="32" fill="#ffffff" ${LINE}/>

      <!-- Chubby Astronaut Spacesuit Torso -->
      <rect x="358" y="408" width="284" height="222" rx="76" fill="#ffffff" ${LINE}/>
      <!-- Spacesuit Belt & Buckle -->
      <rect x="358" y="544" width="284" height="36" fill="#ffffff" ${THIN}/>
      <rect x="468" y="536" width="64" height="52" rx="12" fill="#ffffff" ${LINE}/>
      <!-- Chest Control Panel -->
      <rect x="422" y="454" width="156" height="72" rx="18" fill="#ffffff" ${LINE}/>
      <circle cx="458" cy="490" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="502" cy="490" r="16" fill="#ffffff" ${THIN}/>
      <rect x="532" y="476" width="28" height="28" rx="6" fill="#ffffff" ${THIN}/>

      <!-- GIANT ROUND GLASS SPACE HELMET BUBBLE! -->
      <circle cx="500" cy="276" r="174" fill="#ffffff" ${LINE}/>

      <!-- Winton's Small Folded Bulldog Ears Inside Helmet -->
      <path d="M 382 198 C 350 184 342 228 372 246 Z" fill="#ffffff" ${LINE}/>
      <path d="M 618 198 C 650 184 658 228 628 246 Z" fill="#ffffff" ${LINE}/>

      <!-- Winton's Chubby Wide Bulldog Head Inside Helmet -->
      <rect x="378" y="168" width="244" height="218" rx="78" fill="#ffffff" ${LINE}/>
      <!-- Bulldog Forehead Wrinkles & Cute Eye Patch -->
      <path d="M 380 232 C 380 192 412 172 452 172 L 474 172 L 474 288 L 380 288 Z" fill="#ffffff" ${THIN}/>

      <!-- Cheerful Eyes -->
      <ellipse cx="456" cy="248" rx="28" ry="34" fill="#ffffff" ${THIN}/>
      <ellipse cx="544" cy="248" rx="28" ry="34" fill="#ffffff" ${THIN}/>
      <circle cx="462" cy="250" r="13" fill="#2b2236"/>
      <circle cx="458" cy="244" r="4.5" fill="#ffffff"/>
      <circle cx="538" cy="250" r="13" fill="#2b2236"/>
      <circle cx="534" cy="244" r="4.5" fill="#ffffff"/>

      <!-- Winton's Signature Puffed Chubby Bulldog Cheeks! -->
      <circle cx="420" cy="336" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="580" cy="336" r="44" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="322" rx="64" ry="44" fill="#ffffff" ${LINE}/>
      <!-- Bulldog Nose & Goofy Happy Underbite Smile -->
      <ellipse cx="500" cy="296" rx="30" ry="20" fill="#ffffff" ${LINE}/>
      <path d="M 454 334 Q 500 364 546 334" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Helmet Glass Reflection Highlight -->
      <path d="M 366 202 C 380 156 418 128 456 126 C 464 138 452 152 432 164 C 408 178 390 198 378 216 C 368 214 364 208 366 202 Z" fill="#ffffff" ${THIN}/>

      <!-- Chunky Helmet Collar Ring -->
      <rect x="378" y="396" width="244" height="40" rx="20" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 19. Magic Xylophone
  {
    id: 'bluey-xylophone',
    theme: 'bluey',
    title: 'Magic Xylophone',
    emoji: '🎶',
    accent: '#ffe8b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Magical Floating Stars & Sparkles -->
      <path d="M 142 132 L 158 172 L 198 178 L 168 206 L 176 246 L 142 224 L 108 246 L 116 206 L 86 178 L 126 172 Z" fill="#ffffff" ${LINE}/>
      <path d="M 858 138 L 872 174 L 910 180 L 882 204 L 890 242 L 858 222 L 826 242 L 834 204 L 806 180 L 844 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 92 L 512 122 L 542 128 L 512 136 L 500 166 L 488 136 L 458 128 L 488 122 Z" fill="#ffffff" ${THIN}/>

      <!-- Dancing Musical Notes Floating Above Xylophone! -->
      <!-- Beamed Double Note Left -->
      <path d="M 278 248 L 278 144 L 372 128 L 372 232 L 348 232 L 348 162 L 302 170 L 302 248 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="270" cy="254" rx="28" ry="20" transform="rotate(-16 270 254)" fill="#ffffff" ${LINE}/>
      <ellipse cx="344" cy="238" rx="28" ry="20" transform="rotate(-16 344 238)" fill="#ffffff" ${LINE}/>

      <!-- Single Eighth Note Right -->
      <path d="M 672 238 L 672 134 L 728 118 L 728 156 L 698 164 L 698 238 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="668" cy="244" rx="32" ry="22" transform="rotate(-18 668 244)" fill="#ffffff" ${LINE}/>

      <!-- Wooden Trapezoid Xylophone Base Rails -->
      <path d="M 96 410 L 904 446 L 904 494 L 96 462 Z" fill="#ffffff" ${LINE}/>
      <path d="M 96 566 L 904 548 L 904 596 L 96 618 Z" fill="#ffffff" ${LINE}/>

      <!-- 7 WIDE COLORABLE RAINBOW XYLOPHONE BARS (Descending Height Left to Right!) -->
      <!-- Bar 1 (Tallest) -->
      <rect x="136" y="302" width="84" height="396" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="178" cy="348" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="178" cy="652" r="14" fill="#ffffff" ${THIN}/>

      <!-- Bar 2 -->
      <rect x="242" y="320" width="84" height="364" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="284" cy="364" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="284" cy="640" r="14" fill="#ffffff" ${THIN}/>

      <!-- Bar 3 -->
      <rect x="348" y="338" width="84" height="332" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="390" cy="380" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="390" cy="628" r="14" fill="#ffffff" ${THIN}/>

      <!-- Bar 4 -->
      <rect x="454" y="356" width="84" height="300" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="496" cy="396" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="496" cy="616" r="14" fill="#ffffff" ${THIN}/>

      <!-- Bar 5 -->
      <rect x="560" y="374" width="84" height="268" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="602" cy="412" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="602" cy="604" r="14" fill="#ffffff" ${THIN}/>

      <!-- Bar 6 -->
      <rect x="666" y="392" width="84" height="236" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="708" cy="428" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="708" cy="592" r="14" fill="#ffffff" ${THIN}/>

      <!-- Bar 7 (Shortest) -->
      <rect x="772" y="410" width="84" height="204" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="814" cy="444" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="814" cy="580" r="14" fill="#ffffff" ${THIN}/>

      <!-- TWO CHUNKY MAGIC MALLETS Poised Playfully! -->
      <!-- Left Mallet -->
      <g transform="translate(384 268) rotate(-32)">
        <rect x="-13" y="-128" width="26" height="176" rx="13" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="56" r="36" fill="#ffffff" ${LINE}/>
      </g>
      <!-- Right Mallet -->
      <g transform="translate(612 292) rotate(32)">
        <rect x="-13" y="-128" width="26" height="176" rx="13" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="56" r="36" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Bottom Magic Sparkles -->
      <path d="M 332 722 L 342 744 L 364 750 L 342 756 L 332 778 L 322 756 L 300 750 L 322 744 Z" fill="#ffffff" ${THIN}/>
      <path d="M 678 688 L 690 714 L 716 720 L 690 728 L 678 754 L 666 728 L 640 720 L 666 714 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  // 20. Beach Day Sandcastle
  {
    id: 'bluey-beach-day',
    theme: 'bluey',
    title: 'Beach Day Sandcastle',
    emoji: '🏖️',
    accent: '#c4f2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Bright Beach Sun & Fluffy Cloud -->
      <circle cx="136" cy="122" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 136 44 L 148 62 L 124 62 Z" fill="#ffffff" ${THIN}/>
      <path d="M 136 200 L 148 182 L 124 182 Z" fill="#ffffff" ${THIN}/>
      <path d="M 58 122 L 76 110 L 76 134 Z" fill="#ffffff" ${THIN}/>
      <path d="M 214 122 L 196 110 L 196 134 Z" fill="#ffffff" ${THIN}/>
      <path d="M 80 66 L 100 72 L 86 88 Z" fill="#ffffff" ${THIN}/>
      <path d="M 192 66 L 186 88 L 172 72 Z" fill="#ffffff" ${THIN}/>

      <path d="M 730 164 C 708 164 700 132 722 118 C 720 86 762 70 792 88 C 814 64 866 74 872 108 C 900 112 910 148 888 164 Z" fill="#ffffff" ${LINE}/>

      <!-- Sunny Ocean Waves (Two Layered Wave Bands!) -->
      <path d="M -10 402 Q 70 368 150 402 Q 230 368 310 402 Q 390 368 470 402 Q 550 368 630 402 Q 710 368 790 402 Q 870 368 950 402 L 1010 402 L 1010 530 L -10 530 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 462 Q 80 432 170 462 Q 260 432 350 462 Q 440 432 530 462 Q 620 432 710 462 Q 800 432 890 462 L 1010 462 L 1010 560 L -10 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Warm Sandy Beach Shore -->
      <path d="M -10 546 Q 260 508 520 536 Q 780 562 1010 520 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- === STRIPED BEACH UMBRELLA (LEFT) === -->
      <g transform="translate(216 364) rotate(-14)">
        <!-- Umbrella Pole -->
        <rect x="-12" y="-12" width="24" height="252" rx="8" fill="#ffffff" ${LINE}/>
        <!-- Canopy Top Knob -->
        <circle cx="0" cy="-124" r="14" fill="#ffffff" ${LINE}/>
        <!-- 4 Alternating Striped Canopy Panels! -->
        <path d="M 0 -116 C -92 -112 -156 -56 -166 12 Q -124 -8 -84 12 C -78 -52 -42 -106 0 -116 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 C -42 -106 -78 -52 -84 12 Q -42 -8 0 12 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 L 0 12 Q 42 -8 84 12 C 78 -52 42 -106 0 -116 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 C 42 -106 78 -52 84 12 Q 124 -8 166 12 C 156 -56 92 -112 0 -116 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- === BIG DETAILED SANDCASTLE (CENTER-RIGHT) === -->
      <!-- Central Tall Tower & Flag -->
      <rect x="556" y="130" width="12" height="92" rx="4" fill="#ffffff" ${THIN}/>
      <path d="M 568 132 L 664 162 L 568 192 Z" fill="#ffffff" ${LINE}/>
      <polygon points="484,296 562,196 640,296" fill="#ffffff" ${LINE}/>
      <rect x="498" y="296" width="128" height="196" fill="#ffffff" ${LINE}/>
      <path d="M 540 392 L 540 352 A 22 22 0 0 1 584 352 L 584 392 Z" fill="#ffffff" ${THIN}/>

      <!-- Left & Right Turrets with Battlements -->
      <path d="M 384 382 L 384 344 L 414 344 L 414 366 L 444 366 L 444 344 L 474 344 L 474 366 L 502 366 L 502 382 L 502 608 L 384 608 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 472 L 426 436 A 18 18 0 0 1 462 436 L 462 472 Z" fill="#ffffff" ${THIN}/>

      <path d="M 622 382 L 622 366 L 650 366 L 650 344 L 680 344 L 680 366 L 710 366 L 710 344 L 740 344 L 740 382 L 740 608 L 622 608 Z" fill="#ffffff" ${LINE}/>
      <path d="M 662 472 L 662 436 A 18 18 0 0 1 698 436 L 698 472 Z" fill="#ffffff" ${THIN}/>

      <!-- Wide Crenelated Front Castle Wall & Big Arched Doorway -->
      <path d="M 442 466 L 442 432 L 484 432 L 484 456 L 540 456 L 540 432 L 584 432 L 584 456 L 640 456 L 640 432 L 682 432 L 682 466 L 694 614 L 430 614 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 614 L 516 534 A 46 46 0 0 1 608 534 L 608 614 Z" fill="#ffffff" ${LINE}/>

      <!-- === FOREGROUND BEACH TREASURES === -->
      <!-- Striped Beach Bucket & Toy Shovel (Left Foreground) -->
      <!-- Toy Shovel -->
      <g transform="translate(300 662) rotate(24)">
        <rect x="-12" y="-92" width="24" height="96" rx="10" fill="#ffffff" ${LINE}/>
        <path d="M -28 -118 L 28 -118 C 36 -118 36 -86 18 -86 L -18 -86 C -36 -86 -36 -118 -28 -118 Z" fill="#ffffff" ${LINE}/>
        <path d="M -38 2 L 38 2 L 30 68 C 24 88 -24 88 -30 68 Z" fill="#ffffff" ${LINE}/>
      </g>
      <!-- Beach Bucket -->
      <path d="M 142 622 C 142 560 256 560 256 622" fill="none" ${LINE}/>
      <path d="M 134 614 L 264 614 L 246 736 L 152 736 Z" fill="#ffffff" ${LINE}/>
      <rect x="126" y="598" width="146" height="26" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 144 662 L 254 662 M 148 698 L 250 698" fill="none" ${THIN}/>

      <!-- Fluted Scallop Seashell (Bottom Center) -->
      <path d="M 488 738 L 436 692 C 424 666 452 642 478 656 C 488 632 528 632 538 656 C 564 642 592 666 580 692 L 528 738 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 738 L 508 640 M 500 738 L 468 654 M 516 738 L 548 654" fill="none" ${THIN}/>
      <rect x="480" y="732" width="56" height="22" rx="8" fill="#ffffff" ${LINE}/>

      <!-- Chubby Smiling Starfish (Bottom Right) -->
      <path d="M 812 606 L 836 660 L 896 666 L 850 704 L 866 762 L 812 730 L 758 762 L 774 704 L 728 666 L 788 660 Z" fill="#ffffff" ${LINE}/>
      <circle cx="794" cy="686" r="8" fill="#2b2236"/>
      <circle cx="830" cy="686" r="8" fill="#2b2236"/>
      <path d="M 796 706 Q 812 720 828 706" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  }
];
