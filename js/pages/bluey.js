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

      <!-- Sunny Brisbane Sky: Sun & Clouds -->
      <circle cx="145" cy="130" r="54" fill="#ffffff" ${LINE}/>
      <path d="M 145 48 L 157 68 L 133 68 Z" fill="#ffffff" ${THIN}/>
      <path d="M 145 212 L 157 192 L 133 192 Z" fill="#ffffff" ${THIN}/>
      <path d="M 63 130 L 83 118 L 83 142 Z" fill="#ffffff" ${THIN}/>
      <path d="M 227 130 L 207 118 L 207 142 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 72 L 108 78 L 92 94 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 72 L 198 94 L 182 78 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 188 L 92 166 L 108 182 Z" fill="#ffffff" ${THIN}/>
      <path d="M 204 188 L 182 182 L 198 166 Z" fill="#ffffff" ${THIN}/>

      <path d="M 704 182 C 680 182 672 148 696 134 C 694 100 738 82 770 102 C 794 76 852 86 858 122 C 888 126 900 164 876 180 C 866 184 846 182 828 182 Z" fill="#ffffff" ${LINE}/>
      <path d="M 234 268 C 218 268 212 244 230 234 C 230 210 262 198 284 212 C 302 194 342 204 346 228 C 368 232 374 260 356 268 Z" fill="#ffffff" ${THIN}/>

      <!-- Rolling Backyard Grass -->
      <path d="M -10 626 Q 260 582 510 616 Q 760 646 1010 602 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bluey's Fluffy Wagging Tail with Tip Band (Behind Left Hip) -->
      <path d="M 378 552 C 300 544 236 492 246 438 C 254 402 296 400 310 430 C 324 460 344 494 386 508 Z" fill="#ffffff" ${LINE}/>
      <path d="M 246 438 C 254 402 296 400 310 430 C 316 444 316 458 310 472 L 256 482 C 246 468 242 454 246 438 Z" fill="#ffffff" ${THIN}/>

      <!-- Right Far Waving Arm (Cheerfully Raised!) -->
      <path d="M 594 456 C 656 430 714 378 724 318 C 730 286 694 272 674 298 C 654 324 636 378 588 408 Z" fill="#ffffff" ${LINE}/>
      <path d="M 674 298 C 694 272 730 286 724 318 C 720 330 714 342 708 352 L 656 336 C 662 322 666 308 674 298 Z" fill="#ffffff" ${THIN}/>

      <!-- Short Stubby Heeler Legs with Forward-Facing Rounded Paws & Sock Cuffs -->
      <path d="M 412 586 L 468 586 L 468 666 C 484 668 500 678 500 694 C 500 708 482 714 454 714 L 428 714 C 414 714 408 702 408 686 Z" fill="#ffffff" ${LINE}/>
      <path d="M 408 656 L 468 656 L 468 666 C 484 668 500 678 500 694 C 500 708 482 714 454 714 L 428 714 C 414 714 408 702 408 686 Z" fill="#ffffff" ${THIN}/>

      <path d="M 508 586 L 564 586 L 564 666 C 580 668 596 678 596 694 C 596 708 578 714 550 714 L 524 714 C 510 714 504 702 504 686 Z" fill="#ffffff" ${LINE}/>
      <path d="M 504 656 L 564 656 L 564 666 C 580 668 596 678 596 694 C 596 708 578 714 550 714 L 524 714 C 510 714 504 702 504 686 Z" fill="#ffffff" ${THIN}/>

      <!-- Softly Rounded Pointy Bluey Ears -->
      <path d="M 384 252 L 366 130 Q 366 96 396 118 L 474 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 232 L 386 156 Q 386 138 404 152 L 452 206 Z" fill="#ffffff" ${THIN}/>
      <path d="M 516 206 L 590 118 Q 618 96 616 130 L 600 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 206 L 582 152 Q 598 138 596 156 L 586 232 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Bluey Rounded-Rectangle Body/Head -->
      <rect x="370" y="204" width="236" height="404" rx="82" fill="#ffffff" ${LINE}/>

      <!-- Bluey's Classic Markings: Back/Hip Dark Spot & Light-Blue Tummy -->
      <path d="M 372 454 C 402 454 422 480 422 518 C 422 554 402 578 374 576 C 370 558 370 478 372 454 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="508" cy="516" rx="70" ry="74" fill="#ffffff" ${THIN}/>

      <!-- Curved Bluey Heeler Eye Mask Patches (Leaving Center Forehead Blaze!) -->
      <path d="M 372 282 C 372 232 406 208 456 208 L 494 208 L 494 352 L 372 352 Z" fill="#ffffff" ${THIN}/>
      <path d="M 530 208 L 552 208 C 588 208 604 236 604 282 L 604 352 L 530 352 Z" fill="#ffffff" ${THIN}/>

      <!-- Signature Floating Capsule Eyebrows -->
      <rect x="438" y="226" width="50" height="22" rx="11" transform="rotate(-7 463 237)" fill="#ffffff" ${THIN}/>
      <rect x="526" y="226" width="46" height="22" rx="11" transform="rotate(7 549 237)" fill="#ffffff" ${THIN}/>

      <!-- Authentic Touching Tall Oval Bluey Eyes! -->
      <ellipse cx="484" cy="306" rx="30" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="544" cy="306" rx="30" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="492" cy="308" rx="11" ry="17" fill="#2b2236"/>
      <circle cx="488" cy="299" r="4.5" fill="#ffffff"/>
      <ellipse cx="550" cy="308" rx="11" ry="17" fill="#2b2236"/>
      <circle cx="546" cy="299" r="4.5" fill="#ffffff"/>

      <!-- Authentic 3/4 Protruding Rounded Tan Muzzle / Snout! -->
      <path d="M 426 348 Q 520 326 606 346 C 646 356 648 408 616 426 C 580 446 486 448 442 428 C 410 412 408 364 426 348 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Cute Oval Bluey Nose on Front Snout Bridge -->
      <ellipse cx="586" cy="356" rx="28" ry="20" fill="#ffffff" ${LINE}/>
      <ellipse cx="578" cy="350" rx="8" ry="5" fill="#2b2236"/>

      <!-- Joyful Wide Open Bluey Laugh & Cute Tongue -->
      <path d="M 472 388 Q 536 436 594 388 Q 536 404 472 388 Z" fill="#ffffff" ${THIN}/>
      <path d="M 508 410 Q 536 424 562 408 Q 536 396 508 410 Z" fill="#ffffff" ${THIN}/>

      <!-- Left Near Happy Arm Out -->
      <path d="M 388 456 C 334 468 292 508 302 544 C 310 572 346 574 360 546 C 370 524 380 502 400 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 302 544 C 296 526 304 504 316 492 L 364 514 C 364 528 364 538 360 546 C 346 574 310 572 302 544 Z" fill="#ffffff" ${THIN}/>

      <!-- Backyard Meadow Flowers -->
      <g>
        <circle cx="152" cy="686" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="198" cy="686" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="175" cy="660" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="175" cy="712" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="175" cy="686" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="802" cy="696" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="696" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="825" cy="670" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="825" cy="722" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="825" cy="696" r="18" fill="#ffffff" ${THIN}/>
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
      <path d="M -10 638 Q 300 594 530 628 Q 780 658 1010 614 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bingo's Fluffy Tail with Cream Tip Band -->
      <path d="M 358 572 C 292 562 248 516 258 474 C 266 446 304 444 316 470 C 326 492 336 518 368 532 Z" fill="#ffffff" ${LINE}/>
      <path d="M 258 474 C 266 446 304 444 316 470 C 320 482 322 492 318 504 L 268 512 C 258 500 254 486 258 474 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Smaller Stubby Legs & Forward-Facing Little Paws -->
      <path d="M 384 606 L 436 606 L 436 672 C 450 674 464 684 464 698 C 464 710 448 716 422 716 L 400 716 C 386 716 380 704 380 690 Z" fill="#ffffff" ${LINE}/>
      <path d="M 380 662 L 436 662 L 436 672 C 450 674 464 684 464 698 C 464 710 448 716 422 716 L 400 716 C 386 716 380 704 380 690 Z" fill="#ffffff" ${THIN}/>

      <path d="M 474 606 L 526 606 L 526 672 C 540 674 554 684 554 698 C 554 710 538 716 512 716 L 490 716 C 476 716 470 704 470 690 Z" fill="#ffffff" ${LINE}/>
      <path d="M 470 662 L 526 662 L 526 672 C 540 674 554 684 554 698 C 554 710 538 716 512 716 L 490 716 C 476 716 470 704 470 690 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Shorter, Softer Round-Tipped Heeler Ears -->
      <path d="M 364 306 L 352 212 Q 352 180 382 198 L 444 264 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 288 L 370 232 Q 370 216 386 228 L 424 264 Z" fill="#ffffff" ${THIN}/>
      <path d="M 484 264 L 544 198 Q 574 180 572 212 L 560 306 Z" fill="#ffffff" ${LINE}/>
      <path d="M 502 264 L 538 228 Q 554 216 552 232 L 546 288 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Noticeably Smaller, Chubbier Rounded-Rectangle Body -->
      <rect x="350" y="262" width="214" height="364" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Soft Cream Tummy Patch -->
      <ellipse cx="472" cy="542" rx="64" ry="66" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Red Heeler Curved Eye Mask Patches -->
      <path d="M 352 332 C 352 288 382 266 426 266 L 460 266 L 460 392 L 352 392 Z" fill="#ffffff" ${THIN}/>
      <path d="M 494 266 L 516 266 C 548 266 562 292 562 332 L 562 392 L 494 392 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Little Floating Eyebrows -->
      <rect x="412" y="286" width="42" height="19" rx="9.5" transform="rotate(-8 433 295)" fill="#ffffff" ${THIN}/>
      <rect x="492" y="286" width="40" height="19" rx="9.5" transform="rotate(8 512 295)" fill="#ffffff" ${THIN}/>

      <!-- Touching Big Sweet Bingo Oval Eyes -->
      <ellipse cx="452" cy="354" rx="27" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="506" cy="354" rx="27" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="356" rx="10.5" ry="15" fill="#2b2236"/>
      <circle cx="456" cy="348" r="4.5" fill="#ffffff"/>
      <ellipse cx="512" cy="356" rx="10.5" ry="15" fill="#2b2236"/>
      <circle cx="508" cy="348" r="4.5" fill="#ffffff"/>

      <!-- Protruding Rounded Bingo Snout, Cute Nose & Sweet Smile -->
      <path d="M 402 392 Q 486 372 564 390 C 600 400 602 446 572 464 C 540 482 458 484 418 466 C 388 450 386 406 402 392 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="546" cy="400" rx="25" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="539" cy="395" rx="7" ry="4.5" fill="#2b2236"/>
      <path d="M 454 434 Q 502 464 548 434" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Plush Bunny "Floppy" Cuddled Warmly in Bingo's Right Arm! -->
      <!-- Floppy's Long Soft Ears -->
      <ellipse cx="634" cy="442" rx="20" ry="58" transform="rotate(-24 634 442)" fill="#ffffff" ${LINE}/>
      <ellipse cx="736" cy="442" rx="20" ry="58" transform="rotate(24 736 442)" fill="#ffffff" ${LINE}/>
      <!-- Floppy's Plump Plush Body & Feet -->
      <ellipse cx="684" cy="566" rx="50" ry="60" fill="#ffffff" ${LINE}/>
      <ellipse cx="684" cy="574" rx="30" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="652" cy="622" rx="24" ry="17" fill="#ffffff" ${LINE}/>
      <ellipse cx="716" cy="622" rx="24" ry="17" fill="#ffffff" ${LINE}/>
      <!-- Floppy's Round Head & Sweet Face -->
      <circle cx="684" cy="476" r="48" fill="#ffffff" ${LINE}/>
      <circle cx="668" cy="470" r="7.5" fill="#2b2236"/>
      <circle cx="700" cy="470" r="7.5" fill="#2b2236"/>
      <ellipse cx="684" cy="486" rx="9" ry="6.5" fill="#ffffff" ${THIN}/>
      <path d="M 672 498 Q 684 510 696 498" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <!-- Floppy's Cute Bow -->
      <path d="M 654 518 L 684 530 L 654 542 Z" fill="#ffffff" ${THIN}/>
      <path d="M 714 518 L 684 530 L 714 542 Z" fill="#ffffff" ${THIN}/>
      <circle cx="684" cy="530" r="9" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Left Near Arm & Right Hugging Arm Around Floppy -->
      <path d="M 366 496 C 328 516 322 562 356 576 C 380 586 400 562 394 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 504 C 588 504 636 518 656 546 C 668 566 648 592 624 584 C 596 576 568 558 540 548 Z" fill="#ffffff" ${LINE}/>

      <!-- Meadow Flower -->
      <g>
        <circle cx="152" cy="700" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="700" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="676" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="724" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="172" cy="700" r="16" fill="#ffffff" ${THIN}/>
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

      <!-- Playful Stars -->
      <path d="M 150 132 L 166 172 L 208 178 L 176 206 L 184 248 L 150 226 L 116 248 L 124 206 L 92 178 L 134 172 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 126 L 864 156 L 896 160 L 872 182 L 878 214 L 852 198 L 826 214 L 832 182 L 808 160 L 840 156 Z" fill="#ffffff" ${THIN}/>
      <path d="M 736 516 L 746 542 L 772 548 L 746 556 L 736 582 L 726 556 L 700 548 L 726 542 Z" fill="#ffffff" ${THIN}/>

      <!-- Park Grass Ground -->
      <path d="M -10 644 Q 250 612 510 638 Q 760 664 1010 626 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bandit's Bushy Striped Tail -->
      <path d="M 320 562 C 234 560 166 502 178 444 C 188 402 236 398 252 432 C 268 464 288 496 332 512 Z" fill="#ffffff" ${LINE}/>
      <path d="M 178 444 C 188 402 236 398 252 432 C 256 444 256 460 250 476 L 190 488 C 178 476 174 460 178 444 Z" fill="#ffffff" ${THIN}/>

      <!-- Right Far Outstretched Arm Passing Aussie Footy Ball -->
      <path d="M 566 426 C 626 418 686 388 724 348 C 746 326 778 350 758 380 C 728 428 656 472 566 478 Z" fill="#ffffff" ${LINE}/>
      <path d="M 696 374 L 724 348 C 746 326 778 350 758 380 L 730 412 Z" fill="#ffffff" ${THIN}/>

      <!-- Sturdy Dad Legs & Forward-Facing Paws with Sock Cuffs -->
      <path d="M 352 590 L 420 590 L 420 676 C 440 678 458 690 458 706 C 458 720 438 726 406 726 L 372 726 C 356 726 348 714 348 696 Z" fill="#ffffff" ${LINE}/>
      <path d="M 348 666 L 420 666 L 420 676 C 440 678 458 690 458 706 C 458 720 438 726 406 726 L 372 726 C 356 726 348 714 348 696 Z" fill="#ffffff" ${THIN}/>

      <path d="M 464 590 L 532 590 L 532 676 C 552 678 570 690 570 706 C 570 720 550 726 518 726 L 484 726 C 468 726 460 714 460 696 Z" fill="#ffffff" ${LINE}/>
      <path d="M 460 666 L 532 666 L 532 676 C 552 678 570 690 570 706 C 570 720 550 726 518 726 L 484 726 C 468 726 460 714 460 696 Z" fill="#ffffff" ${THIN}/>

      <!-- Bandit's Tall Soft-Tipped Heeler Ears -->
      <path d="M 332 222 L 314 92 Q 314 58 346 80 L 428 172 Z" fill="#ffffff" ${LINE}/>
      <path d="M 348 200 L 336 118 Q 336 102 356 116 L 404 172 Z" fill="#ffffff" ${THIN}/>
      <path d="M 478 172 L 558 80 Q 590 58 588 92 L 570 222 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 172 L 548 116 Q 566 102 564 118 L 554 200 Z" fill="#ffffff" ${THIN}/>

      <!-- Bandit's Tall, Broad Stocky Dad Rounded-Rectangle Body -->
      <rect x="314" y="164" width="268" height="452" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Bandit's Back Spot & Integrated Scruffy Dad Chest/Tummy Patch! -->
      <path d="M 316 456 C 350 456 372 486 372 528 C 372 566 350 590 318 588 C 314 568 314 480 316 456 Z" fill="#ffffff" ${THIN}/>
      <path d="M 412 456 L 434 434 L 452 452 L 474 426 L 494 452 L 516 436 L 532 462 C 556 492 558 552 536 584 C 516 608 438 608 416 584 C 392 554 392 492 412 456 Z" fill="#ffffff" ${THIN}/>

      <!-- Broad Dad Eye Mask Patches (Leaving Classic Center Blaze!) -->
      <path d="M 316 246 C 316 194 352 168 408 168 L 452 168 L 452 326 L 316 326 Z" fill="#ffffff" ${THIN}/>
      <path d="M 492 168 L 516 168 C 556 168 580 198 580 246 L 580 326 L 492 326 Z" fill="#ffffff" ${THIN}/>

      <!-- Dad's Thick Expressive Capsule Eyebrows -->
      <rect x="382" y="192" width="64" height="28" rx="14" transform="rotate(-6 414 206)" fill="#ffffff" ${THIN}/>
      <rect x="492" y="192" width="60" height="28" rx="14" transform="rotate(6 522 206)" fill="#ffffff" ${THIN}/>

      <!-- Touching Expressive Bandit Oval Eyes -->
      <ellipse cx="442" cy="276" rx="32" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="506" cy="276" rx="32" ry="42" fill="#ffffff" ${THIN}/>
      <ellipse cx="450" cy="278" rx="12" ry="17" fill="#2b2236"/>
      <circle cx="446" cy="269" r="5" fill="#ffffff"/>
      <ellipse cx="514" cy="278" rx="12" ry="17" fill="#2b2236"/>
      <circle cx="510" cy="269" r="5" fill="#ffffff"/>

      <!-- Broad Protruding Dad Muzzle / Scruffy Beard Chin & Big Happy Grin -->
      <path d="M 374 322 Q 486 298 586 320 C 632 332 634 394 596 416 C 556 438 446 440 394 418 C 356 400 354 342 374 322 Z" fill="#ffffff" ${LINE}/>
      <!-- Subtle Scruffy Beard Lines on Bandit's Chin -->
      <path d="M 426 426 L 434 414 M 462 432 L 466 418 M 502 432 L 502 418 M 542 426 L 538 414" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <!-- Big Dad Oval Nose -->
      <ellipse cx="564" cy="332" rx="34" ry="24" fill="#ffffff" ${LINE}/>
      <ellipse cx="554" cy="325" rx="10" ry="6" fill="#2b2236"/>
      <!-- Big Cheerful Open Dad Grin -->
      <path d="M 424 368 Q 502 418 572 368 Q 502 384 424 368 Z" fill="#ffffff" ${THIN}/>

      <!-- Left Near Arm Confidently on Hip -->
      <path d="M 332 436 C 272 454 252 518 292 558 C 314 580 350 562 346 530 C 344 508 334 494 352 476 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Playful Aussie Rugby / Footy Ball with Motion Swooshes! -->
      <path d="M 730 226 Q 764 202 802 214" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <g transform="translate(804 316) rotate(-24)">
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

      <!-- Right Arm Reaching Out to Present Birthday Cupcake -->
      <path d="M 546 448 C 598 462 648 494 686 516 C 708 528 696 564 666 556 C 624 544 584 522 544 502 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Legs & Forward-Facing Paws with Sock Cuffs -->
      <path d="M 360 594 L 420 594 L 420 674 C 438 676 454 686 454 702 C 454 716 436 722 406 722 L 378 722 C 362 722 356 710 356 694 Z" fill="#ffffff" ${LINE}/>
      <path d="M 356 664 L 420 664 L 420 674 C 438 676 454 686 454 702 C 454 716 436 722 406 722 L 378 722 C 362 722 356 710 356 694 Z" fill="#ffffff" ${THIN}/>

      <path d="M 456 594 L 516 594 L 516 674 C 534 676 550 686 550 702 C 550 716 532 722 502 722 L 474 722 C 458 722 452 710 452 694 Z" fill="#ffffff" ${LINE}/>
      <path d="M 452 664 L 516 664 L 516 674 C 534 676 550 686 550 702 C 550 716 532 722 502 722 L 474 722 C 458 722 452 710 452 694 Z" fill="#ffffff" ${THIN}/>

      <!-- Chilli's Tall Soft-Tipped Red Heeler Ears -->
      <path d="M 338 228 L 322 104 Q 322 70 354 92 L 428 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 352 206 L 342 128 Q 342 112 360 126 L 406 178 Z" fill="#ffffff" ${THIN}/>
      <path d="M 472 178 L 542 92 Q 572 70 570 104 L 556 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 492 178 L 534 126 Q 550 112 548 128 L 540 206 Z" fill="#ffffff" ${THIN}/>

      <!-- Chilli's Sleek Graceful Rounded-Rectangle Body -->
      <rect x="324" y="174" width="234" height="440" rx="82" fill="#ffffff" ${LINE}/>

      <!-- Chilli's Tummy Patch -->
      <ellipse cx="458" cy="526" rx="68" ry="76" fill="#ffffff" ${THIN}/>

      <!-- Chilli's Distinct Red-Heeler Eye Mask Patches & Forehead Stripe -->
      <path d="M 326 250 C 326 202 360 178 408 178 L 444 178 L 444 324 L 326 324 Z" fill="#ffffff" ${THIN}/>
      <path d="M 480 178 L 504 178 C 540 178 556 206 556 250 L 556 324 L 480 324 Z" fill="#ffffff" ${THIN}/>

      <!-- Sleek Sweet Eyebrows -->
      <rect x="392" y="200" width="46" height="18" rx="9" transform="rotate(-7 415 209)" fill="#ffffff" ${THIN}/>
      <rect x="478" y="200" width="44" height="18" rx="9" transform="rotate(7 500 209)" fill="#ffffff" ${THIN}/>

      <!-- Touching Warm Eyes with Sleek Curved Lashes -->
      <ellipse cx="436" cy="278" rx="29" ry="39" fill="#ffffff" ${THIN}/>
      <ellipse cx="494" cy="278" rx="29" ry="39" fill="#ffffff" ${THIN}/>
      <ellipse cx="444" cy="280" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="440" cy="272" r="4.5" fill="#ffffff"/>
      <ellipse cx="502" cy="280" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="498" cy="272" r="4.5" fill="#ffffff"/>
      <!-- Sleek Graceful Eyelashes -->
      <path d="M 408 258 Q 396 248 390 242 M 412 248 Q 402 238 398 232" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 522 258 Q 534 248 540 242 M 518 248 Q 528 238 532 232" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>

      <!-- Smooth Protruding 3/4 Muzzle, Neat Nose & Warm Loving Smile -->
      <path d="M 380 320 Q 472 298 558 318 C 596 328 598 378 568 396 C 534 416 442 418 400 398 C 368 384 366 336 380 320 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="540" cy="328" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="533" cy="323" rx="7.5" ry="4.5" fill="#2b2236"/>
      <path d="M 436 368 Q 486 400 538 368" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Gentle Left Near Arm -->
      <path d="M 342 454 C 292 474 274 526 306 556 C 326 574 354 556 350 526 Z" fill="#ffffff" ${LINE}/>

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

      <!-- BLUEY JUMPING ON THE LEFT (Authentic 3/4 View Facing Balloon!) -->
      <g transform="translate(274 494) rotate(12)">
        <!-- Wagging Tail -->
        <path d="M -82 68 C -144 82 -178 48 -164 14 C -154 -8 -124 0 -118 22 C -112 40 -100 50 -76 52 Z" fill="#ffffff" ${LINE}/>
        <!-- Far Right Reaching Arm Up Toward Balloon -->
        <path d="M 64 -18 C 114 -68 128 -134 98 -150 C 74 -162 54 -130 62 -96 C 66 -72 56 -46 42 -32 Z" fill="#ffffff" ${LINE}/>
        <!-- Jumping Legs with Little Paws -->
        <rect x="-64" y="102" width="46" height="84" rx="22" transform="rotate(14 -41 144)" fill="#ffffff" ${LINE}/>
        <rect x="20" y="96" width="46" height="84" rx="22" transform="rotate(-18 43 138)" fill="#ffffff" ${LINE}/>
        <!-- Soft-Tipped Pointy Ears -->
        <path d="M -72 -114 L -84 -200 Q -84 -224 -62 -208 L -8 -144 Z" fill="#ffffff" ${LINE}/>
        <path d="M -62 -128 L -70 -180 Q -70 -192 -58 -182 L -24 -144 Z" fill="#ffffff" ${THIN}/>
        <path d="M 16 -144 L 68 -208 Q 90 -224 88 -200 L 76 -114 Z" fill="#ffffff" ${LINE}/>
        <path d="M 32 -144 L 62 -182 Q 74 -192 72 -180 L 66 -128 Z" fill="#ffffff" ${THIN}/>
        <!-- Body -->
        <rect x="-82" y="-146" width="164" height="274" rx="58" fill="#ffffff" ${LINE}/>
        <ellipse cx="10" cy="60" rx="48" ry="50" fill="#ffffff" ${THIN}/>
        <!-- Curved Eye Patches -->
        <path d="M -80 -96 C -80 -126 -58 -142 -26 -142 L -2 -142 L -2 -44 L -80 -44 Z" fill="#ffffff" ${THIN}/>
        <path d="M 24 -142 L 42 -142 C 68 -142 80 -122 80 -96 L 80 -44 L 24 -44 Z" fill="#ffffff" ${THIN}/>
        <!-- Touching Oval Eyes Looking Up at Balloon! -->
        <ellipse cx="-6" cy="-76" rx="21" ry="29" fill="#ffffff" ${THIN}/>
        <ellipse cx="36" cy="-76" rx="21" ry="29" fill="#ffffff" ${THIN}/>
        <ellipse cx="2" cy="-84" rx="8" ry="12" fill="#2b2236"/>
        <ellipse cx="44" cy="-84" rx="8" ry="12" fill="#2b2236"/>
        <!-- Protruding 3/4 Snout, Nose & Big Excited Laugh -->
        <path d="M -44 -44 Q 20 -60 80 -44 C 110 -36 110 2 86 16 C 60 30 -6 30 -36 16 C -58 6 -58 -32 -44 -44 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="68" cy="-38" rx="20" ry="14" fill="#ffffff" ${LINE}/>
        <path d="M -12 -14 Q 32 20 72 -14 Q 32 -4 -12 -14 Z" fill="#ffffff" ${THIN}/>
        <!-- Left Near Arm Reaching Up -->
        <path d="M -66 -14 C -112 -64 -122 -124 -94 -142 C -72 -154 -52 -126 -58 -94 C -62 -70 -56 -44 -44 -28 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- BINGO JUMPING ON THE RIGHT (Authentic 3/4 View Facing Left Toward Balloon!) -->
      <g transform="translate(728 522) rotate(-12)">
        <!-- Wagging Tail -->
        <path d="M 74 58 C 130 70 160 40 148 10 C 140 -10 112 -4 106 16 C 100 32 90 42 70 44 Z" fill="#ffffff" ${LINE}/>
        <!-- Far Left Reaching Arm Up Toward Balloon -->
        <path d="M -58 -16 C -102 -64 -114 -124 -86 -140 C -64 -152 -46 -124 -52 -92 C -56 -68 -50 -44 -38 -28 Z" fill="#ffffff" ${LINE}/>
        <!-- Jumping Legs -->
        <rect x="-56" y="88" width="42" height="76" rx="20" transform="rotate(18 -35 126)" fill="#ffffff" ${LINE}/>
        <rect x="14" y="92" width="42" height="76" rx="20" transform="rotate(-14 35 130)" fill="#ffffff" ${LINE}/>
        <!-- Shorter Soft-Tipped Bingo Ears -->
        <path d="M -64 -102 L -74 -174 Q -74 -196 -52 -182 L -8 -130 Z" fill="#ffffff" ${LINE}/>
        <path d="M -54 -116 L -60 -158 Q -60 -170 -48 -160 L -22 -130 Z" fill="#ffffff" ${THIN}/>
        <path d="M 10 -130 L 54 -182 Q 76 -196 74 -174 L 64 -102 Z" fill="#ffffff" ${LINE}/>
        <path d="M 24 -130 L 48 -160 Q 60 -170 58 -158 L 54 -116 Z" fill="#ffffff" ${THIN}/>
        <!-- Chubbier Smaller Body -->
        <rect x="-74" y="-130" width="148" height="244" rx="56" fill="#ffffff" ${LINE}/>
        <ellipse cx="-8" cy="52" rx="42" ry="44" fill="#ffffff" ${THIN}/>
        <!-- Curved Eye Patches -->
        <path d="M -72 -84 C -72 -110 -56 -126 -30 -126 L -18 -126 L -18 -38 L -72 -38 Z" fill="#ffffff" ${THIN}/>
        <path d="M 6 -126 L 26 -126 C 54 -126 72 -112 72 -84 L 72 -38 L 6 -38 Z" fill="#ffffff" ${THIN}/>
        <!-- Touching Oval Eyes Looking Up at Balloon! -->
        <ellipse cx="-32" cy="-68" rx="19" ry="26" fill="#ffffff" ${THIN}/>
        <ellipse cx="6" cy="-68" rx="19" ry="26" fill="#ffffff" ${THIN}/>
        <ellipse cx="-38" cy="-76" rx="7.5" ry="11" fill="#2b2236"/>
        <ellipse cx="0" cy="-76" rx="7.5" ry="11" fill="#2b2236"/>
        <!-- Protruding 3/4 Snout Facing Left, Nose & Joyful Laugh -->
        <path d="M 40 -38 Q -18 -54 -72 -38 C -98 -30 -98 4 -76 16 C -52 28 8 28 34 16 C 54 6 54 -28 40 -38 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="-62" cy="-32" rx="18" ry="13" fill="#ffffff" ${LINE}/>
        <path d="M -64 -10 Q -26 20 12 -10 Q -26 -2 -64 -10 Z" fill="#ffffff" ${THIN}/>
        <!-- Right Near Arm Reaching Up -->
        <path d="M 60 -16 C 100 -60 108 -116 82 -132 C 60 -144 44 -116 52 -86 C 56 -64 50 -42 38 -28 Z" fill="#ffffff" ${LINE}/>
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

      <!-- Cheerful Playroom Sparkles -->
      <path d="M 116 112 L 128 142 L 160 146 L 136 168 L 142 200 L 116 182 L 90 200 L 96 168 L 72 146 L 104 142 Z" fill="#ffffff" ${THIN}/>
      <path d="M 884 114 L 896 144 L 928 148 L 904 170 L 910 202 L 884 184 L 858 202 L 864 170 L 840 148 L 872 144 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy Living Room Oval Rug -->
      <ellipse cx="500" cy="676" rx="436" ry="88" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="676" rx="368" ry="58" fill="#ffffff" ${THIN}/>

      <!-- === GRANNY JANET (BLUEY ON LEFT, FACING 3/4 RIGHT) === -->
      <!-- Bluey's Little Feet Peeking Under Blanket -->
      <path d="M 226 610 L 274 610 L 274 662 C 288 664 298 672 298 684 C 298 694 284 700 262 700 L 240 700 C 228 700 222 690 222 678 Z" fill="#ffffff" ${LINE}/>
      <path d="M 314 610 L 362 610 L 362 662 C 376 664 386 672 386 684 C 386 694 372 700 350 700 L 328 700 C 316 700 310 690 310 678 Z" fill="#ffffff" ${LINE}/>

      <!-- Granny Wooden Walking Cane Held Out Left! -->
      <path d="M 116 476 C 116 426 168 426 168 476 L 168 492 L 146 492 L 146 474 C 146 456 138 456 138 474 L 138 696 L 116 696 Z" fill="#ffffff" ${LINE}/>

      <!-- Bluey's Pointy Ears Tenting Up Under Her Polka-Dot Blanket! -->
      <!-- Main Flowing Draped Polka-Dot Blanket / Shawl Over Bluey's Head & Body -->
      <path d="M 192 260 L 184 146 Q 186 116 214 134 L 284 190 L 324 190 L 386 136 Q 412 118 412 148 L 414 260 C 430 342 442 478 446 616 Q 302 648 158 616 C 162 478 176 342 192 260 Z" fill="#ffffff" ${LINE}/>

      <!-- Fun Polka Dots on Janet's Blanket -->
      <circle cx="212" cy="486" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="302" cy="542" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="386" cy="492" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="232" cy="578" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="378" cy="580" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="210" cy="396" r="18" fill="#ffffff" ${THIN}/>

      <!-- Bluey's Rectangular Face Peeking Out Under the Draped Blanket Hood! -->
      <path d="M 232 232 Q 324 206 402 238 L 406 392 C 406 428 368 446 318 446 C 266 446 232 426 232 392 Z" fill="#ffffff" ${LINE}/>
      <!-- Bluey's Eye Patches Peeking Under the Blanket -->
      <path d="M 234 252 Q 272 224 316 224 L 316 340 L 234 340 Z" fill="#ffffff" ${THIN}/>
      <path d="M 346 226 Q 378 228 402 246 L 404 340 L 346 340 Z" fill="#ffffff" ${THIN}/>
      <!-- Blanket Fold Draped Under Chin -->
      <path d="M 218 408 Q 318 468 418 410 L 424 452 Q 318 504 212 452 Z" fill="#ffffff" ${THIN}/>

      <!-- Bluey's Protruding 3/4 Dog Snout & Happy Cheeky Granny Smile! -->
      <path d="M 278 344 Q 354 326 426 344 C 458 354 458 398 430 412 C 400 426 322 428 288 412 C 262 398 262 358 278 344 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="408" cy="352" rx="22" ry="15" fill="#ffffff" ${LINE}/>
      <path d="M 318 380 Q 368 412 414 380" fill="none" stroke="#2b2236" stroke-width="7.5" stroke-linecap="round"/>

      <!-- GIANT OVERSIZED ROUND GRANNY SPECTACLES ON JANET! -->
      <circle cx="294" cy="304" r="42" fill="#ffffff" ${LINE}/>
      <circle cx="294" cy="304" r="27" fill="#ffffff" ${THIN}/>
      <circle cx="380" cy="304" r="42" fill="#ffffff" ${LINE}/>
      <circle cx="380" cy="304" r="27" fill="#ffffff" ${THIN}/>
      <path d="M 336 304 L 338 304" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="300" cy="304" rx="9" ry="13" fill="#2b2236"/>
      <circle cx="296" cy="298" r="3.5" fill="#ffffff"/>
      <ellipse cx="386" cy="304" rx="9" ry="13" fill="#2b2236"/>
      <circle cx="382" cy="298" r="3.5" fill="#ffffff"/>

      <!-- Bluey's Paw Peeking Out Holding Cane + Cute Granny Purse on Other Paw! -->
      <path d="M 196 472 C 166 472 138 468 122 478 C 106 490 116 520 144 518 C 166 516 186 514 206 508 Z" fill="#ffffff" ${LINE}/>
      <!-- Granny Handbag / Purse -->
      <path d="M 426 488 C 426 446 474 446 474 488" fill="none" ${LINE}/>
      <path d="M 404 488 L 496 488 L 504 568 C 504 580 492 588 478 588 L 422 588 C 408 588 396 580 396 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 404 488 Q 450 532 496 488" fill="none" ${THIN}/>
      <circle cx="450" cy="518" r="11" fill="#ffffff" ${THIN}/>
      <path d="M 412 462 C 432 456 462 458 466 482 C 468 500 442 508 420 502 Z" fill="#ffffff" ${LINE}/>

      <!-- === GRANNY RITA (BINGO ON RIGHT, SMALLER, FACING 3/4 LEFT, HOLDING BAKED BEANS!) === -->
      <!-- Bingo's Little Feet Peeking Under Blanket -->
      <path d="M 622 618 L 666 618 L 666 666 C 652 668 642 676 642 686 C 642 696 656 702 676 702 L 696 702 C 708 702 714 692 714 680 Z" fill="#ffffff" ${LINE}/>
      <path d="M 704 618 L 748 618 L 748 666 C 734 668 724 676 724 686 C 724 696 738 702 758 702 L 778 702 C 790 702 796 692 796 680 Z" fill="#ffffff" ${LINE}/>

      <!-- Bingo's Shorter Ears Tenting Up Under Her Striped Cozy Granny Blanket! -->
      <path d="M 588 292 L 580 202 Q 582 174 608 192 L 664 234 L 710 234 L 766 192 Q 792 174 794 202 L 796 292 C 812 368 824 494 828 624 Q 692 652 556 624 C 560 494 574 368 588 292 Z" fill="#ffffff" ${LINE}/>

      <!-- Patterned Striped Hem & Scallop Band on Rita's Blanket -->
      <path d="M 562 548 Q 692 572 822 548 L 828 624 Q 692 652 556 624 Z" fill="#ffffff" ${THIN}/>
      <path d="M 570 492 Q 692 514 814 492 L 820 532 Q 692 554 564 532 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Rectangular Face Peeking Out Under the Draped Blanket Hood! -->
      <path d="M 594 274 Q 672 248 756 270 L 756 416 C 756 448 724 466 676 466 C 628 466 594 448 594 416 Z" fill="#ffffff" ${LINE}/>
      <!-- Bingo's Red-Heeler Eye Patches Under Blanket -->
      <path d="M 596 286 Q 624 268 652 268 L 652 368 L 596 368 Z" fill="#ffffff" ${THIN}/>
      <path d="M 680 266 Q 722 266 754 288 L 754 368 L 680 368 Z" fill="#ffffff" ${THIN}/>
      <!-- Blanket Fold Draped Under Chin -->
      <path d="M 582 432 Q 678 486 774 432 L 778 470 Q 678 518 576 470 Z" fill="#ffffff" ${THIN}/>

      <!-- Bingo's Protruding 3/4 Dog Snout (Facing Left) & Silly Granny Smile! -->
      <path d="M 716 370 Q 644 352 576 370 C 546 378 546 420 572 434 C 600 448 674 448 706 434 C 730 420 730 382 716 370 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="592" cy="378" rx="20" ry="14" fill="#ffffff" ${LINE}/>
      <path d="M 588 406 Q 634 434 680 406" fill="none" stroke="#2b2236" stroke-width="7.5" stroke-linecap="round"/>

      <!-- GIANT OVERSIZED ROUND GRANNY SPECTACLES ON RITA! -->
      <circle cx="620" cy="336" r="39" fill="#ffffff" ${LINE}/>
      <circle cx="620" cy="336" r="25" fill="#ffffff" ${THIN}/>
      <circle cx="700" cy="336" r="39" fill="#ffffff" ${LINE}/>
      <circle cx="700" cy="336" r="25" fill="#ffffff" ${THIN}/>
      <path d="M 659 336 L 661 336" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="614" cy="336" rx="8.5" ry="12" fill="#2b2236"/>
      <circle cx="610" cy="330" r="3.5" fill="#ffffff"/>
      <ellipse cx="694" cy="336" rx="8.5" ry="12" fill="#2b2236"/>
      <circle cx="690" cy="330" r="3.5" fill="#ffffff"/>

      <!-- Rita's Paw Holding Up Giant Can of Baked Beans! -->
      <path d="M 792 478 C 830 464 862 438 874 410 C 884 386 916 400 906 432 C 892 478 850 516 798 526 Z" fill="#ffffff" ${LINE}/>
      <rect x="816" y="294" width="104" height="126" rx="14" fill="#ffffff" ${LINE}/>
      <ellipse cx="868" cy="296" rx="52" ry="18" fill="#ffffff" ${LINE}/>
      <rect x="816" y="330" width="104" height="62" fill="#ffffff" ${THIN}/>
      <ellipse cx="850" cy="360" rx="14" ry="10" transform="rotate(-20 850 360)" fill="#ffffff" ${THIN}/>
      <ellipse cx="886" cy="364" rx="14" ry="10" transform="rotate(20 886 364)" fill="#ffffff" ${THIN}/>

      <!-- Couple Funny Spilled Baked Beans on the Rug ("I slipped on mah beans!") -->
      <ellipse cx="520" cy="698" rx="16" ry="10" transform="rotate(-18 520 698)" fill="#ffffff" ${THIN}/>
      <ellipse cx="556" cy="712" rx="15" ry="9" transform="rotate(22 556 712)" fill="#ffffff" ${THIN}/>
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

      <!-- Energetic Toddler Chaos Stars & Sparkles -->
      <path d="M 134 152 L 150 192 L 192 198 L 160 226 L 168 268 L 134 246 L 100 268 L 108 226 L 76 198 L 118 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 866 152 L 882 192 L 924 198 L 892 226 L 900 268 L 866 246 L 832 268 L 840 226 L 808 198 L 850 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 152 468 L 162 494 L 188 500 L 162 508 L 152 534 L 142 508 L 116 500 L 142 494 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 468 L 858 494 L 884 500 L 858 508 L 848 534 L 838 508 L 812 500 L 838 494 Z" fill="#ffffff" ${THIN}/>

      <!-- Bouncy Playroom Mat -->
      <ellipse cx="500" cy="712" rx="344" ry="52" fill="#ffffff" ${LINE}/>

      <!-- Muffin's Fluffy Wagging Tail -->
      <path d="M 392 604 C 330 594 284 544 294 498 C 302 468 338 468 350 494 C 360 516 370 544 402 558 Z" fill="#ffffff" ${LINE}/>

      <!-- Stubby Toddler Legs with Forward-Facing Paws -->
      <path d="M 418 614 L 470 614 L 470 676 C 484 678 498 688 498 702 C 498 714 482 720 456 720 L 434 720 C 420 720 414 708 414 694 Z" fill="#ffffff" ${LINE}/>
      <path d="M 518 614 L 570 614 L 570 676 C 584 678 598 688 598 702 C 598 714 582 720 556 720 L 534 720 C 520 720 514 708 514 694 Z" fill="#ffffff" ${LINE}/>

      <!-- Muffin's Stubby Toddler Arms Reaching Up Outside the Cone! -->
      <path d="M 392 522 C 332 514 276 478 272 436 C 270 408 306 400 322 426 C 336 450 356 470 398 482 Z" fill="#ffffff" ${LINE}/>
      <path d="M 608 522 C 668 514 724 478 728 436 C 730 408 694 400 678 426 C 664 450 644 470 602 482 Z" fill="#ffffff" ${LINE}/>

      <!-- Muffin's Chubby Toddler Heeler Lower Body & Iconic Grey Spots -->
      <path d="M 390 460 L 610 460 L 610 578 C 610 626 564 646 500 646 C 436 646 390 626 390 578 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="446" cy="566" rx="34" ry="32" fill="#ffffff" ${THIN}/>
      <ellipse cx="564" cy="576" rx="28" ry="26" fill="#ffffff" ${THIN}/>

      <!-- === ICONIC WIDE FLARED VET LAMPSHADE CONE (BACK FUNNEL) === -->
      <!-- Wide Elliptical Outer Cone Shell Framing Muffin's Whole Head! -->
      <path d="M 224 274 C 224 142 776 142 776 274 L 634 468 Q 500 508 366 468 Z" fill="#ffffff" ${LINE}/>
      <!-- Subtle Flared Plastic Cone Panel Seams -->
      <path d="M 332 192 L 414 474" fill="none" ${THIN}/>
      <path d="M 668 192 L 586 474" fill="none" ${THIN}/>
      <!-- Cone Neck Fastener Tabs -->
      <rect x="466" y="458" width="68" height="26" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Muffin's Soft-Tipped Dark Grey Pointy Ears Framed Inside the Wide Cone! -->
      <path d="M 396 244 L 378 134 Q 378 104 408 124 L 474 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 410 226 L 398 158 Q 398 142 414 154 L 454 202 Z" fill="#ffffff" ${THIN}/>
      <path d="M 516 202 L 582 124 Q 612 104 610 134 L 594 244 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 202 L 576 154 Q 592 142 590 158 L 580 226 Z" fill="#ffffff" ${THIN}/>

      <!-- Muffin's Scruffy White-and-Grey Heeler Head Inside the Cone -->
      <path d="M 392 268 C 392 214 432 196 496 196 C 562 196 600 214 600 268 L 604 374 C 604 422 560 448 498 448 C 434 448 390 422 390 374 Z" fill="#ffffff" ${LINE}/>

      <!-- Muffin's Signature Grey Heeler Eye Mask Patches & Forehead Blaze -->
      <path d="M 392 272 C 392 228 422 202 464 202 L 494 202 L 494 334 L 392 334 Z" fill="#ffffff" ${THIN}/>
      <path d="M 526 202 L 548 202 C 580 202 598 228 598 272 L 598 334 L 526 334 Z" fill="#ffffff" ${THIN}/>

      <!-- Cheeky Raised Toddler Eyebrows -->
      <rect x="444" y="218" width="44" height="19" rx="9.5" transform="rotate(-10 466 227)" fill="#ffffff" ${THIN}/>
      <rect x="526" y="218" width="42" height="19" rx="9.5" transform="rotate(10 547 227)" fill="#ffffff" ${THIN}/>

      <!-- Touching Big Wide Cheeky Eyes -->
      <ellipse cx="482" cy="292" rx="28" ry="37" fill="#ffffff" ${THIN}/>
      <ellipse cx="538" cy="292" rx="28" ry="37" fill="#ffffff" ${THIN}/>
      <ellipse cx="490" cy="294" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="486" cy="286" r="4.5" fill="#ffffff"/>
      <ellipse cx="544" cy="294" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="540" cy="286" r="4.5" fill="#ffffff"/>

      <!-- Protruding 3/4 Muffin Snout, Nose & Big Cheeky Toddler Grin -->
      <path d="M 432 332 Q 518 312 598 330 C 632 340 634 388 604 406 C 572 424 488 426 446 408 C 416 392 414 346 432 332 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="580" cy="340" rx="25" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="573" cy="335" rx="7" ry="4.5" fill="#2b2236"/>
      <path d="M 472 368 Q 532 412 586 368 Q 532 382 472 368 Z" fill="#ffffff" ${THIN}/>

      <!-- === FRONT CURVED RIM OF FLARED VET CONE (WRAPPING 360° UNDER CHIN!) === -->
      <path d="M 224 274 C 244 402 368 476 500 476 C 632 476 756 402 776 274 L 748 332 C 708 446 616 510 500 510 C 384 510 292 446 252 332 Z" fill="#ffffff" ${LINE}/>
      <!-- Neck Collar Rim Band -->
      <path d="M 384 468 Q 500 498 616 468 L 606 500 Q 500 528 394 500 Z" fill="#ffffff" ${THIN}/>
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

      <!-- Soft Play Meadow -->
      <path d="M -10 644 Q 260 606 500 632 Q 760 658 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Puppy Tail Wagging High! -->
      <path d="M 678 474 C 742 454 786 398 768 358 C 756 332 722 338 716 364 C 710 388 702 418 666 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 716 364 C 722 338 756 332 768 358 C 774 374 770 390 760 404 L 716 394 C 714 382 714 372 716 364 Z" fill="#ffffff" ${THIN}/>

      <!-- Back-Far & Front-Far Legs with Cute Sock Cuffs! -->
      <path d="M 616 544 L 672 544 L 672 642 C 672 662 658 674 636 674 L 614 674 C 598 674 590 664 594 652 C 598 640 608 634 616 632 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 614 L 672 614 L 672 642 C 672 662 658 674 636 674 L 614 674 C 598 674 590 664 594 652 C 598 640 608 634 616 632 Z" fill="#ffffff" ${THIN}/>

      <path d="M 444 546 L 500 546 L 500 644 C 500 664 486 676 464 676 L 442 676 C 426 676 418 666 422 654 C 426 642 436 636 444 634 Z" fill="#ffffff" ${LINE}/>
      <path d="M 444 616 L 500 616 L 500 644 C 500 664 486 676 464 676 L 442 676 C 426 676 418 666 422 654 C 426 642 436 636 444 634 Z" fill="#ffffff" ${THIN}/>

      <!-- Plump Puppy Body on All Fours -->
      <rect x="380" y="426" width="322" height="170" rx="80" fill="#ffffff" ${LINE}/>
      <!-- Cute Back Spot -->
      <ellipse cx="584" cy="480" rx="54" ry="38" fill="#ffffff" ${THIN}/>

      <!-- Near Back & Front Legs with Cute Sock Cuffs! -->
      <path d="M 548 556 L 606 556 L 606 658 C 606 678 592 690 568 690 L 544 690 C 526 690 518 680 522 666 C 526 654 538 648 548 646 Z" fill="#ffffff" ${LINE}/>
      <path d="M 548 626 L 606 626 L 606 658 C 606 678 592 690 568 690 L 544 690 C 526 690 518 680 522 666 C 526 654 538 648 548 646 Z" fill="#ffffff" ${THIN}/>

      <path d="M 376 556 L 434 556 L 434 658 C 434 678 420 690 396 690 L 372 690 C 354 690 346 680 350 666 C 354 654 366 648 376 646 Z" fill="#ffffff" ${LINE}/>
      <path d="M 376 626 L 434 626 L 434 658 C 434 678 420 690 396 690 L 372 690 C 354 690 346 680 350 666 C 354 654 366 648 376 646 Z" fill="#ffffff" ${THIN}/>

      <!-- Baby Socks' Big Cute Soft-Tipped Puppy Ears -->
      <path d="M 348 308 L 328 196 Q 328 164 358 184 L 428 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 362 288 L 348 220 Q 348 204 366 216 L 408 258 Z" fill="#ffffff" ${THIN}/>
      <path d="M 454 258 L 524 184 Q 554 164 552 196 L 534 308 Z" fill="#ffffff" ${LINE}/>
      <path d="M 474 258 L 516 216 Q 532 204 530 220 L 520 288 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Adorable Baby Puppy Head (3/4 Facing Slightly Left!) -->
      <rect x="330" y="252" width="218" height="220" rx="78" fill="#ffffff" ${LINE}/>

      <!-- Cute Heeler Eye Patches & Forehead Blaze -->
      <path d="M 332 322 C 332 280 356 256 388 256 L 402 256 L 402 378 L 332 378 Z" fill="#ffffff" ${THIN}/>
      <path d="M 434 256 L 480 256 C 518 256 546 280 546 322 L 546 378 L 434 378 Z" fill="#ffffff" ${THIN}/>

      <!-- Touching Big Innocent Baby Eyes -->
      <ellipse cx="390" cy="340" rx="27" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="444" cy="340" rx="27" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="384" cy="344" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="380" cy="336" r="4.5" fill="#ffffff"/>
      <ellipse cx="438" cy="344" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="434" cy="336" r="4.5" fill="#ffffff"/>

      <!-- Chunky Toy Bone Held Cleanly in Socks' Puppy Mouth! -->
      <!-- Left Bone Knob -->
      <path d="M 206 476 C 182 476 172 448 190 432 C 172 416 182 388 206 388 C 230 388 240 406 242 418 L 340 418 L 340 446 L 242 446 C 240 458 230 476 206 476 Z" fill="#ffffff" ${LINE}/>
      <!-- Right Bone Knob -->
      <path d="M 442 476 C 466 476 476 448 458 432 C 476 416 466 388 442 388 C 418 388 408 406 406 418 L 366 418 L 366 446 L 406 446 C 408 458 418 476 442 476 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Protruding Baby Snout & Puppy Nose Closing Around the Bone! -->
      <path d="M 490 380 Q 410 362 332 380 C 296 390 296 436 326 452 C 356 466 440 468 476 452 C 504 438 506 394 490 380 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="348" cy="388" rx="25" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="342" cy="383" rx="7" ry="4.5" fill="#2b2236"/>
      <!-- Little Happy Chomp Mouth Line Holding the Bone -->
      <path d="M 332 426 Q 374 446 416 426" fill="none" stroke="#2b2236" stroke-width="7.5" stroke-linecap="round"/>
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

      <!-- Big Cheerful Brisbane Sun & Rays -->
      <circle cx="136" cy="120" r="50" fill="#ffffff" ${LINE}/>
      <path d="M 136 44 L 148 62 L 124 62 Z" fill="#ffffff" ${THIN}/>
      <path d="M 136 196 L 148 178 L 124 178 Z" fill="#ffffff" ${THIN}/>
      <path d="M 60 120 L 78 108 L 78 132 Z" fill="#ffffff" ${THIN}/>
      <path d="M 212 120 L 194 108 L 194 132 Z" fill="#ffffff" ${THIN}/>
      <path d="M 82 66 L 102 72 L 88 88 Z" fill="#ffffff" ${THIN}/>
      <path d="M 190 66 L 184 88 L 170 72 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Sky Clouds -->
      <path d="M 254 170 C 234 170 228 142 248 130 C 248 100 286 86 314 104 C 336 82 386 92 390 122 C 416 126 424 160 402 170 Z" fill="#ffffff" ${LINE}/>
      <path d="M 684 150 C 664 150 658 122 678 110 C 678 80 716 66 744 84 C 766 62 816 72 820 102 C 846 106 854 140 832 150 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Sunny Brisbane Hilltop -->
      <path d="M -10 622 Q 250 526 500 546 Q 750 566 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Winding Garden Path Down the Hill -->
      <path d="M 412 612 C 406 672 362 734 322 810 L 578 810 C 550 734 512 672 506 612 Z" fill="#ffffff" ${LINE}/>

      <!-- MASSIVE ICONIC POINCIANA TREE ARCHING OVER THE RIGHT SIDE! -->
      <path d="M 818 592 C 824 522 830 454 830 388 L 878 388 C 880 456 890 524 902 596 Z" fill="#ffffff" ${LINE}/>
      <path d="M 702 396 C 656 396 644 334 684 310 C 676 248 746 212 802 242 C 846 196 938 220 946 284 C 986 300 982 384 926 396 Z" fill="#ffffff" ${LINE}/>
      <!-- Lush Poinciana Blossom Clusters -->
      <circle cx="742" cy="316" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="826" cy="284" r="28" fill="#ffffff" ${THIN}/>
      <circle cx="904" cy="336" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="804" cy="356" r="20" fill="#ffffff" ${THIN}/>

      <!-- Garden Bushes Framing Left -->
      <path d="M 52 604 C 32 604 24 562 56 548 C 56 508 108 494 140 518 C 168 498 214 520 208 558 C 230 568 224 604 196 604 Z" fill="#ffffff" ${LINE}/>

      <!-- === ICONIC BRISBANE QUEENSLANDER HEELER HOUSE === -->
      <!-- Brick Chimney -->
      <rect x="614" y="208" width="48" height="96" rx="6" fill="#ffffff" ${LINE}/>
      <rect x="606" y="196" width="64" height="22" rx="6" fill="#ffffff" ${LINE}/>

      <!-- Under-House Queenslander Timber Stilts & Lattice Base -->
      <rect x="188" y="566" width="538" height="52" fill="#ffffff" ${LINE}/>
      <path d="M 244 566 L 244 618 M 302 566 L 302 618 M 360 566 L 360 618 M 560 566 L 560 618 M 618 566 L 618 618 M 676 566 L 676 618" fill="none" ${THIN}/>

      <!-- Main Weatherboard House Body -->
      <rect x="176" y="362" width="562" height="206" fill="#ffffff" ${LINE}/>

      <!-- Wide Pitched Queenslander Corrugated Roof -->
      <polygon points="122,374 268,236 648,236 786,374" fill="#ffffff" ${LINE}/>
      <!-- Iconic Central Gable Peak Above Front Porch -->
      <polygon points="326,374 458,192 590,374" fill="#ffffff" ${LINE}/>
      <!-- Decorative Round Attic Gable Window & Timber Finial -->
      <circle cx="458" cy="296" r="32" fill="#ffffff" ${LINE}/>
      <path d="M 458 264 L 458 328 M 426 296 L 490 296" fill="none" ${THIN}/>
      <!-- Left Bay-Window Wing Gable! -->
      <polygon points="146,374 242,276 338,374" fill="#ffffff" ${LINE}/>

      <!-- Projecting Left Bay Window with Timber Hood & Casement Panes -->
      <rect x="196" y="400" width="112" height="92" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 234 400 L 234 492 M 272 400 L 272 492 M 196 446 L 308 446" fill="none" ${THIN}/>
      <!-- Window Sunhood -->
      <polygon points="184,404 206,378 298,378 320,404" fill="#ffffff" ${THIN}/>

      <!-- Right Veranda French Window -->
      <rect x="606" y="400" width="84" height="92" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 648 400 L 648 492 M 606 446 L 690 446" fill="none" ${THIN}/>

      <!-- Front Arched Double Veranda Door -->
      <path d="M 412 554 L 412 436 A 46 46 0 0 1 504 436 L 504 554 Z" fill="#ffffff" ${LINE}/>
      <path d="M 458 390 L 458 554" fill="none" ${THIN}/>
      <circle cx="442" cy="488" r="6.5" fill="#2b2236"/>
      <circle cx="474" cy="488" r="6.5" fill="#2b2236"/>

      <!-- Wrap-Around Queenslander Veranda Railings -->
      <rect x="176" y="494" width="204" height="62" fill="#ffffff" ${LINE}/>
      <path d="M 216 494 L 216 556 M 256 494 L 256 556 M 296 494 L 296 556 M 336 494 L 336 556" fill="none" ${THIN}/>
      <rect x="536" y="494" width="202" height="62" fill="#ffffff" ${LINE}/>
      <path d="M 576 494 L 576 556 M 616 494 L 616 556 M 656 494 L 656 556 M 696 494 L 696 556" fill="none" ${THIN}/>

      <!-- Veranda Columns -->
      <rect x="168" y="374" width="24" height="194" fill="#ffffff" ${LINE}/>
      <rect x="366" y="374" width="24" height="194" fill="#ffffff" ${LINE}/>
      <rect x="526" y="374" width="24" height="194" fill="#ffffff" ${LINE}/>
      <rect x="724" y="374" width="24" height="194" fill="#ffffff" ${LINE}/>

      <!-- Iconic Queenslander Arched Veranda Fretwork Over Entryway -->
      <path d="M 390 422 Q 458 374 526 422 L 526 374 L 390 374 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Front Wooden Veranda Stairs -->
      <rect x="386" y="556" width="144" height="24" rx="4" fill="#ffffff" ${LINE}/>
      <rect x="374" y="580" width="168" height="24" rx="4" fill="#ffffff" ${LINE}/>
      <rect x="362" y="604" width="192" height="26" rx="4" fill="#ffffff" ${LINE}/>

      <!-- Iconic Heeler Front Letterbox / Mailbox Beside the Path! -->
      <rect x="640" y="684" width="22" height="92" rx="6" fill="#ffffff" ${LINE}/>
      <path d="M 604 686 L 604 646 C 604 616 698 616 698 646 L 698 686 Z" fill="#ffffff" ${LINE}/>
      <rect x="624" y="646" width="54" height="18" rx="6" fill="#ffffff" ${THIN}/>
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

      <!-- Dancing Musical Notes & Noisy Sparkles! -->
      <path d="M 154 252 L 154 138 L 210 122 L 210 160 L 180 168 L 180 252 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="150" cy="258" rx="34" ry="24" transform="rotate(-18 150 258)" fill="#ffffff" ${LINE}/>

      <path d="M 796 242 L 796 134 L 892 118 L 892 224 L 868 224 L 868 152 L 820 160 L 820 242 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="788" cy="248" rx="30" ry="22" transform="rotate(-16 788 248)" fill="#ffffff" ${LINE}/>
      <ellipse cx="864" cy="232" rx="30" ry="22" transform="rotate(-16 864 232)" fill="#ffffff" ${LINE}/>

      <!-- Loud Chattermax Sound-Burst Sparkles -->
      <path d="M 148 544 L 160 574 L 190 580 L 160 588 L 148 618 L 136 588 L 106 580 L 136 574 Z" fill="#ffffff" ${THIN}/>
      <path d="M 854 530 L 866 560 L 896 566 L 866 574 L 854 604 L 842 574 L 812 566 L 842 560 Z" fill="#ffffff" ${THIN}/>
      <path d="M 244 276 L 284 302 M 234 328 L 274 334 M 756 276 L 716 302 M 766 328 L 726 334" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Ground Stand Shadow Pad -->
      <ellipse cx="500" cy="712" rx="286" ry="46" fill="#ffffff" ${LINE}/>

      <!-- Wild Layered Tufted Owl Crest Feathers on Top! -->
      <path d="M 412 226 C 324 188 308 134 352 124 C 388 118 418 166 442 204 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 226 C 676 188 692 134 648 124 C 612 118 582 166 558 204 Z" fill="#ffffff" ${LINE}/>
      <path d="M 442 202 C 384 134 394 74 440 86 C 468 94 476 146 478 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 202 C 616 134 606 74 560 86 C 532 94 524 146 522 194 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 194 C 462 108 480 58 500 58 C 520 58 538 108 528 194 Z" fill="#ffffff" ${LINE}/>

      <!-- Feathered Flapping Owl Wings! -->
      <path d="M 332 402 C 246 346 174 384 176 442 C 154 468 176 508 214 504 C 206 544 252 572 288 544 C 304 556 330 554 348 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 226 446 C 246 432 284 444 294 476 C 270 492 232 480 226 446 Z" fill="#ffffff" ${THIN}/>

      <path d="M 668 402 C 754 346 826 384 824 442 C 846 468 824 508 786 504 C 794 544 748 572 712 544 C 696 556 670 554 652 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 774 446 C 754 432 716 444 706 476 C 730 492 768 480 774 446 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Cute 3-Toed Bird Toy Feet -->
      <path d="M 392 642 L 352 698 C 344 714 366 724 384 714 L 402 700 L 414 718 C 424 730 446 724 446 706 L 444 688 L 462 706 C 476 716 494 700 480 682 L 456 642 Z" fill="#ffffff" ${LINE}/>
      <path d="M 608 642 L 648 698 C 656 714 634 724 616 714 L 598 700 L 586 718 C 576 730 554 724 554 706 L 556 688 L 538 706 C 524 716 506 700 520 682 L 544 642 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Round Pear-Shaped Chattermax Body with Side Cheek Tufts -->
      <path d="M 326 356 C 326 240 400 184 500 184 C 600 184 674 240 674 356 C 706 468 688 658 500 658 C 312 658 294 468 326 356 Z" fill="#ffffff" ${LINE}/>

      <!-- Colorful Layered Scalloped Belly Feather Bands -->
      <path d="M 368 492 Q 412 528 456 492 Q 500 532 544 492 Q 588 528 632 492 C 638 566 592 628 500 628 C 408 628 362 566 368 492 Z" fill="#ffffff" ${THIN}/>
      <path d="M 382 546 Q 422 576 462 546 Q 500 580 538 546 Q 578 576 618 546 C 604 598 560 630 500 630 C 440 630 396 598 382 546 Z" fill="#ffffff" ${THIN}/>
      <path d="M 412 592 Q 456 616 500 592 Q 544 616 588 592 C 568 622 538 632 500 632 C 462 632 432 622 412 592 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT GOOGLY OWL EYES WITH EXPRESSIVE EYELIDS & LASHES! -->
      <!-- Outer Colorful Eye Rings -->
      <circle cx="422" cy="346" r="78" fill="#ffffff" ${LINE}/>
      <circle cx="578" cy="346" r="78" fill="#ffffff" ${LINE}/>
      <!-- Big White Eye Sclera -->
      <circle cx="422" cy="346" r="56" fill="#ffffff" ${THIN}/>
      <circle cx="578" cy="346" r="56" fill="#ffffff" ${THIN}/>
      <!-- Playful Plastic Upper Eyelids -->
      <path d="M 368 328 Q 422 308 476 328 A 56 56 0 0 0 368 328 Z" fill="#ffffff" ${THIN}/>
      <path d="M 524 328 Q 578 308 632 328 A 56 56 0 0 0 524 328 Z" fill="#ffffff" ${THIN}/>
      <!-- Cute Fan Lashes -->
      <path d="M 358 294 L 336 274 M 378 274 L 362 250 M 642 294 L 664 274 M 622 274 L 638 250" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <!-- Wild Googly Pupils! -->
      <circle cx="436" cy="350" r="23" fill="#2b2236"/>
      <circle cx="428" cy="340" r="8" fill="#ffffff"/>
      <circle cx="564" cy="360" r="23" fill="#2b2236"/>
      <circle cx="556" cy="350" r="8" fill="#ffffff"/>

      <!-- Big Cute Diamond Open Owl Beak -->
      <polygon points="500,398 550,434 500,452 450,434" fill="#ffffff" ${LINE}/>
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
      <path d="M 148 166 L 164 206 L 206 212 L 174 240 L 182 282 L 148 260 L 114 282 L 122 240 L 90 212 L 132 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 858 164 L 874 204 L 916 210 L 884 238 L 892 280 L 858 258 L 824 280 L 832 238 L 800 210 L 842 204 Z" fill="#ffffff" ${LINE}/>
      <path d="M 840 446 L 850 472 L 876 478 L 850 486 L 840 512 L 830 486 L 804 478 L 830 472 Z" fill="#ffffff" ${THIN}/>
      <path d="M 164 488 L 174 514 L 200 520 L 174 528 L 164 554 L 154 528 L 128 520 L 154 514 Z" fill="#ffffff" ${THIN}/>

      <!-- Heeler Living Room Couch Top Behind Puppet Stage! -->
      <path d="M -10 684 C 140 656 320 658 500 666 C 680 658 860 656 1010 684 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M 226 666 L 226 810 M 774 666 L 774 810" fill="none" ${THIN}/>

      <!-- WILD FLOWING WAVY UNICORSE MANE (Layered Fluffy Hair Locks!) -->
      <path d="M 382 204 C 316 172 252 208 262 258 C 216 270 198 326 238 354 C 198 386 206 446 254 460 C 216 500 232 562 284 570 C 266 614 300 656 346 646 L 418 598 L 418 228 Z" fill="#ffffff" ${LINE}/>
      <!-- Inner Wavy Mane Strand Divisions (Colorable Streaks!) -->
      <path d="M 254 314 Q 312 292 368 318" fill="none" ${THIN}/>
      <path d="M 244 410 Q 308 386 364 416" fill="none" ${THIN}/>
      <path d="M 262 508 Q 318 486 368 516" fill="none" ${THIN}/>

      <!-- Curved Sock-Puppet Neck Rising Dynamically from Behind Couch! -->
      <path d="M 328 704 C 324 592 338 486 360 398 L 542 414 C 534 504 544 600 562 704 Z" fill="#ffffff" ${LINE}/>
      <!-- Fluffy Puppet Cuff Band at Base -->
      <path d="M 310 666 C 310 638 346 630 372 648 C 396 626 436 626 456 648 C 482 626 522 626 542 648 C 568 630 596 640 594 670 L 588 716 Q 452 734 316 716 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointy Fuzzy Unicorse Ears -->
      <path d="M 394 232 L 352 128 Q 350 108 372 120 L 462 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 404 214 L 376 154 L 440 196 Z" fill="#ffffff" ${THIN}/>
      <path d="M 476 212 L 500 120 Q 508 102 522 120 L 548 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 494 202 L 508 148 L 534 204 Z" fill="#ffffff" ${THIN}/>

      <!-- BIG SPIRAL UNICORN HORN! -->
      <path d="M 526 232 L 668 72 L 584 268 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 196 L 604 218" fill="none" ${THIN}/>
      <path d="M 588 160 L 626 178" fill="none" ${THIN}/>
      <path d="M 620 124 L 644 136" fill="none" ${THIN}/>

      <!-- Unicorse Head & Long Cheeky Hinged Puppet Snout! -->
      <path d="M 358 318 C 358 228 424 190 508 198 C 568 204 596 254 614 294 C 662 290 738 306 758 354 C 776 398 744 434 696 438 L 568 432 C 562 466 618 480 698 476 C 742 474 756 516 718 544 C 670 580 546 576 456 540 C 392 514 358 434 358 318 Z" fill="#ffffff" ${LINE}/>

      <!-- Silly Open Puppet Mouth, Goofy Square Teeth & Flopping Tongue! -->
      <path d="M 546 432 L 716 436 C 722 468 708 492 678 498 C 618 510 554 488 546 432 Z" fill="#ffffff" ${THIN}/>
      <rect x="614" y="432" width="34" height="32" rx="6" fill="#ffffff" ${THIN}/>
      <rect x="652" y="434" width="34" height="30" rx="6" fill="#ffffff" ${THIN}/>
      <path d="M 608 482 C 626 462 666 466 680 488 C 696 512 672 544 644 532 C 620 522 606 502 608 482 Z" fill="#ffffff" ${LINE}/>

      <!-- Snout Nostril -->
      <ellipse cx="708" cy="356" rx="12" ry="16" transform="rotate(-15 708 356)" fill="#2b2236"/>

      <!-- Wild Cheeky Googly Eyes & Signature Bushy Slanted Eyebrows! -->
      <ellipse cx="478" cy="308" rx="34" ry="44" fill="#ffffff" ${LINE}/>
      <ellipse cx="552" cy="306" rx="36" ry="46" fill="#ffffff" ${LINE}/>
      <circle cx="488" cy="312" r="15" fill="#2b2236"/>
      <circle cx="482" cy="304" r="5" fill="#ffffff"/>
      <circle cx="562" cy="300" r="16" fill="#2b2236"/>
      <circle cx="556" cy="292" r="5" fill="#ffffff"/>
      <path d="M 432 252 L 504 268 L 496 290 L 424 274 Z" fill="#ffffff" ${THIN}/>
      <path d="M 524 254 L 594 234 L 600 256 L 530 276 Z" fill="#ffffff" ${THIN}/>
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
      <path d="M 358 558 C 282 550 234 500 246 452 C 254 422 290 422 302 450 C 314 478 330 504 368 516 Z" fill="#ffffff" ${LINE}/>
      <circle cx="278" cy="468" r="15" fill="#ffffff" ${THIN}/>
      <circle cx="314" cy="516" r="14" fill="#ffffff" ${THIN}/>

      <!-- Legs with Forward-Facing Paws & Spots -->
      <path d="M 392 592 L 450 592 L 450 672 C 466 674 480 684 480 700 C 480 714 464 720 436 720 L 410 720 C 394 720 388 708 388 692 Z" fill="#ffffff" ${LINE}/>
      <circle cx="420" cy="656" r="15" fill="#ffffff" ${THIN}/>

      <path d="M 494 592 L 552 592 L 552 672 C 568 674 582 684 582 700 C 582 714 566 720 538 720 L 512 720 C 496 720 490 708 490 692 Z" fill="#ffffff" ${LINE}/>
      <circle cx="524" cy="666" r="15" fill="#ffffff" ${THIN}/>

      <!-- Far Right Long Droopy Dalmatian Ear (Behind Head in 3/4 View) -->
      <path d="M 570 218 C 632 218 662 288 650 374 C 644 412 606 418 588 388 C 572 362 568 310 568 264 Z" fill="#ffffff" ${LINE}/>
      <circle cx="614" cy="296" r="19" fill="#ffffff" ${THIN}/>
      <circle cx="618" cy="360" r="16" fill="#ffffff" ${THIN}/>

      <!-- Chloe's Rounded-Rectangle Bluey-Universe Dalmatian Body/Head -->
      <rect x="356" y="190" width="232" height="426" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Fun Varied Dalmatian Spots on Forehead, Hip & Tummy! -->
      <ellipse cx="422" cy="236" rx="22" ry="18" transform="rotate(-14 422 236)" fill="#ffffff" ${THIN}/>
      <circle cx="540" cy="226" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="484" cy="214" r="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="406" cy="488" rx="26" ry="22" fill="#ffffff" ${THIN}/>
      <circle cx="468" cy="560" r="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="546" cy="574" rx="20" ry="17" fill="#ffffff" ${THIN}/>
      <circle cx="394" cy="574" r="18" fill="#ffffff" ${THIN}/>

      <!-- Near Left Long Droopy Spotted Dalmatian Ear! -->
      <path d="M 368 222 C 300 226 266 298 278 388 C 284 428 326 436 346 404 C 366 376 372 320 372 270 Z" fill="#ffffff" ${LINE}/>
      <circle cx="322" cy="298" r="20" fill="#ffffff" ${THIN}/>
      <ellipse cx="318" cy="368" rx="18" ry="22" fill="#ffffff" ${THIN}/>

      <!-- Cute Little Eyebrows & Touching Friendly Eyes with Lashes -->
      <rect x="424" y="246" width="40" height="16" rx="8" transform="rotate(-8 444 254)" fill="#ffffff" ${THIN}/>
      <rect x="506" y="246" width="38" height="16" rx="8" transform="rotate(8 525 254)" fill="#ffffff" ${THIN}/>

      <ellipse cx="464" cy="306" rx="28" ry="37" fill="#ffffff" ${THIN}/>
      <ellipse cx="520" cy="306" rx="28" ry="37" fill="#ffffff" ${THIN}/>
      <ellipse cx="472" cy="308" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="468" cy="300" r="4.5" fill="#ffffff"/>
      <ellipse cx="528" cy="308" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="524" cy="300" r="4.5" fill="#ffffff"/>
      <path d="M 436 286 Q 424 276 418 270 M 548 286 Q 560 276 566 270" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>

      <!-- Protruding 3/4 Dalmatian Snout, Cute Nose & Sweet Smile -->
      <path d="M 412 346 Q 500 326 584 344 C 622 354 624 404 594 422 C 560 440 472 442 430 424 C 398 408 396 362 412 346 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="566" cy="354" rx="25" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="559" cy="349" rx="7" ry="4.5" fill="#2b2236"/>
      <path d="M 464 390 Q 512 422 560 390" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Open Storybook Held in Chloe's Paws! -->
      <path d="M 520 448 Q 584 424 646 456 L 646 574 Q 584 548 520 572 Z" fill="#ffffff" ${LINE}/>
      <path d="M 646 456 Q 708 424 772 448 L 772 572 Q 708 548 646 574 Z" fill="#ffffff" ${LINE}/>
      <path d="M 582 476 L 590 494 L 610 496 L 594 508 L 598 528 L 582 518 L 566 528 L 570 508 L 554 496 L 574 494 Z" fill="#ffffff" ${THIN}/>
      <path d="M 684 492 C 684 478 704 476 710 488 C 716 476 736 478 736 492 C 736 510 710 526 710 526 C 710 526 684 510 684 492 Z" fill="#ffffff" ${THIN}/>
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

      <!-- Park Creek Log to Leap Over! -->
      <path d="M 272 586 L 712 586 C 742 586 756 618 756 644 C 756 670 742 702 712 702 L 272 702 C 242 702 228 670 228 644 C 228 618 242 586 272 586 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="712" cy="644" rx="44" ry="58" fill="#ffffff" ${LINE}/>
      <ellipse cx="712" cy="644" rx="22" ry="30" fill="#ffffff" ${THIN}/>
      <path d="M 332 622 L 456 622 M 486 664 L 614 664 M 310 668 L 386 668" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <rect x="782" y="650" width="28" height="44" rx="8" fill="#ffffff" ${THIN}/>
      <path d="M 754 656 C 754 616 838 616 838 656 Z" fill="#ffffff" ${LINE}/>

      <!-- === MACKENZIE LEAPING JOYFULLY OVER THE LOG (3/4 Border Collie!) === -->
      <g transform="translate(500 356) rotate(-10)">
        <!-- Super Bushy Fluffy Border Collie Tail with White Tip! -->
        <path d="M -98 54 C -194 74 -258 24 -248 -34 C -242 -70 -192 -66 -178 -32 C -164 -2 -140 12 -96 18 Z" fill="#ffffff" ${LINE}/>
        <path d="M -248 -34 C -242 -70 -192 -66 -178 -32 C -172 -18 -170 -2 -174 14 L -234 22 C -246 8 -250 -16 -248 -34 Z" fill="#ffffff" ${THIN}/>

        <!-- Outstretched Far Right Arm -->
        <path d="M 88 -8 C 150 -22 178 -68 158 -96 C 140 -118 110 -100 108 -70 C 106 -48 96 -36 76 -28 Z" fill="#ffffff" ${LINE}/>

        <!-- Leaping Tucked Legs with Cute Paws -->
        <rect x="-82" y="98" width="52" height="92" rx="26" transform="rotate(34 -56 144)" fill="#ffffff" ${LINE}/>
        <rect x="26" y="94" width="52" height="92" rx="26" transform="rotate(-34 52 140)" fill="#ffffff" ${LINE}/>

        <!-- SIGNATURE BORDER COLLIE EARS: Left Tall Soft-Tipped Perked Ear + Right Naturally Folded Floppy Ear! -->
        <!-- Left Perked Ear -->
        <path d="M -86 -120 L -102 -218 Q -102 -246 -74 -226 L -14 -158 Z" fill="#ffffff" ${LINE}/>
        <path d="M -74 -138 L -84 -198 Q -84 -210 -70 -200 L -34 -158 Z" fill="#ffffff" ${THIN}/>
        <!-- Right Folded / Floppy-Tipped Border Collie Ear! -->
        <path d="M 26 -160 L 76 -212 Q 100 -232 122 -204 L 146 -136 Q 152 -112 126 -116 L 86 -138 L 78 -114 Z" fill="#ffffff" ${LINE}/>
        <path d="M 78 -182 L 122 -140" fill="none" ${THIN}/>

        <!-- Rounded-Rectangle Border Collie Body with Subtle Fluffy Cheek Tuft -->
        <rect x="-98" y="-160" width="196" height="296" rx="70" fill="#ffffff" ${LINE}/>

        <!-- Fluffy Scalloped White Border Collie Chest Ruff / Bib! -->
        <path d="M -60 22 L -44 48 L -64 62 C -50 102 -20 120 12 120 C 48 120 76 96 80 56 L 62 46 L 76 22 Q 42 42 10 26 Q -24 42 -60 22 Z" fill="#ffffff" ${THIN}/>

        <!-- Classic Black-and-White Border Collie Face Mask Leaving Forehead Blaze -->
        <path d="M -96 -100 C -96 -138 -66 -156 -26 -156 L -2 -156 L -2 -44 L -96 -44 Z" fill="#ffffff" ${THIN}/>
        <path d="M 28 -156 L 48 -156 C 78 -156 96 -132 96 -100 L 96 -44 L 28 -44 Z" fill="#ffffff" ${THIN}/>

        <!-- Expressive Eyebrows & Touching Happy Border Collie Eyes -->
        <rect x="-46" y="-138" width="40" height="16" rx="8" transform="rotate(-8 -26 -130)" fill="#ffffff" ${THIN}/>
        <rect x="28" y="-138" width="38" height="16" rx="8" transform="rotate(8 47 -130)" fill="#ffffff" ${THIN}/>

        <ellipse cx="-10" cy="-82" rx="25" ry="34" fill="#ffffff" ${THIN}/>
        <ellipse cx="40" cy="-82" rx="25" ry="34" fill="#ffffff" ${THIN}/>
        <ellipse cx="-2" cy="-82" rx="10" ry="14" fill="#2b2236"/>
        <circle cx="-6" cy="-88" r="4" fill="#ffffff"/>
        <ellipse cx="48" cy="-82" rx="10" ry="14" fill="#2b2236"/>
        <circle cx="44" cy="-88" r="4" fill="#ffffff"/>

        <!-- Protruding 3/4 Border Collie Snout, Nose & Big Adventurous Leap Grin! -->
        <path d="M -54 -46 Q 22 -64 94 -46 C 128 -36 128 10 100 26 C 70 42 -8 42 -42 26 C -68 12 -68 -32 -54 -46 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="78" cy="-38" rx="24" ry="16" fill="#ffffff" ${LINE}/>
        <path d="M -18 -10 Q 34 30 82 -10 Q 34 2 -18 -10 Z" fill="#ffffff" ${THIN}/>

        <!-- Outstretched Near Left Arm -->
        <path d="M -86 -8 C -148 -22 -176 -68 -156 -96 C -138 -118 -108 -100 -106 -70 C -104 -48 -94 -36 -74 -28 Z" fill="#ffffff" ${LINE}/>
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
      <path d="M 284 562 C 216 554 170 502 184 456 C 194 426 230 426 242 454 C 254 480 266 508 298 522 Z" fill="#ffffff" ${LINE}/>

      <!-- Sturdy Kelpie Legs & Classic Tan Sock Paws -->
      <path d="M 320 594 L 378 594 L 378 672 C 394 674 408 684 408 700 C 408 714 392 720 364 720 L 338 720 C 322 720 316 708 316 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 316 662 L 378 662 L 378 672 C 394 674 408 684 408 700 C 408 714 392 720 364 720 L 338 720 C 322 720 316 708 316 692 Z" fill="#ffffff" ${THIN}/>

      <path d="M 418 594 L 476 594 L 476 672 C 492 674 506 684 506 700 C 506 714 490 720 462 720 L 436 720 C 420 720 414 708 414 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 414 662 L 476 662 L 476 672 C 492 674 506 684 506 700 C 506 714 490 720 462 720 L 436 720 C 420 720 414 708 414 692 Z" fill="#ffffff" ${THIN}/>

      <!-- Rusty's Tall Soft-Tipped Kelpie Ears -->
      <path d="M 302 236 L 284 114 Q 284 80 314 102 L 388 186 Z" fill="#ffffff" ${LINE}/>
      <path d="M 316 216 L 304 140 Q 304 124 322 138 L 366 186 Z" fill="#ffffff" ${THIN}/>
      <path d="M 430 186 L 502 102 Q 532 80 530 114 L 514 236 Z" fill="#ffffff" ${LINE}/>
      <path d="M 450 186 L 494 138 Q 510 124 508 140 L 500 216 Z" fill="#ffffff" ${THIN}/>

      <!-- Rusty's Rounded-Rectangle Kelpie Body (Solid Red-Brown Head, No Dark Eye Mask!) -->
      <rect x="288" y="182" width="232" height="434" rx="82" fill="#ffffff" ${LINE}/>

      <!-- Classic Kelpie Tan Chest & Tummy Patch -->
      <path d="M 358 438 C 358 418 486 418 486 438 L 494 524 C 494 576 462 602 422 602 C 382 602 350 576 350 524 Z" fill="#ffffff" ${THIN}/>

      <!-- Signature Bold Cute Oval Kelpie Tan Eyebrow Dots! -->
      <ellipse cx="378" cy="236" rx="22" ry="13" transform="rotate(-12 378 236)" fill="#ffffff" ${THIN}/>
      <ellipse cx="464" cy="236" rx="20" ry="13" transform="rotate(12 464 236)" fill="#ffffff" ${THIN}/>

      <!-- Touching Bright Determined Kelpie Eyes -->
      <ellipse cx="398" cy="296" rx="28" ry="37" fill="#ffffff" ${THIN}/>
      <ellipse cx="454" cy="296" rx="28" ry="37" fill="#ffffff" ${THIN}/>
      <ellipse cx="406" cy="298" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="402" cy="290" r="4.5" fill="#ffffff"/>
      <ellipse cx="462" cy="298" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="458" cy="290" r="4.5" fill="#ffffff"/>

      <!-- Protruding 3/4 Kelpie Tan Muzzle, Nose & Big Proud Grin! -->
      <path d="M 344 336 Q 434 316 518 334 C 556 344 558 394 528 412 C 494 430 406 432 364 414 C 332 398 330 352 344 336 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="498" cy="344" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="491" cy="339" rx="7.5" ry="4.5" fill="#2b2236"/>
      <path d="M 390 376 Q 450 416 504 376 Q 450 388 390 376 Z" fill="#ffffff" ${THIN}/>

      <!-- Left Near Arm Ready -->
      <path d="M 304 458 C 254 476 238 528 272 560 C 292 578 322 558 318 530 Z" fill="#ffffff" ${LINE}/>

      <!-- CHUNKY CRICKET BAT Held Ready to Swing! -->
      <g transform="translate(612 436) rotate(24)">
        <rect x="-18" y="-178" width="36" height="96" rx="12" fill="#ffffff" ${LINE}/>
        <path d="M -18 -148 L 18 -148 M -18 -118 L 18 -118" fill="none" ${THIN}/>
        <path d="M -46 -82 L 46 -82 L 54 128 C 54 146 38 158 0 158 C -38 158 -54 146 -54 128 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -82 L 0 154" fill="none" ${THIN}/>
      </g>

      <!-- Rusty's Right Arm Holding the Bat Handle -->
      <path d="M 508 448 C 560 432 612 396 638 358 C 656 334 686 356 668 386 C 636 438 574 480 508 494 Z" fill="#ffffff" ${LINE}/>

      <!-- Flying Stitched Cricket Ball with Motion Swoosh! -->
      <path d="M 702 274 Q 730 256 748 258 M 714 294 Q 738 282 752 284" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <circle cx="808" cy="264" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 766 246 Q 808 278 850 246" fill="none" ${THIN}/>
      <path d="M 766 282 Q 808 250 850 282" fill="none" ${THIN}/>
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

      <!-- Smiling Sun & Fluffy Cloud -->
      <circle cx="144" cy="134" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 144 56 L 156 74 L 132 74 Z" fill="#ffffff" ${THIN}/>
      <path d="M 144 212 L 156 194 L 132 194 Z" fill="#ffffff" ${THIN}/>
      <path d="M 66 134 L 84 122 L 84 146 Z" fill="#ffffff" ${THIN}/>
      <path d="M 222 134 L 204 122 L 204 146 Z" fill="#ffffff" ${THIN}/>
      <path d="M 730 184 C 708 184 700 152 722 138 C 720 106 762 90 792 108 C 814 84 866 94 872 128 C 900 132 910 168 888 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Park Grass Hill -->
      <path d="M -10 644 Q 260 606 500 634 Q 760 662 1010 622 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Snickers' Cute Wagging Sausage Tail -->
      <path d="M 426 600 C 364 594 318 558 320 518 C 322 492 354 488 366 512 C 378 536 394 554 428 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Super Short Stubby Dachshund Legs with Tiny Forward Paws! -->
      <path d="M 436 628 L 484 628 L 484 684 C 498 686 508 694 508 706 C 508 716 494 720 472 720 L 450 720 C 438 720 432 710 432 698 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 628 L 556 628 L 556 684 C 570 686 580 694 580 706 C 580 716 566 720 544 720 L 522 720 C 510 720 504 710 504 698 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Right Short Stubby Dachshund Arm Waving Happily! -->
      <path d="M 570 468 C 618 456 654 434 652 404 C 650 382 622 380 612 402 C 602 422 590 432 568 438 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Right Long Floppy Dachshund Ear Peeking Under Hat Brim -->
      <path d="M 564 238 C 612 248 634 310 620 382 C 614 414 582 418 570 390 C 562 368 560 320 562 276 Z" fill="#ffffff" ${LINE}/>

      <!-- Snickers' Iconic SUPER-TALL, SKINNY Sausage-Dog Cylindrical Body! -->
      <rect x="422" y="196" width="156" height="456" rx="76" fill="#ffffff" ${LINE}/>

      <!-- Long Tall Tan Dachshund Tummy Stripe -->
      <rect x="462" y="424" width="84" height="196" rx="42" fill="#ffffff" ${THIN}/>

      <!-- Near Left Long Floppy Dachshund Ear Hanging Below Bucket Hat! -->
      <path d="M 432 238 C 378 248 352 316 366 392 C 374 426 408 430 422 400 C 434 374 436 322 434 276 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Oval Dachshund Eyebrows & Touching Cheerful Eyes -->
      <ellipse cx="484" cy="262" rx="18" ry="10" transform="rotate(-10 484 262)" fill="#ffffff" ${THIN}/>
      <ellipse cx="546" cy="262" rx="16" ry="10" transform="rotate(10 546 262)" fill="#ffffff" ${THIN}/>

      <ellipse cx="494" cy="306" rx="23" ry="31" fill="#ffffff" ${THIN}/>
      <ellipse cx="540" cy="306" rx="23" ry="31" fill="#ffffff" ${THIN}/>
      <ellipse cx="500" cy="308" rx="9" ry="13" fill="#2b2236"/>
      <circle cx="497" cy="301" r="3.5" fill="#ffffff"/>
      <ellipse cx="546" cy="308" rx="9" ry="13" fill="#2b2236"/>
      <circle cx="543" cy="301" r="3.5" fill="#ffffff"/>

      <!-- Cute Longish Protruding Dachshund Snout, Big Nose & Beaming Smile! -->
      <path d="M 454 340 Q 524 322 592 338 C 632 348 634 392 604 408 C 572 424 504 424 468 408 C 442 396 440 354 454 340 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="584" cy="348" rx="24" ry="17" fill="#ffffff" ${LINE}/>
      <ellipse cx="578" cy="343" rx="6.5" ry="4" fill="#2b2236"/>
      <path d="M 494 376 Q 542 408 586 376 Q 542 386 494 376 Z" fill="#ffffff" ${THIN}/>

      <!-- Near Left Short Stubby Dachshund Arm -->
      <path d="M 436 462 C 392 470 364 504 382 530 C 396 548 424 536 428 512 L 444 494 Z" fill="#ffffff" ${LINE}/>

      <!-- === SNICKERS' ICONIC WIDE-BRIMMED AUSSIE BUCKET SUN-HAT! === -->
      <!-- Sloped Bucket Hat Crown -->
      <path d="M 404 206 L 424 108 C 430 88 570 88 576 108 L 596 206 Z" fill="#ffffff" ${LINE}/>
      <!-- Bucket Hat Ribbon Band -->
      <path d="M 408 176 Q 500 194 592 176 L 596 208 Q 500 226 404 208 Z" fill="#ffffff" ${THIN}/>
      <!-- Wide Wavy Floppy Sun-Hat Brim Shading Snickers' Head! -->
      <path d="M 296 244 C 284 208 352 186 404 198 Q 500 226 596 198 C 648 186 716 208 704 244 C 686 276 608 256 500 256 C 392 256 314 276 296 244 Z" fill="#ffffff" ${LINE}/>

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
      <path d="M 334 558 C 268 548 228 498 242 454 C 252 424 286 424 298 452 C 308 478 320 504 348 518 Z" fill="#ffffff" ${LINE}/>

      <!-- Right Arm Reaching Out to Hold Teacup & Saucer -->
      <path d="M 556 456 C 608 468 656 496 692 518 C 714 532 702 566 672 558 C 630 546 592 524 554 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Legs with Forward-Facing Beagle Paws -->
      <path d="M 372 594 L 430 594 L 430 672 C 446 674 460 684 460 700 C 460 714 444 720 416 720 L 390 720 C 374 720 368 708 368 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 594 L 530 594 L 530 672 C 546 674 560 684 560 700 C 560 714 544 720 516 720 L 490 720 C 474 720 468 708 468 692 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Right Rounded Floppy Beagle Ear (Behind Head in 3/4 View) -->
      <path d="M 550 222 C 612 224 640 290 628 372 C 622 410 584 416 566 386 C 552 362 548 314 548 268 Z" fill="#ffffff" ${LINE}/>

      <!-- Honey's Sweet Beagle Rounded-Rectangle Body -->
      <rect x="336" y="190" width="234" height="426" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Beagle Tricolor Markings (Curved Forehead Patches & Tummy Patch) -->
      <path d="M 338 262 C 338 218 372 194 422 194 L 456 194 L 456 322 L 338 322 Z" fill="#ffffff" ${THIN}/>
      <path d="M 490 194 L 516 194 C 550 194 568 220 568 262 L 568 322 L 490 322 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="464" cy="524" rx="68" ry="72" fill="#ffffff" ${THIN}/>

      <!-- Near Left Big Rounded Floppy Beagle Ear! -->
      <path d="M 350 226 C 282 230 250 298 262 384 C 268 424 312 430 332 400 C 348 374 352 320 352 270 Z" fill="#ffffff" ${LINE}/>

      <!-- Protruding 3/4 Beagle Snout, Cute Nose & Gentle Smile -->
      <path d="M 392 346 Q 480 326 566 344 C 604 354 606 404 576 422 C 542 440 452 442 410 424 C 378 408 376 362 392 346 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="546" cy="354" rx="26" ry="18" fill="#ffffff" ${LINE}/>
      <ellipse cx="539" cy="349" rx="7" ry="4.5" fill="#2b2236"/>
      <path d="M 442 390 Q 492 420 540 390" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- === HONEY'S SIGNATURE BIG ROUND TORTOISESHELL-STYLE GLASSES! === -->
      <!-- Glasses Temple Arm -->
      <path d="M 342 296 L 380 296" fill="none" ${LINE}/>
      <!-- Thick Colorable Round Outer & Inner Frames -->
      <circle cx="430" cy="300" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="430" cy="300" r="36" fill="#ffffff" ${THIN}/>
      <circle cx="534" cy="300" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="534" cy="300" r="36" fill="#ffffff" ${THIN}/>
      <!-- Glasses Bridge -->
      <path d="M 476 296 Q 482 284 488 296" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <!-- Sweet Eyes Inside Glasses -->
      <ellipse cx="438" cy="300" rx="12" ry="17" fill="#2b2236"/>
      <circle cx="433" cy="292" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="300" rx="12" ry="17" fill="#2b2236"/>
      <circle cx="535" cy="292" r="4.5" fill="#ffffff"/>

      <!-- Gentle Left Near Arm -->
      <path d="M 352 460 C 304 482 288 530 320 558 C 340 574 368 556 364 526 Z" fill="#ffffff" ${LINE}/>

      <!-- Charming Teacup on a Saucer! -->
      <ellipse cx="754" cy="526" rx="102" ry="26" fill="#ffffff" ${LINE}/>
      <path d="M 810 426 C 864 424 864 494 806 494 L 806 472 C 834 472 834 446 810 446 Z" fill="#ffffff" ${LINE}/>
      <path d="M 680 412 L 828 412 L 814 486 C 808 514 786 526 754 526 C 722 526 700 514 694 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 730 454 C 730 440 750 438 754 450 C 758 438 778 440 778 454 C 778 472 754 488 754 488 C 754 488 730 472 730 454 Z" fill="#ffffff" ${THIN}/>
      <!-- Rising Curly Steam Wisps -->
      <path d="M 728 388 Q 714 360 732 338 Q 746 318 732 298" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 776 388 Q 762 360 780 338 Q 794 318 780 298" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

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
      <ellipse cx="500" cy="712" rx="340" ry="50" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Pom-Pom Poodle Tail! -->
      <path d="M 392 552 L 320 498" fill="none" ${LINE}/>
      <path d="M 272 478 C 254 456 286 426 312 444 C 334 426 368 450 354 480 C 374 504 346 540 316 526 C 292 544 256 518 272 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Right Graceful Dancing Arm & Fluffy Pom-Pom Wrist Cuff -->
      <path d="M 596 446 C 656 442 710 408 730 362 C 742 332 706 314 688 342 C 670 372 638 394 588 404 Z" fill="#ffffff" ${LINE}/>
      <path d="M 664 362 C 658 340 684 328 702 342 C 724 336 742 362 726 382 C 736 404 708 422 688 408 C 664 416 648 390 664 372 Z" fill="#ffffff" ${LINE}/>

      <!-- Dancing Legs with Fluffy Pom-Pom Ankle Cuffs & Cute Forward Paws! -->
      <path d="M 420 578 L 474 578 L 474 672 C 490 674 504 684 504 698 C 504 712 488 718 462 718 L 436 718 C 422 718 416 706 416 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 404 654 C 398 632 426 620 446 634 C 468 622 496 638 486 662 C 494 682 466 694 446 680 C 424 694 396 678 404 654 Z" fill="#ffffff" ${LINE}/>

      <g transform="translate(556 616) rotate(-28)">
        <rect x="-26" y="-32" width="52" height="114" rx="26" fill="#ffffff" ${LINE}/>
        <path d="M -42 42 C -48 20 -20 8 0 22 C 22 10 50 26 40 50 C 48 70 20 82 0 68 C -22 82 -50 66 -42 42 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Far Right Fluffy Cloud-Like Poodle Pom-Pom Ear -->
      <path d="M 594 252 C 626 226 672 246 668 286 C 702 300 698 352 664 364 C 680 402 638 438 604 414 C 584 412 578 382 590 360 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Poodle Rounded-Rectangle Body -->
      <rect x="380" y="218" width="228" height="388" rx="84" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Cloud Chest Puff / Tummy -->
      <path d="M 434 494 C 420 462 458 438 492 456 C 514 434 560 452 554 488 C 576 510 558 560 520 558 C 504 584 452 578 444 548 C 414 548 412 508 434 494 Z" fill="#ffffff" ${THIN}/>

      <!-- Near Left Fluffy Cloud-Like Poodle Pom-Pom Ear! -->
      <path d="M 386 254 C 348 224 298 248 304 292 C 268 306 270 362 308 374 C 288 414 334 452 372 426 C 394 424 402 390 390 366 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Cloud-Like Poodle Topknot Head Puff! -->
      <path d="M 398 244 C 378 206 416 170 456 186 C 474 150 532 150 548 186 C 588 170 620 206 600 244 C 562 260 436 260 398 244 Z" fill="#ffffff" ${LINE}/>

      <!-- BIG CUTE RIBBON HAIR BOW ON TOP! -->
      <path d="M 484 146 C 420 92 376 126 394 176 C 408 214 462 198 486 170 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 146 C 580 92 624 126 606 176 C 592 214 538 198 514 170 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="156" r="24" fill="#ffffff" ${LINE}/>

      <!-- Touching Sweet Smiling Poodle Eyes with Curved Lashes -->
      <ellipse cx="478" cy="316" rx="27" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="532" cy="316" rx="27" ry="36" fill="#ffffff" ${THIN}/>
      <ellipse cx="486" cy="318" rx="10.5" ry="14.5" fill="#2b2236"/>
      <circle cx="482" cy="310" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="318" rx="10.5" ry="14.5" fill="#2b2236"/>
      <circle cx="536" cy="310" r="4.5" fill="#ffffff"/>
      <path d="M 452 296 Q 440 286 434 280 M 558 296 Q 570 286 576 280" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>

      <!-- Protruding 3/4 Poodle Snout, Cute Nose & Happy Smile -->
      <path d="M 432 354 Q 514 334 594 352 C 630 362 632 410 602 426 C 570 444 486 446 446 428 C 416 414 416 368 432 354 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="576" cy="362" rx="24" ry="17" fill="#ffffff" ${LINE}/>
      <ellipse cx="569" cy="357" rx="7" ry="4.5" fill="#2b2236"/>
      <path d="M 476 394 Q 524 424 570 394" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Near Left Graceful Dancing Arm & Fluffy Pom-Pom Wrist Cuff -->
      <path d="M 392 448 C 332 444 278 410 258 364 C 246 334 282 316 300 344 C 318 374 350 396 400 406 Z" fill="#ffffff" ${LINE}/>
      <path d="M 272 362 C 266 340 292 328 310 342 C 332 336 350 362 334 382 C 344 404 316 422 296 408 C 272 416 256 390 272 372 Z" fill="#ffffff" ${LINE}/>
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

      <!-- Outer Space Background: Crescent Moon, Ringed Saturn & Stars! -->
      <path d="M 188 104 C 122 110 88 176 116 236 C 142 290 212 308 260 272 C 204 280 164 236 168 180 C 170 148 182 122 188 104 Z" fill="#ffffff" ${LINE}/>

      <g transform="translate(824 218) rotate(-20)">
        <ellipse cx="0" cy="0" rx="112" ry="30" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="0" r="56" fill="#ffffff" ${LINE}/>
        <path d="M -112 0 A 112 30 0 0 0 112 0 L 112 12 A 112 34 0 0 1 -112 12 Z" fill="#ffffff" ${THIN}/>
      </g>

      <path d="M 150 512 L 166 550 L 206 556 L 176 584 L 184 624 L 150 602 L 116 624 L 124 584 L 94 556 L 134 550 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 536 L 866 570 L 902 574 L 874 598 L 882 634 L 852 616 L 822 634 L 830 598 L 802 574 L 838 570 Z" fill="#ffffff" ${LINE}/>
      <circle cx="230" cy="368" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="776" cy="406" r="18" fill="#ffffff" ${THIN}/>

      <!-- Astronaut Jetpack Peeking Behind -->
      <rect x="314" y="422" width="66" height="148" rx="24" fill="#ffffff" ${LINE}/>
      <rect x="620" y="422" width="66" height="148" rx="24" fill="#ffffff" ${LINE}/>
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
      <rect x="358" y="544" width="284" height="36" fill="#ffffff" ${THIN}/>
      <rect x="468" y="536" width="64" height="52" rx="12" fill="#ffffff" ${LINE}/>
      <rect x="422" y="454" width="156" height="72" rx="18" fill="#ffffff" ${LINE}/>
      <circle cx="458" cy="490" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="502" cy="490" r="16" fill="#ffffff" ${THIN}/>
      <rect x="532" y="476" width="28" height="28" rx="6" fill="#ffffff" ${THIN}/>

      <!-- GIANT ROUND GLASS SPACE HELMET BUBBLE! -->
      <circle cx="500" cy="272" r="176" fill="#ffffff" ${LINE}/>

      <!-- Winton's Small Folded Rose-Shaped Bulldog Ears Inside Helmet -->
      <path d="M 384 194 C 348 176 336 226 372 246 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 194 C 652 176 664 226 628 246 Z" fill="#ffffff" ${LINE}/>

      <!-- Winton's Stocky Wide Bulldog Head with Integrated Squishy Cheek Jowls! -->
      <path d="M 378 242 C 378 182 422 162 500 162 C 578 162 622 182 622 242 C 622 276 636 300 636 332 C 636 378 596 396 552 384 C 534 396 466 396 448 384 C 404 396 364 378 364 332 C 364 300 378 276 378 242 Z" fill="#ffffff" ${LINE}/>

      <!-- Winton's Signature Bulldog Forehead Eye Patch & Cute Wrinkles -->
      <path d="M 380 236 C 380 190 416 166 462 166 L 486 166 L 486 286 L 378 286 Z" fill="#ffffff" ${THIN}/>
      <path d="M 468 188 Q 500 176 532 188 M 478 204 Q 500 196 522 204" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Touching Goofy Happy Bulldog Eyes -->
      <ellipse cx="472" cy="248" rx="28" ry="35" fill="#ffffff" ${THIN}/>
      <ellipse cx="528" cy="248" rx="28" ry="35" fill="#ffffff" ${THIN}/>
      <ellipse cx="478" cy="250" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="474" cy="243" r="4" fill="#ffffff"/>
      <ellipse cx="522" cy="250" rx="11" ry="15" fill="#2b2236"/>
      <circle cx="518" cy="243" r="4" fill="#ffffff"/>

      <!-- Winton's Iconic Squishy Hanging Bulldog Jowls, Snout & Cute Underbite Grin! -->
      <path d="M 388 308 C 388 278 446 270 500 270 C 554 270 612 278 612 308 C 628 344 610 388 564 384 C 538 382 518 366 500 356 C 482 366 462 382 436 384 C 390 388 372 344 388 308 Z" fill="#ffffff" ${LINE}/>
      <!-- Bulldog Nose -->
      <ellipse cx="500" cy="296" rx="30" ry="19" fill="#ffffff" ${LINE}/>
      <ellipse cx="492" cy="291" rx="8" ry="5" fill="#2b2236"/>
      <!-- Goofy Happy Smile & Tiny Cute Bulldog Underbite Tooth! -->
      <path d="M 444 336 Q 500 370 556 336" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 520 348 L 528 330 L 538 344 Z" fill="#ffffff" ${THIN}/>

      <!-- Helmet Glass Reflection Highlight -->
      <path d="M 366 198 C 380 152 418 124 456 122 C 464 134 452 148 432 160 C 408 174 390 194 378 212 C 368 210 364 204 366 198 Z" fill="#ffffff" ${THIN}/>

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
      <path d="M 122 126 L 138 166 L 178 172 L 148 200 L 156 240 L 122 218 L 88 240 L 96 200 L 66 172 L 106 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 878 130 L 892 166 L 930 172 L 902 196 L 910 234 L 878 214 L 846 234 L 854 196 L 826 172 L 864 166 Z" fill="#ffffff" ${LINE}/>

      <!-- Dancing Musical Notes Floating Above Xylophone! -->
      <path d="M 226 270 L 226 172 L 314 156 L 314 254 L 292 254 L 292 188 L 248 196 L 248 270 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="218" cy="276" rx="26" ry="18" transform="rotate(-16 218 276)" fill="#ffffff" ${LINE}/>
      <ellipse cx="288" cy="260" rx="26" ry="18" transform="rotate(-16 288 260)" fill="#ffffff" ${LINE}/>

      <path d="M 738 258 L 738 158 L 792 142 L 792 178 L 762 186 L 762 258 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="734" cy="264" rx="30" ry="20" transform="rotate(-18 734 264)" fill="#ffffff" ${LINE}/>

      <!-- === HAPPY BLUEY PEEKING RIGHT OVER THE MAGIC XYLOPHONE! === -->
      <!-- Bluey's Soft-Tipped Ears -->
      <path d="M 412 186 L 398 92 Q 398 66 424 84 L 484 152 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 172 L 414 114 Q 414 100 428 110 L 464 152 Z" fill="#ffffff" ${THIN}/>
      <path d="M 520 152 L 578 84 Q 604 66 602 92 L 588 186 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 152 L 572 110 Q 586 100 584 114 L 576 172 Z" fill="#ffffff" ${THIN}/>
      <!-- Bluey's Peeking Head & Shoulders -->
      <path d="M 402 222 C 402 164 440 148 500 148 C 560 148 598 164 598 222 L 604 388 L 396 388 Z" fill="#ffffff" ${LINE}/>
      <!-- Curved Heeler Eye Patches & Forehead Blaze -->
      <path d="M 404 218 C 404 176 434 152 474 152 L 496 152 L 496 276 L 404 276 Z" fill="#ffffff" ${THIN}/>
      <path d="M 526 152 L 548 152 C 580 152 596 176 596 218 L 596 276 L 526 276 Z" fill="#ffffff" ${THIN}/>
      <!-- Capsule Eyebrows -->
      <rect x="448" y="170" width="42" height="17" rx="8.5" transform="rotate(-8 469 178)" fill="#ffffff" ${THIN}/>
      <rect x="528" y="170" width="40" height="17" rx="8.5" transform="rotate(8 548 178)" fill="#ffffff" ${THIN}/>
      <!-- Touching Excited Bluey Eyes -->
      <ellipse cx="486" cy="236" rx="25" ry="34" fill="#ffffff" ${THIN}/>
      <ellipse cx="536" cy="236" rx="25" ry="34" fill="#ffffff" ${THIN}/>
      <ellipse cx="492" cy="238" rx="9.5" ry="13.5" fill="#2b2236"/>
      <circle cx="489" cy="231" r="4" fill="#ffffff"/>
      <ellipse cx="542" cy="238" rx="9.5" ry="13.5" fill="#2b2236"/>
      <circle cx="539" cy="231" r="4" fill="#ffffff"/>
      <!-- Protruding 3/4 Bluey Snout & Excited Laugh -->
      <path d="M 442 272 Q 520 254 592 270 C 624 278 626 322 598 336 C 568 352 492 354 454 338 C 428 326 426 286 442 272 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="574" cy="278" rx="22" ry="15" fill="#ffffff" ${LINE}/>
      <path d="M 478 304 Q 532 344 582 304 Q 532 316 478 304 Z" fill="#ffffff" ${THIN}/>

      <!-- Wooden Trapezoid Xylophone Base Rails -->
      <path d="M 96 446 L 904 478 L 904 524 L 96 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 96 592 L 904 574 L 904 620 L 96 642 Z" fill="#ffffff" ${LINE}/>

      <!-- 7 WIDE COLORABLE RAINBOW XYLOPHONE BARS (Descending Height Left to Right!) -->
      <rect x="136" y="346" width="84" height="366" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="178" cy="390" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="178" cy="668" r="14" fill="#ffffff" ${THIN}/>

      <rect x="242" y="362" width="84" height="338" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="284" cy="404" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="284" cy="656" r="14" fill="#ffffff" ${THIN}/>

      <rect x="348" y="378" width="84" height="310" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="390" cy="418" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="390" cy="644" r="14" fill="#ffffff" ${THIN}/>

      <rect x="454" y="394" width="84" height="282" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="496" cy="432" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="496" cy="632" r="14" fill="#ffffff" ${THIN}/>

      <rect x="560" y="410" width="84" height="254" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="602" cy="446" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="602" cy="620" r="14" fill="#ffffff" ${THIN}/>

      <rect x="666" y="426" width="84" height="226" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="708" cy="460" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="708" cy="608" r="14" fill="#ffffff" ${THIN}/>

      <rect x="772" y="442" width="84" height="198" rx="28" fill="#ffffff" ${LINE}/>
      <circle cx="814" cy="474" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="814" cy="596" r="14" fill="#ffffff" ${THIN}/>

      <!-- TWO CHUNKY MAGIC MALLETS Held by Bluey's Paws Ready to Play! -->
      <g transform="translate(364 364) rotate(-38)">
        <rect x="-12" y="-110" width="24" height="160" rx="12" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="58" r="34" fill="#ffffff" ${LINE}/>
      </g>
      <g transform="translate(640 378) rotate(38)">
        <rect x="-12" y="-110" width="24" height="160" rx="12" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="58" r="34" fill="#ffffff" ${LINE}/>
      </g>
      <!-- Bluey's Paws Holding the Mallets -->
      <ellipse cx="386" cy="348" rx="34" ry="26" transform="rotate(-16 386 348)" fill="#ffffff" ${LINE}/>
      <ellipse cx="618" cy="356" rx="34" ry="26" transform="rotate(16 618 356)" fill="#ffffff" ${LINE}/>

      <!-- Bottom Magic Sparkles -->
      <path d="M 332 728 L 342 750 L 364 756 L 342 762 L 332 784 L 322 762 L 300 756 L 322 750 Z" fill="#ffffff" ${THIN}/>
      <path d="M 678 704 L 690 730 L 716 736 L 690 744 L 678 770 L 666 744 L 640 736 L 666 730 Z" fill="#ffffff" ${THIN}/>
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
      <circle cx="132" cy="118" r="50" fill="#ffffff" ${LINE}/>
      <path d="M 132 42 L 144 60 L 120 60 Z" fill="#ffffff" ${THIN}/>
      <path d="M 132 194 L 144 176 L 120 176 Z" fill="#ffffff" ${THIN}/>
      <path d="M 56 118 L 74 106 L 74 130 Z" fill="#ffffff" ${THIN}/>
      <path d="M 208 118 L 190 106 L 190 130 Z" fill="#ffffff" ${THIN}/>
      <path d="M 78 64 L 98 70 L 84 86 Z" fill="#ffffff" ${THIN}/>
      <path d="M 186 64 L 180 86 L 166 70 Z" fill="#ffffff" ${THIN}/>

      <path d="M 730 154 C 708 154 700 122 722 108 C 720 76 762 60 792 78 C 814 54 866 64 872 98 C 900 102 910 138 888 154 Z" fill="#ffffff" ${LINE}/>

      <!-- Sunny Ocean Waves (Two Layered Wave Bands!) -->
      <path d="M -10 398 Q 70 364 150 398 Q 230 364 310 398 Q 390 364 470 398 Q 550 364 630 398 Q 710 364 790 398 Q 870 364 950 398 L 1010 398 L 1010 530 L -10 530 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 456 Q 80 426 170 456 Q 260 426 350 456 Q 440 426 530 456 Q 620 426 710 456 Q 800 426 890 456 L 1010 456 L 1010 560 L -10 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Warm Sandy Beach Shore -->
      <path d="M -10 546 Q 260 508 520 536 Q 780 562 1010 520 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- === STRIPED BEACH UMBRELLA (LEFT) === -->
      <g transform="translate(182 362) rotate(-14)">
        <rect x="-12" y="-12" width="24" height="252" rx="8" fill="#ffffff" ${LINE}/>
        <circle cx="0" cy="-124" r="14" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 C -92 -112 -156 -56 -166 12 Q -124 -8 -84 12 C -78 -52 -42 -106 0 -116 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 C -42 -106 -78 -52 -84 12 Q -42 -8 0 12 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 L 0 12 Q 42 -8 84 12 C 78 -52 42 -106 0 -116 Z" fill="#ffffff" ${LINE}/>
        <path d="M 0 -116 C 42 -106 78 -52 84 12 Q 124 -8 166 12 C 156 -56 92 -112 0 -116 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- === BIG DETAILED SANDCASTLE (CENTER) === -->
      <rect x="468" y="132" width="12" height="92" rx="4" fill="#ffffff" ${THIN}/>
      <path d="M 480 134 L 574 162 L 480 190 Z" fill="#ffffff" ${LINE}/>
      <polygon points="398,298 474,198 550,298" fill="#ffffff" ${LINE}/>
      <rect x="412" y="298" width="124" height="196" fill="#ffffff" ${LINE}/>
      <path d="M 452 394 L 452 354 A 22 22 0 0 1 496 354 L 496 394 Z" fill="#ffffff" ${THIN}/>

      <!-- Left & Right Castle Turrets -->
      <path d="M 304 384 L 304 346 L 332 346 L 332 368 L 362 368 L 362 346 L 390 346 L 390 368 L 418 368 L 418 384 L 418 608 L 304 608 Z" fill="#ffffff" ${LINE}/>
      <path d="M 344 472 L 344 436 A 18 18 0 0 1 380 436 L 380 472 Z" fill="#ffffff" ${THIN}/>

      <path d="M 530 384 L 530 368 L 558 368 L 558 346 L 586 346 L 586 368 L 616 368 L 616 346 L 644 346 L 644 384 L 644 608 L 530 608 Z" fill="#ffffff" ${LINE}/>
      <path d="M 568 472 L 568 436 A 18 18 0 0 1 604 436 L 604 472 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Crenelated Wall & Big Arched Doorway -->
      <path d="M 360 468 L 360 434 L 400 434 L 400 458 L 452 458 L 452 434 L 496 434 L 496 458 L 548 458 L 548 434 L 588 434 L 588 468 L 600 614 L 348 614 Z" fill="#ffffff" ${LINE}/>
      <path d="M 430 614 L 430 536 A 44 44 0 0 1 518 536 L 518 614 Z" fill="#ffffff" ${LINE}/>

      <!-- === HAPPY BLUEY ON THE BEACH BESIDE THE SANDCASTLE! === -->
      <!-- Bluey's Wagging Tail -->
      <path d="M 880 564 C 930 554 962 516 952 480 C 944 456 916 458 908 480 C 900 500 890 520 868 530 Z" fill="#ffffff" ${LINE}/>
      <!-- Bluey's Short Beach Legs with Forward Paws (Facing Left Toward Sandcastle!) -->
      <path d="M 744 584 L 786 584 L 786 644 C 774 646 762 654 762 664 C 762 674 776 680 796 680 L 814 680 C 826 680 830 670 830 658 Z" fill="#ffffff" ${LINE}/>
      <path d="M 818 584 L 860 584 L 860 644 C 848 646 836 654 836 664 C 836 674 850 680 870 680 L 888 680 C 900 680 904 670 904 658 Z" fill="#ffffff" ${LINE}/>
      <!-- Far Left Arm Waving Joyfully Toward Sandcastle -->
      <path d="M 730 486 C 686 468 656 432 664 394 C 670 370 698 370 706 394 C 714 416 724 442 746 456 Z" fill="#ffffff" ${LINE}/>
      <!-- Soft-Tipped Ears -->
      <path d="M 742 356 L 732 276 Q 732 252 756 268 L 802 322 Z" fill="#ffffff" ${LINE}/>
      <path d="M 752 344 L 746 296 L 786 324 Z" fill="#ffffff" ${THIN}/>
      <path d="M 828 322 L 874 268 Q 898 252 896 276 L 886 356 Z" fill="#ffffff" ${LINE}/>
      <path d="M 844 324 L 882 296 L 876 344 Z" fill="#ffffff" ${THIN}/>
      <!-- Bluey's Rounded-Rectangle Body -->
      <rect x="730" y="320" width="166" height="284" rx="58" fill="#ffffff" ${LINE}/>
      <ellipse cx="804" cy="542" rx="48" ry="50" fill="#ffffff" ${THIN}/>
      <!-- Eye Mask Patches -->
      <path d="M 732 372 C 732 340 752 324 778 324 L 792 324 L 792 422 L 732 422 Z" fill="#ffffff" ${THIN}/>
      <path d="M 818 324 L 848 324 C 878 324 894 344 894 372 L 894 422 L 818 422 Z" fill="#ffffff" ${THIN}/>
      <!-- Touching Happy Eyes -->
      <ellipse cx="776" cy="390" rx="20" ry="28" fill="#ffffff" ${THIN}/>
      <ellipse cx="816" cy="390" rx="20" ry="28" fill="#ffffff" ${THIN}/>
      <ellipse cx="770" cy="392" rx="7.5" ry="11.5" fill="#2b2236"/>
      <ellipse cx="810" cy="392" rx="7.5" ry="11.5" fill="#2b2236"/>
      <!-- Protruding 3/4 Snout Facing Left & Big Beach Grin! -->
      <path d="M 852 420 Q 788 406 726 420 C 698 428 698 464 720 476 C 746 490 812 490 842 476 C 864 466 866 432 852 420 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="740" cy="426" rx="19" ry="13" fill="#ffffff" ${LINE}/>
      <path d="M 736 450 Q 776 482 818 450 Q 776 460 736 450 Z" fill="#ffffff" ${THIN}/>
      <!-- Near Right Arm Holding Beach Shovel! -->
      <path d="M 884 494 C 916 508 936 540 924 564 C 914 584 888 580 882 558 Z" fill="#ffffff" ${LINE}/>

      <!-- === FOREGROUND BEACH TREASURES === -->
      <!-- Striped Beach Bucket & Toy Shovel (Left Foreground) -->
      <g transform="translate(274 662) rotate(24)">
        <rect x="-12" y="-92" width="24" height="96" rx="10" fill="#ffffff" ${LINE}/>
        <path d="M -28 -118 L 28 -118 C 36 -118 36 -86 18 -86 L -18 -86 C -36 -86 -36 -118 -28 -118 Z" fill="#ffffff" ${LINE}/>
        <path d="M -38 2 L 38 2 L 30 68 C 24 88 -24 88 -30 68 Z" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 122 622 C 122 560 236 560 236 622" fill="none" ${LINE}/>
      <path d="M 114 614 L 244 614 L 226 736 L 132 736 Z" fill="#ffffff" ${LINE}/>
      <rect x="106" y="598" width="146" height="26" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 124 662 L 234 662 M 128 698 L 230 698" fill="none" ${THIN}/>

      <!-- Fluted Scallop Seashell (Bottom Center) -->
      <path d="M 464 738 L 412 692 C 400 666 428 642 454 656 C 464 632 504 632 514 656 C 540 642 568 666 556 692 L 504 738 Z" fill="#ffffff" ${LINE}/>
      <path d="M 484 738 L 484 640 M 476 738 L 444 654 M 492 738 L 524 654" fill="none" ${THIN}/>
      <rect x="456" y="732" width="56" height="22" rx="8" fill="#ffffff" ${LINE}/>

      <!-- Chubby Smiling Starfish (Bottom Right) -->
      <path d="M 702 642 L 722 686 L 772 692 L 734 724 L 746 772 L 702 746 L 658 772 L 670 724 L 632 692 L 682 686 Z" fill="#ffffff" ${LINE}/>
      <circle cx="688" cy="708" r="6.5" fill="#2b2236"/>
      <circle cx="716" cy="708" r="6.5" fill="#2b2236"/>
      <path d="M 688 726 Q 702 738 716 726" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`
  }
];
