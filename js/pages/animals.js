// Hand-crafted Cute Animals SVG coloring pages (1000x800) with crisp closed shapes and painter-order occlusion

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const ANIMAL_PAGES = [
  {
    id: 'ani-puppy',
    theme: 'animals',
    title: 'Happy Puppy',
    emoji: '🐶',
    accent: '#ffe2c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Cloud & Floating Hearts -->
      <path d="M 84 176 C 64 176 58 144 82 132 C 82 102 120 88 146 106 C 170 84 218 96 222 126 C 250 130 258 164 234 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 762 178 C 762 152 796 148 804 170 C 812 148 846 152 846 178 C 846 208 804 236 804 236 C 804 236 762 208 762 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 252 C 852 234 876 232 882 246 C 888 232 912 234 912 252 C 912 272 882 290 882 290 C 882 290 852 272 852 252 Z" fill="#ffffff" ${THIN}/>

      <!-- Rolling Meadow Ground -->
      <path d="M -10 660 Q 320 618 650 656 Q 840 676 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Wagging Tail -->
      <path d="M 320 554 C 242 544 190 486 204 432 C 216 390 256 394 260 434 C 264 466 284 494 332 508 Z" fill="#ffffff" ${LINE}/>
      <path d="M 164 440 Q 152 404 172 378" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 186 368 Q 204 352 228 358" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Back Haunches -->
      <ellipse cx="334" cy="616" rx="68" ry="56" fill="#ffffff" ${LINE}/>
      <ellipse cx="566" cy="616" rx="68" ry="56" fill="#ffffff" ${LINE}/>
      <ellipse cx="300" cy="662" rx="46" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="600" cy="662" rx="46" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Chubby Puppy Body -->
      <path d="M 332 454 C 304 532 314 636 376 668 C 424 688 476 688 524 668 C 586 636 596 532 568 454 Z" fill="#ffffff" ${LINE}/>

      <!-- Tummy Patch & Cute Side Spot -->
      <ellipse cx="450" cy="574" rx="70" ry="80" fill="#ffffff" ${THIN}/>
      <ellipse cx="534" cy="536" rx="34" ry="26" transform="rotate(-22 534 536)" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Paws -->
      <path d="M 374 522 L 366 668 C 366 688 384 698 408 698 C 430 698 442 686 440 666 L 434 524 Z" fill="#ffffff" ${LINE}/>
      <path d="M 466 524 L 460 666 C 458 686 470 698 492 698 C 516 698 534 688 534 668 L 526 522 Z" fill="#ffffff" ${LINE}/>
      <path d="M 392 674 L 392 694 M 414 674 L 414 694" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 486 674 L 486 694 M 508 674 L 508 694" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Collar & Bone Tag -->
      <path d="M 358 430 Q 450 470 542 430 L 534 468 Q 450 504 366 468 Z" fill="#ffffff" ${LINE}/>
      <circle cx="450" cy="482" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 426 502 C 414 494 402 508 412 518 C 402 528 414 542 426 534 L 474 534 C 486 542 498 528 488 518 C 498 508 486 494 474 502 Z" fill="#ffffff" ${THIN}/>

      <!-- Big Floppy Puppy Ears -->
      <path d="M 324 236 C 254 242 216 322 232 406 C 244 456 298 456 322 404 C 338 364 338 296 346 250 Z" fill="#ffffff" ${LINE}/>
      <path d="M 576 236 C 646 242 684 322 668 406 C 656 456 602 456 578 404 C 562 364 562 296 554 250 Z" fill="#ffffff" ${LINE}/>

      <!-- Puppy Head -->
      <ellipse cx="450" cy="310" rx="146" ry="132" fill="#ffffff" ${LINE}/>

      <!-- Cute Eye Patch (colorable!) -->
      <ellipse cx="386" cy="296" rx="50" ry="44" transform="rotate(-14 386 296)" fill="#ffffff" ${THIN}/>

      <!-- Snout / Muzzle & Happy Tongue -->
      <path d="M 432 374 C 432 414 468 414 468 374 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="450" cy="356" rx="58" ry="38" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Eyes, Button Nose & Smile -->
      <ellipse cx="352" cy="354" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="548" cy="354" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="390" cy="298" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="384" cy="290" r="6" fill="#ffffff"/>
      <ellipse cx="510" cy="298" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="504" cy="290" r="6" fill="#ffffff"/>
      <ellipse cx="450" cy="338" rx="24" ry="16" fill="#2b2236"/>
      <ellipse cx="443" cy="333" rx="7" ry="4" fill="#ffffff"/>
      <path d="M 420 364 Q 436 382 450 364 Q 464 382 480 364" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Doggy Food Bowl with Kibble & Bone Emblem -->
      <g>
        <circle cx="744" cy="604" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="786" cy="594" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="828" cy="604" r="24" fill="#ffffff" ${THIN}/>
        <ellipse cx="786" cy="624" rx="88" ry="22" fill="#ffffff" ${LINE}/>
        <path d="M 698 624 L 680 710 Q 786 736 892 710 L 874 624 Q 786 646 698 624 Z" fill="#ffffff" ${LINE}/>
        <path d="M 756 664 C 744 656 734 670 744 678 C 734 686 744 700 756 692 L 816 692 C 828 700 838 686 828 678 C 838 670 828 656 816 664 Z" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'ani-bunny',
    theme: 'animals',
    title: 'Fluffy Bunny',
    emoji: '🐰',
    accent: '#ffd8ec',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Clouds -->
      <path d="M 74 166 C 54 166 48 134 72 122 C 72 92 110 78 136 96 C 160 74 208 86 212 116 C 240 120 248 154 224 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 760 170 C 740 170 734 138 758 126 C 758 96 796 82 822 100 C 846 78 894 90 898 120 C 926 124 934 158 910 170 Z" fill="#ffffff" ${LINE}/>

      <!-- Flower Meadow Hill -->
      <path d="M -10 648 Q 250 598 500 634 Q 760 668 1010 626 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Cotton Tail -->
      <path d="M 616 584 C 632 544 684 536 704 568 C 736 574 742 622 710 644 C 710 676 660 692 630 668 C 606 656 604 612 616 584 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Standing Left Ear -->
      <path d="M 382 260 C 336 168 352 68 408 66 C 458 64 470 162 448 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 396 232 C 370 168 380 102 408 102 C 434 102 440 166 428 232 Z" fill="#ffffff" ${THIN}/>

      <!-- Playful Floppy-Tip Right Ear -->
      <path d="M 552 258 C 534 164 562 72 628 76 C 686 80 732 146 710 218 C 694 252 652 246 644 214 C 636 178 618 160 604 170 C 594 198 594 232 586 266 Z" fill="#ffffff" ${LINE}/>
      <path d="M 578 214 C 574 154 596 112 628 114 C 660 116 680 156 672 198 C 656 176 632 144 606 150 C 590 154 584 186 578 214 Z" fill="#ffffff" ${THIN}/>

      <!-- Chubby Sitting Bunny Body -->
      <path d="M 358 430 C 316 516 324 646 400 684 C 460 708 540 708 600 684 C 676 646 684 516 642 430 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="576" rx="92" ry="96" fill="#ffffff" ${THIN}/>

      <!-- Big Bunny Hind Feet -->
      <ellipse cx="394" cy="686" rx="68" ry="38" fill="#ffffff" ${LINE}/>
      <ellipse cx="394" cy="688" rx="34" ry="18" fill="#ffffff" ${THIN}/>
      <ellipse cx="606" cy="686" rx="68" ry="38" fill="#ffffff" ${LINE}/>
      <ellipse cx="606" cy="688" rx="34" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Big Leafy Carrot Held by Bunny -->
      <g>
        <!-- Carrot Leaf Fronds -->
        <path d="M 594 484 C 614 422 652 406 670 434 C 684 456 654 494 614 504 Z" fill="#ffffff" ${LINE}/>
        <path d="M 608 494 C 656 446 710 450 714 482 C 718 512 666 528 616 518 Z" fill="#ffffff" ${LINE}/>
        <path d="M 606 514 C 656 502 702 528 690 556 C 678 580 632 566 600 532 Z" fill="#ffffff" ${LINE}/>
        <!-- Carrot Body -->
        <path d="M 596 472 C 626 484 632 526 606 552 L 424 624 C 394 634 374 614 388 586 L 542 478 C 562 464 580 466 596 472 Z" fill="#ffffff" ${LINE}/>
        <path d="M 538 482 Q 558 518 564 568" fill="none" ${THIN}/>
        <path d="M 484 520 Q 502 552 508 590" fill="none" ${THIN}/>
        <path d="M 434 554 Q 448 580 452 612" fill="none" ${THIN}/>
      </g>

      <!-- Bunny Front Paws Hugging Carrot -->
      <ellipse cx="426" cy="532" rx="46" ry="30" transform="rotate(-18 426 532)" fill="#ffffff" ${LINE}/>
      <ellipse cx="566" cy="558" rx="46" ry="30" transform="rotate(18 566 558)" fill="#ffffff" ${LINE}/>

      <!-- Round Kawaii Bunny Head -->
      <ellipse cx="500" cy="336" rx="148" ry="126" fill="#ffffff" ${LINE}/>

      <!-- Cheeks, Eyes, Cute Nose, Smile & Whiskers -->
      <ellipse cx="404" cy="368" rx="24" ry="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="596" cy="368" rx="24" ry="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="442" cy="326" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="436" cy="318" r="6" fill="#ffffff"/>
      <ellipse cx="558" cy="326" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="552" cy="318" r="6" fill="#ffffff"/>
      <ellipse cx="500" cy="356" rx="18" ry="13" fill="#ffffff" ${THIN}/>
      <path d="M 472 384 Q 486 402 500 384 Q 514 402 528 384" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 332 346 L 376 354 M 328 374 L 374 374 M 668 346 L 624 354 M 672 374 L 626 374" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Meadow Flowers -->
      <g>
        <path d="M 164 624 L 164 720" fill="none" ${LINE}/>
        <circle cx="136" cy="610" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="610" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="164" cy="582" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="164" cy="638" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="164" cy="610" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 836 630 L 836 724" fill="none" ${LINE}/>
        <circle cx="808" cy="616" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="864" cy="616" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="588" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="644" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="616" r="18" fill="#ffffff" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'ani-panda',
    theme: 'animals',
    title: 'Bamboo Panda',
    emoji: '🐼',
    accent: '#d8f5d8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Background Bamboo Stalks -->
      <g>
        <rect x="108" y="60" width="38" height="164" rx="10" fill="#ffffff" ${LINE}/>
        <rect x="108" y="224" width="38" height="170" rx="10" fill="#ffffff" ${LINE}/>
        <rect x="108" y="394" width="38" height="170" rx="10" fill="#ffffff" ${LINE}/>
        <rect x="108" y="564" width="38" height="120" rx="10" fill="#ffffff" ${LINE}/>
        <path d="M 146 218 C 194 186 244 196 246 226 C 222 246 176 244 146 228 Z" fill="#ffffff" ${THIN}/>
        <path d="M 108 386 C 64 352 44 378 58 408 C 76 420 96 410 108 398 Z" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <rect x="844" y="80" width="38" height="164" rx="10" fill="#ffffff" ${LINE}/>
        <rect x="844" y="244" width="38" height="170" rx="10" fill="#ffffff" ${LINE}/>
        <rect x="844" y="414" width="38" height="170" rx="10" fill="#ffffff" ${LINE}/>
        <rect x="844" y="584" width="38" height="106" rx="10" fill="#ffffff" ${LINE}/>
        <path d="M 844 238 C 796 206 748 216 746 246 C 770 266 814 264 844 248 Z" fill="#ffffff" ${THIN}/>
        <path d="M 882 406 C 926 374 950 398 936 428 C 918 440 896 430 882 418 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Floating Hearts -->
      <path d="M 218 148 C 218 124 250 120 258 142 C 266 120 298 124 298 148 C 298 176 258 202 258 202 C 258 202 218 176 218 148 Z" fill="#ffffff" ${THIN}/>
      <path d="M 710 132 C 710 112 736 108 742 126 C 748 108 774 112 774 132 C 774 154 742 174 742 174 C 742 174 710 154 710 132 Z" fill="#ffffff" ${THIN}/>

      <!-- Meadow Ground -->
      <path d="M -10 662 Q 500 618 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sitting Chubby Panda Body -->
      <path d="M 338 424 C 296 516 308 656 392 692 C 456 716 544 716 608 692 C 692 656 704 516 662 424 Z" fill="#ffffff" ${LINE}/>

      <!-- Panda Shoulder Band & Round Belly -->
      <path d="M 326 490 Q 500 536 674 490 C 668 456 660 434 652 424 L 348 424 C 340 434 332 456 326 490 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="602" rx="108" ry="84" fill="#ffffff" ${THIN}/>

      <!-- Big Round Panda Hind Feet with Paw Pads -->
      <ellipse cx="358" cy="672" rx="68" ry="56" transform="rotate(-14 358 672)" fill="#ffffff" ${LINE}/>
      <ellipse cx="358" cy="686" rx="28" ry="22" fill="#ffffff" ${THIN}/>
      <circle cx="330" cy="648" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="358" cy="638" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="386" cy="648" r="11" fill="#ffffff" ${THIN}/>

      <ellipse cx="642" cy="672" rx="68" ry="56" transform="rotate(14 642 672)" fill="#ffffff" ${LINE}/>
      <ellipse cx="642" cy="686" rx="28" ry="22" fill="#ffffff" ${THIN}/>
      <circle cx="614" cy="648" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="642" cy="638" r="11" fill="#ffffff" ${THIN}/>
      <circle cx="670" cy="648" r="11" fill="#ffffff" ${THIN}/>

      <!-- Big Round Panda Ears -->
      <circle cx="356" cy="186" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="644" cy="186" r="56" fill="#ffffff" ${LINE}/>

      <!-- Big Chubby Panda Head -->
      <ellipse cx="500" cy="312" rx="164" ry="138" fill="#ffffff" ${LINE}/>

      <!-- Classic Panda Eye Patches (colorable!) -->
      <ellipse cx="426" cy="304" rx="44" ry="52" transform="rotate(18 426 304)" fill="#ffffff" ${LINE}/>
      <ellipse cx="574" cy="304" rx="44" ry="52" transform="rotate(-18 574 304)" fill="#ffffff" ${LINE}/>

      <!-- Shiny Eyes, Rosy Cheeks, Wide Nose & Happy Smile -->
      <ellipse cx="430" cy="302" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="424" cy="294" r="6" fill="#ffffff"/>
      <ellipse cx="570" cy="302" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="564" cy="294" r="6" fill="#ffffff"/>
      <ellipse cx="386" cy="368" rx="24" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="614" cy="368" rx="24" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="500" cy="348" rx="24" ry="16" fill="#2b2236"/>
      <ellipse cx="493" cy="343" rx="6" ry="3.5" fill="#ffffff"/>
      <path d="M 468 380 Q 484 398 500 380 Q 516 398 532 380" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Segmented Bamboo Stalk Held by Panda -->
      <g transform="rotate(-26 510 500)">
        <rect x="492" y="346" width="36" height="96" rx="8" fill="#ffffff" ${LINE}/>
        <rect x="492" y="442" width="36" height="106" rx="8" fill="#ffffff" ${LINE}/>
        <rect x="492" y="548" width="36" height="96" rx="8" fill="#ffffff" ${LINE}/>
        <path d="M 528 360 C 578 326 626 344 618 374 C 600 394 556 384 528 370 Z" fill="#ffffff" ${THIN}/>
        <path d="M 492 374 C 446 336 402 356 414 384 C 432 400 468 394 492 384 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Panda Front Arms Hugging Bamboo -->
      <path d="M 332 454 C 314 524 366 574 446 562 C 474 556 482 518 456 500 C 414 484 388 462 372 442 Z" fill="#ffffff" ${LINE}/>
      <path d="M 668 454 C 686 524 634 574 554 562 C 526 556 518 518 544 500 C 586 484 612 462 628 442 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'ani-elephant',
    theme: 'animals',
    title: 'Baby Elephant',
    emoji: '🐘',
    accent: '#cce8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Bright Sunny Sun -->
      <g>
        <path d="M 840 60 L 856 96 L 824 96 Z" fill="#ffffff" ${THIN}/>
        <path d="M 840 248 L 856 212 L 824 212 Z" fill="#ffffff" ${THIN}/>
        <path d="M 746 154 L 782 138 L 782 170 Z" fill="#ffffff" ${THIN}/>
        <path d="M 934 154 L 898 138 L 898 170 Z" fill="#ffffff" ${THIN}/>
        <path d="M 772 86 L 806 100 L 786 120 Z" fill="#ffffff" ${THIN}/>
        <path d="M 908 86 L 874 100 L 894 120 Z" fill="#ffffff" ${THIN}/>
        <path d="M 772 222 L 806 208 L 786 188 Z" fill="#ffffff" ${THIN}/>
        <path d="M 908 222 L 874 208 L 894 188 Z" fill="#ffffff" ${THIN}/>
        <circle cx="840" cy="154" r="54" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Rolling Grass Hill -->
      <path d="M -10 666 Q 340 622 680 658 Q 850 676 1010 648 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Playful Water Droplets & Hearts Spraying from Trunk! -->
      <path d="M 186 244 C 186 220 218 216 226 238 C 234 216 266 220 266 244 C 266 272 226 300 226 300 C 226 300 186 272 186 244 Z" fill="#ffffff" ${LINE}/>
      <path d="M 142 146 C 142 146 172 192 172 214 C 172 232 158 244 142 244 C 126 244 112 232 112 214 C 112 192 142 146 142 146 Z" fill="#ffffff" ${THIN}/>
      <path d="M 254 96 C 254 96 282 140 282 160 C 282 176 268 188 254 188 C 240 188 226 176 226 160 C 226 140 254 96 254 96 Z" fill="#ffffff" ${THIN}/>
      <path d="M 102 276 C 102 276 130 314 130 332 C 130 348 118 360 102 360 C 86 360 74 348 74 332 C 74 314 102 276 102 276 Z" fill="#ffffff" ${THIN}/>
      <path d="M 340 124 C 340 124 364 162 364 180 C 364 194 352 206 340 206 C 328 206 316 194 316 180 C 316 162 340 124 340 124 Z" fill="#ffffff" ${THIN}/>

      <!-- Little Tail with Cute Tuft -->
      <path d="M 738 518 C 786 530 812 566 804 606 C 790 606 782 598 780 584 C 774 562 758 548 730 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 796 594 C 824 598 836 626 814 652 C 788 644 776 618 796 594 Z" fill="#ffffff" ${THIN}/>

      <!-- Back Legs -->
      <path d="M 464 568 L 460 694 C 460 712 478 720 502 720 L 520 720 C 540 720 554 710 554 694 L 550 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 656 566 L 664 694 C 664 712 682 720 706 720 L 724 720 C 744 720 756 710 754 694 L 740 566 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Elephant Body -->
      <ellipse cx="588" cy="526" rx="176" ry="132" fill="#ffffff" ${LINE}/>

      <!-- Front Legs with Cute Rounded Toenails -->
      <path d="M 386 552 L 380 704 C 380 722 398 732 426 732 L 456 732 C 482 732 496 720 494 702 L 488 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 396 730 A 18 18 0 0 1 430 730 Z" fill="#ffffff" ${THIN}/>
      <path d="M 434 730 A 18 18 0 0 1 468 730 Z" fill="#ffffff" ${THIN}/>

      <path d="M 564 568 L 566 704 C 566 722 584 732 612 732 L 642 732 C 668 732 682 720 680 702 L 670 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 580 730 A 18 18 0 0 1 614 730 Z" fill="#ffffff" ${THIN}/>
      <path d="M 618 730 A 18 18 0 0 1 652 730 Z" fill="#ffffff" ${THIN}/>

      <!-- Far Giant Ear peeking behind head -->
      <path d="M 358 274 C 282 260 248 338 272 414 C 292 472 352 468 380 420 Z" fill="#ffffff" ${LINE}/>

      <!-- Elephant Head & Curled Spraying Trunk -->
      <path d="M 332 392 C 288 410 236 422 204 398 C 176 376 184 328 214 316 C 234 308 252 328 242 348 C 236 360 250 370 272 362 C 306 350 326 322 332 288 C 344 226 406 188 476 196 C 546 204 596 266 592 346 C 588 430 524 484 446 478 C 392 474 352 440 332 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 272 364 Q 284 388 276 410" fill="none" ${THIN}/>
      <path d="M 234 374 Q 242 396 232 412" fill="none" ${THIN}/>

      <!-- Huge Cute Foreground Ear (outer + inner!) -->
      <path d="M 510 258 C 566 206 672 222 696 312 C 718 394 668 486 586 488 C 522 490 490 426 498 352 C 502 314 504 282 510 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 294 C 578 260 644 274 658 332 C 670 384 636 444 584 444 C 544 444 526 398 532 348 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheek, Expressive Eye & Sweet Smile -->
      <ellipse cx="436" cy="382" rx="24" ry="15" fill="#ffffff" ${THIN}/>
      <ellipse cx="416" cy="326" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="410" cy="318" r="6" fill="#ffffff"/>
      <path d="M 358 416 Q 386 438 416 420" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-giraffe',
    theme: 'animals',
    title: 'Tall Giraffe',
    emoji: '🦒',
    accent: '#fff0b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Clouds -->
      <path d="M 76 170 C 56 170 50 138 74 126 C 74 96 112 82 138 100 C 162 78 210 90 214 120 C 242 124 250 158 226 170 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 114 C 548 114 544 90 562 80 C 564 56 596 46 616 60 C 636 44 674 54 678 78 C 700 82 706 106 688 114 Z" fill="#ffffff" ${THIN}/>

      <!-- Savanna Hill -->
      <path d="M -10 668 Q 340 626 680 660 Q 860 676 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Leafy Tree Branch Extending from Right -->
      <g>
        <path d="M 1010 176 Q 890 194 794 244 L 804 274 Q 896 226 1010 214 Z" fill="#ffffff" ${LINE}/>
        <path d="M 862 212 C 832 150 874 102 924 124 C 966 142 948 198 896 210 Z" fill="#ffffff" ${LINE}/>
        <path d="M 790 230 C 746 174 786 122 838 144 C 874 160 864 214 818 232 Z" fill="#ffffff" ${LINE}/>
        <path d="M 824 268 C 864 274 906 318 874 352 C 844 382 798 346 806 284 Z" fill="#ffffff" ${LINE}/>
        <path d="M 728 260 C 748 222 796 220 806 254 C 814 282 764 294 728 260 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Giraffe Tail with Tuft -->
      <path d="M 272 476 C 218 498 192 548 202 598 L 222 592 C 216 556 236 518 282 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 210 582 C 234 596 232 632 204 652 C 180 632 184 596 210 582 Z" fill="#ffffff" ${THIN}/>

      <!-- Back Legs & Hooves -->
      <path d="M 294 556 L 284 714 C 284 726 296 734 314 734 L 330 734 C 344 734 352 724 350 710 L 344 558 Z" fill="#ffffff" ${LINE}/>
      <path d="M 285 696 L 349 696 L 350 712 C 352 724 344 734 330 734 L 314 734 C 296 734 284 726 284 714 Z" fill="#ffffff" ${LINE}/>

      <path d="M 454 554 L 466 714 C 468 726 480 734 498 734 L 514 734 C 528 734 536 724 534 710 L 516 554 Z" fill="#ffffff" ${LINE}/>
      <path d="M 465 696 L 533 696 L 534 712 C 536 724 528 734 514 734 L 498 734 C 480 734 468 726 466 714 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck Mane Tufts -->
      <path d="M 476 238 C 446 244 436 276 456 294 L 486 286 Z" fill="#ffffff" ${THIN}/>
      <path d="M 464 294 C 434 302 424 336 446 354 L 478 344 Z" fill="#ffffff" ${THIN}/>
      <path d="M 452 352 C 422 362 414 396 436 414 L 468 402 Z" fill="#ffffff" ${THIN}/>

      <!-- Giraffe Body & Tall Neck -->
      <path d="M 498 206 L 574 226 L 546 474 C 566 508 564 568 524 592 C 470 622 350 622 294 590 C 254 568 250 492 288 456 C 322 426 392 428 452 436 Z" fill="#ffffff" ${LINE}/>

      <!-- Lots of Big Fun-to-Color Giraffe Spots! -->
      <circle cx="334" cy="498" r="30" fill="#ffffff" ${THIN}/>
      <ellipse cx="422" cy="488" rx="34" ry="26" fill="#ffffff" ${THIN}/>
      <circle cx="386" cy="560" r="28" fill="#ffffff" ${THIN}/>
      <ellipse cx="496" cy="534" rx="30" ry="24" fill="#ffffff" ${THIN}/>
      <ellipse cx="518" cy="410" rx="24" ry="20" fill="#ffffff" ${THIN}/>
      <ellipse cx="508" cy="342" rx="22" ry="18" fill="#ffffff" ${THIN}/>
      <ellipse cx="534" cy="278" rx="20" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Hooves -->
      <path d="M 332 562 L 328 726 C 328 738 340 746 358 746 L 374 746 C 388 746 396 736 394 722 L 388 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 329 708 L 393 708 L 394 724 C 396 736 388 746 374 746 L 358 746 C 340 746 328 738 328 726 Z" fill="#ffffff" ${LINE}/>

      <path d="M 490 562 L 500 726 C 502 738 514 746 532 746 L 548 746 C 562 746 570 736 568 722 L 552 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 499 708 L 567 708 L 568 724 C 570 736 562 746 548 746 L 532 746 C 514 746 502 738 500 726 Z" fill="#ffffff" ${LINE}/>

      <!-- Ossicones (Giraffe Horns) & Ears -->
      <path d="M 520 134 L 502 82" fill="none" ${LINE}/>
      <circle cx="498" cy="74" r="18" fill="#ffffff" ${LINE}/>
      <path d="M 572 132 L 584 78" fill="none" ${LINE}/>
      <circle cx="586" cy="70" r="18" fill="#ffffff" ${LINE}/>
      <path d="M 502 152 C 454 132 436 164 468 190 C 484 202 504 196 512 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Friendly Giraffe Head & Big Muzzle -->
      <path d="M 502 156 C 514 118 576 112 612 142 C 632 158 648 176 680 184 C 712 192 722 232 698 258 C 674 282 612 280 564 268 C 512 256 488 202 502 156 Z" fill="#ffffff" ${LINE}/>
      <path d="M 632 174 C 618 206 620 246 644 274 C 672 276 692 268 702 254 C 720 228 712 192 680 184 C 660 180 646 178 632 174 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheek, Eye, Nostril & Happy Smile -->
      <ellipse cx="590" cy="236" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="584" cy="186" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="579" cy="179" r="5" fill="#ffffff"/>
      <circle cx="678" cy="212" r="6" fill="#2b2236"/>
      <path d="M 638 248 Q 664 264 692 246" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-lion',
    theme: 'animals',
    title: 'Friendly Lion Cub',
    emoji: '🦁',
    accent: '#ffe4a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Big Warm Sun & Fluffy Cloud -->
      <g>
        <path d="M 150 56 L 166 94 L 134 94 Z" fill="#ffffff" ${THIN}/>
        <path d="M 150 244 L 166 206 L 134 206 Z" fill="#ffffff" ${THIN}/>
        <path d="M 56 150 L 94 134 L 94 166 Z" fill="#ffffff" ${THIN}/>
        <path d="M 244 150 L 206 134 L 206 166 Z" fill="#ffffff" ${THIN}/>
        <path d="M 82 82 L 116 96 L 96 116 Z" fill="#ffffff" ${THIN}/>
        <path d="M 218 82 L 184 96 L 204 116 Z" fill="#ffffff" ${THIN}/>
        <path d="M 82 218 L 116 204 L 96 184 Z" fill="#ffffff" ${THIN}/>
        <path d="M 218 218 L 184 204 L 204 184 Z" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="150" r="54" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 754 176 C 734 176 728 144 752 132 C 752 102 790 88 816 106 C 840 84 888 96 892 126 C 920 130 928 164 904 176 Z" fill="#ffffff" ${LINE}/>

      <!-- Savanna Hill -->
      <path d="M -10 660 Q 500 612 1010 660 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Swishing Lion Tail with Tufted Tip -->
      <path d="M 622 612 C 718 624 794 576 802 504 C 806 474 780 468 774 498 C 766 550 704 584 624 574 Z" fill="#ffffff" ${LINE}/>
      <path d="M 784 484 C 764 434 798 394 832 414 C 860 432 854 480 814 502 C 800 506 788 498 784 484 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Haunches -->
      <ellipse cx="378" cy="632" rx="68" ry="54" fill="#ffffff" ${LINE}/>
      <ellipse cx="622" cy="632" rx="68" ry="54" fill="#ffffff" ${LINE}/>

      <!-- Chubby Sitting Lion Cub Body -->
      <path d="M 380 466 C 348 538 358 646 420 680 C 468 702 532 702 580 680 C 642 646 652 538 620 466 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="500" cy="596" rx="78" ry="82" fill="#ffffff" ${THIN}/>

      <!-- Front Legs & Chunky Paws -->
      <path d="M 414 544 L 404 682 C 402 702 420 714 446 714 C 470 714 484 702 482 682 L 478 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 522 548 L 518 682 C 516 702 530 714 554 714 C 580 714 598 702 596 682 L 586 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 690 L 432 710 M 456 690 L 456 710" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 544 690 L 544 710 M 568 690 L 568 710" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Big Scalloped Petal-Like Fluffy Mane (12 individual chunky colorable petals!) -->
      <g>
        <circle cx="500" cy="144" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="588" cy="166" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="654" cy="232" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="678" cy="322" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="654" cy="410" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="588" cy="474" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="500" cy="496" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="412" cy="474" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="346" cy="410" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="322" cy="322" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="346" cy="232" r="62" fill="#ffffff" ${LINE}/>
        <circle cx="412" cy="166" r="62" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Cute Round Lion Ears Peeking Through Mane -->
      <circle cx="386" cy="204" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="386" cy="204" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="614" cy="204" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="614" cy="204" r="24" fill="#ffffff" ${THIN}/>

      <!-- Adorable Smiling Lion Cub Face -->
      <ellipse cx="500" cy="326" rx="134" ry="122" fill="#ffffff" ${LINE}/>

      <!-- Muzzle Cheeks, Nose, Eyes & Smile -->
      <ellipse cx="472" cy="376" rx="34" ry="26" fill="#ffffff" ${THIN}/>
      <ellipse cx="528" cy="376" rx="34" ry="26" fill="#ffffff" ${THIN}/>
      <polygon points="478,342 522,342 500,366" fill="#ffffff" ${THIN}/>
      <ellipse cx="412" cy="358" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="588" cy="358" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="446" cy="306" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="440" cy="298" r="6" fill="#ffffff"/>
      <ellipse cx="554" cy="306" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="548" cy="298" r="6" fill="#ffffff"/>
      <path d="M 476 382 Q 488 396 500 382 Q 512 396 524 382" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 358 340 L 394 346 M 356 364 L 392 364 M 642 340 L 606 346 M 644 364 L 608 364" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-koala',
    theme: 'animals',
    title: 'Cozy Koala',
    emoji: '🐨',
    accent: '#dce8f5',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Clouds & Floating Hearts -->
      <path d="M 74 166 C 54 166 48 134 72 122 C 72 92 110 78 136 96 C 160 74 208 86 212 116 C 240 120 248 154 224 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 756 168 C 736 168 730 136 754 124 C 754 94 792 80 818 98 C 842 76 890 88 894 118 C 922 122 930 156 906 168 Z" fill="#ffffff" ${LINE}/>
      <path d="M 224 274 C 224 252 254 248 260 268 C 266 248 296 252 296 274 C 296 298 260 322 260 322 C 260 322 224 298 224 274 Z" fill="#ffffff" ${THIN}/>
      <path d="M 744 264 C 744 244 770 240 776 258 C 782 240 808 244 808 264 C 808 286 776 306 776 306 C 776 306 744 286 744 264 Z" fill="#ffffff" ${THIN}/>

      <!-- Far Koala Arm & Leg Peeking Behind Branch -->
      <ellipse cx="644" cy="436" rx="46" ry="32" transform="rotate(-16 644 436)" fill="#ffffff" ${LINE}/>
      <ellipse cx="662" cy="596" rx="46" ry="34" transform="rotate(14 662 596)" fill="#ffffff" ${LINE}/>

      <!-- Eucalyptus Tree Trunk & Leafy Branches -->
      <g>
        <!-- Left & Right Leaf Twigs -->
        <path d="M 196 594 C 138 566 100 606 126 646 C 148 674 198 656 218 614 Z" fill="#ffffff" ${LINE}/>
        <path d="M 230 634 C 184 686 216 742 260 726 C 292 712 290 658 256 626 Z" fill="#ffffff" ${LINE}/>
        <path d="M 728 386 C 746 318 810 300 834 344 C 854 382 802 426 740 412 Z" fill="#ffffff" ${LINE}/>
        <path d="M 766 436 C 836 420 886 462 864 504 C 844 540 784 522 752 464 Z" fill="#ffffff" ${LINE}/>
        <path d="M 812 316 C 858 266 916 284 912 330 C 908 368 854 374 812 344 Z" fill="#ffffff" ${LINE}/>
        <!-- Main Sturdy Eucalyptus Branch -->
        <path d="M -10 730 C 176 624 386 520 620 444 L 836 334 L 866 382 L 664 508 C 444 594 238 692 80 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
        <path d="M 280 578 L 222 496 L 260 478 L 328 558 Z" fill="#ffffff" ${LINE}/>
        <!-- Leaves on Upper Left Twig -->
        <path d="M 228 492 C 168 476 144 420 184 396 C 222 374 260 426 248 484 Z" fill="#ffffff" ${LINE}/>
        <path d="M 252 478 C 254 414 306 384 334 420 C 358 450 318 496 266 492 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Chubby Cozy Koala Body -->
      <ellipse cx="476" cy="512" rx="134" ry="148" transform="rotate(-14 476 512)" fill="#ffffff" ${LINE}/>
      <ellipse cx="486" cy="526" rx="84" ry="96" transform="rotate(-14 486 526)" fill="#ffffff" ${THIN}/>

      <!-- Koala Front Arm & Leg Wrapping Around Branch -->
      <path d="M 412 462 C 470 460 546 478 580 516 C 598 538 584 574 552 574 C 504 574 440 548 398 524 Z" fill="#ffffff" ${LINE}/>
      <path d="M 454 584 C 516 584 586 608 608 646 C 622 670 600 700 568 696 C 520 690 462 662 428 634 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Fluffy Scalloped Koala Ears -->
      <path d="M 358 214 C 314 166 248 186 244 242 C 216 262 222 316 260 330 C 266 374 326 386 364 348 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="304" cy="282" rx="44" ry="50" transform="rotate(-14 304 282)" fill="#ffffff" ${THIN}/>

      <path d="M 604 190 C 654 148 720 178 716 236 C 744 260 732 314 692 324 C 680 368 620 374 586 332 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="652" cy="264" rx="44" ry="50" transform="rotate(14 652 264)" fill="#ffffff" ${THIN}/>

      <!-- Big Cozy Koala Head -->
      <ellipse cx="478" cy="296" rx="146" ry="132" transform="rotate(-6 478 296)" fill="#ffffff" ${LINE}/>

      <!-- Iconic Big Plump Koala Nose, Cheeks, Shiny Eyes & Smile -->
      <ellipse cx="484" cy="316" rx="34" ry="44" transform="rotate(-6 484 316)" fill="#ffffff" ${LINE}/>
      <ellipse cx="386" cy="336" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="578" cy="320" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="412" cy="284" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="406" cy="276" r="6" fill="#ffffff"/>
      <ellipse cx="550" cy="272" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="544" cy="264" r="6" fill="#ffffff"/>
      <path d="M 456 374 Q 488 396 518 368" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-penguin',
    theme: 'animals',
    title: 'Happy Penguin',
    emoji: '🐧',
    accent: '#c8f0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Chunky Colorable Snowflakes in Sky -->
      <g>
        <path d="M 164 118 L 182 152 L 220 152 L 194 182 L 210 218 L 172 204 L 146 230 L 142 192 L 106 180 L 138 158 Z" fill="#ffffff" ${THIN}/>
        <path d="M 836 126 L 854 160 L 892 160 L 866 190 L 882 226 L 844 212 L 818 238 L 814 200 L 778 188 L 810 166 Z" fill="#ffffff" ${THIN}/>
        <path d="M 212 310 L 224 334 L 250 338 L 228 354 L 234 380 L 212 366 L 190 380 L 196 354 L 174 338 L 200 334 Z" fill="#ffffff" ${THIN}/>
        <path d="M 800 326 L 812 350 L 838 354 L 816 370 L 822 396 L 800 382 L 778 396 L 784 370 L 762 354 L 788 350 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Chilly Ocean Waves -->
      <path d="M -10 660 Q 130 624 270 660 Q 410 696 550 660 Q 690 624 830 660 Q 930 684 1010 656 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Chunky Faceted Iceberg Platform -->
      <path d="M 156 672 L 234 614 L 766 614 L 844 672 L 784 748 L 216 748 Z" fill="#ffffff" ${LINE}/>
      <path d="M 156 672 L 284 694 L 500 682 L 716 694 L 844 672" fill="none" ${THIN}/>

      <!-- Happy Penguin Flipper Wings -->
      <path d="M 332 456 C 244 470 206 534 242 566 C 272 590 326 554 352 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 668 456 C 756 470 794 534 758 566 C 728 590 674 554 648 518 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Webbed Penguin Feet -->
      <path d="M 372 652 C 334 654 316 686 346 704 C 378 720 444 714 456 682 C 464 660 416 650 372 652 Z" fill="#ffffff" ${LINE}/>
      <path d="M 628 652 C 666 654 684 686 654 704 C 622 720 556 714 544 682 C 536 660 584 650 628 652 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Penguin Body -->
      <ellipse cx="500" cy="496" rx="176" ry="184" fill="#ffffff" ${LINE}/>

      <!-- Heart-Topped Penguin Belly Patch -->
      <path d="M 500 418 C 464 388 380 410 380 510 C 380 606 436 658 500 658 C 564 658 620 606 620 510 C 620 410 536 388 500 418 Z" fill="#ffffff" ${THIN}/>

      <!-- Round Penguin Head -->
      <ellipse cx="500" cy="316" rx="146" ry="128" fill="#ffffff" ${LINE}/>

      <!-- Classic Penguin Face Mask -->
      <path d="M 500 264 C 462 222 384 248 386 322 C 388 384 438 418 500 418 C 562 418 612 384 614 322 C 616 248 538 222 500 264 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Eyes & Cute Diamond Beak -->
      <ellipse cx="416" cy="350" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="584" cy="350" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="446" cy="312" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="440" cy="304" r="6" fill="#ffffff"/>
      <ellipse cx="554" cy="312" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="548" cy="304" r="6" fill="#ffffff"/>
      <path d="M 464 344 Q 500 326 536 344 Q 500 386 464 344 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 350 Q 500 364 524 350" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>

      <!-- Striped Cozy Winter Scarf -->
      <g>
        <!-- Dangling Scarf Tail -->
        <path d="M 564 434 L 626 446 L 656 570 L 584 584 Z" fill="#ffffff" ${LINE}/>
        <path d="M 571 482 L 636 492" fill="none" ${THIN}/>
        <path d="M 578 532 L 646 540" fill="none" ${THIN}/>
        <!-- Neck Wrap Band -->
        <path d="M 360 398 Q 500 444 640 398 L 646 448 Q 500 492 354 448 Z" fill="#ffffff" ${LINE}/>
        <path d="M 426 418 L 420 468" fill="none" ${THIN}/>
        <path d="M 500 428 L 500 476" fill="none" ${THIN}/>
        <path d="M 574 418 L 580 468" fill="none" ${THIN}/>
      </g>

      <!-- Pom-Pom Winter Hat -->
      <g>
        <circle cx="500" cy="96" r="36" fill="#ffffff" ${LINE}/>
        <path d="M 382 214 C 386 132 436 106 500 106 C 564 106 614 132 618 214 Z" fill="#ffffff" ${LINE}/>
        <path d="M 392 172 Q 500 156 608 172" fill="none" ${THIN}/>
        <path d="M 366 206 Q 500 184 634 206 L 630 246 Q 500 226 370 246 Z" fill="#ffffff" ${LINE}/>
        <path d="M 432 200 L 430 240" fill="none" ${THIN}/>
        <path d="M 500 194 L 500 234" fill="none" ${THIN}/>
        <path d="M 568 200 L 570 240" fill="none" ${THIN}/>
      </g>
    </svg>`
  },

  {
    id: 'ani-fox',
    theme: 'animals',
    title: 'Woodland Fox',
    emoji: '🦊',
    accent: '#ffd6ba',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Forest Leaves & Star -->
      <path d="M 170 154 C 122 140 104 94 144 82 C 182 70 202 114 170 154 Z" fill="#ffffff" ${THIN}/>
      <path d="M 832 146 L 846 180 L 882 184 L 854 208 L 862 244 L 832 224 L 802 244 L 810 208 L 782 184 L 818 180 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 318 C 896 306 914 260 874 248 C 836 236 818 282 848 318 Z" fill="#ffffff" ${THIN}/>

      <!-- Woodland Forest Ground Hill -->
      <path d="M -10 662 Q 300 616 620 654 Q 820 676 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Spotted Toadstool Mushroom on Left -->
      <g>
        <path d="M 152 574 L 142 686 Q 186 700 230 686 L 220 574 Z" fill="#ffffff" ${LINE}/>
        <path d="M 92 578 C 92 496 280 496 280 578 Q 186 598 92 578 Z" fill="#ffffff" ${LINE}/>
        <circle cx="152" cy="542" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="222" cy="548" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="516" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Small Spotted Toadstool Mushroom on Right -->
      <g>
        <path d="M 812 606 L 804 690 Q 838 702 872 690 L 864 606 Z" fill="#ffffff" ${LINE}/>
        <path d="M 766 610 C 766 544 910 544 910 610 Q 838 626 766 610 Z" fill="#ffffff" ${LINE}/>
        <circle cx="814" cy="580" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="864" cy="582" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Huge Fluffy Curled Fox Tail with Scalloped White Tip -->
      <path d="M 550 564 C 676 588 776 516 768 416 C 762 352 702 332 666 376 C 640 408 656 462 620 494 C 594 516 560 518 538 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 666 376 C 702 332 762 352 768 416 C 770 434 766 452 760 468 C 740 450 718 468 702 452 C 686 436 664 446 650 426 C 648 408 654 390 666 376 Z" fill="#ffffff" ${LINE}/>

      <!-- Sitting Fox Body -->
      <path d="M 380 432 C 344 514 348 634 404 676 C 454 698 526 698 576 676 C 632 634 636 514 600 432 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Scalloped Chest Bib -->
      <path d="M 412 436 C 402 496 420 554 452 574 C 468 558 476 582 490 584 C 504 582 512 558 528 574 C 560 554 578 496 568 436 Z" fill="#ffffff" ${THIN}/>

      <!-- Front Fox Legs & Paws -->
      <path d="M 426 536 L 420 676 C 420 694 436 704 456 704 C 474 704 484 692 482 676 L 478 538 Z" fill="#ffffff" ${LINE}/>
      <path d="M 422 652 L 480 652" fill="none" ${THIN}/>
      <path d="M 502 538 L 498 676 C 496 692 506 704 524 704 C 544 704 560 694 560 676 L 554 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 652 L 558 652" fill="none" ${THIN}/>

      <!-- Big Pointy Fox Ears -->
      <path d="M 358 276 L 314 118 L 444 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 248 L 340 156 L 418 208 Z" fill="#ffffff" ${THIN}/>
      <path d="M 622 276 L 666 118 L 536 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 614 248 L 640 156 L 562 208 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Wide-Cheeked Fox Head -->
      <path d="M 334 328 C 336 232 406 184 490 184 C 574 184 644 232 646 328 C 646 382 574 446 490 446 C 406 446 334 382 334 328 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Curved Fox Cheek & Muzzle Mask -->
      <path d="M 334 328 Q 412 316 490 374 Q 568 316 646 328 C 646 382 574 446 490 446 C 406 446 334 382 334 328 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Expressive Eyes, Button Nose & Sweet Smile -->
      <ellipse cx="394" cy="364" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="586" cy="364" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="430" cy="306" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="424" cy="298" r="6" fill="#ffffff"/>
      <ellipse cx="550" cy="306" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="544" cy="298" r="6" fill="#ffffff"/>
      <ellipse cx="490" cy="378" rx="20" ry="15" fill="#2b2236"/>
      <ellipse cx="484" cy="373" rx="6" ry="3.5" fill="#ffffff"/>
      <path d="M 464 406 Q 478 420 490 406 Q 502 420 516 406" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-owl',
    theme: 'animals',
    title: 'Starry Owl',
    emoji: '🦉',
    accent: '#e0d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Crescent Moon & Twinkling Stars -->
      <path d="M 190 92 C 122 104 90 174 114 238 C 138 302 212 326 268 290 C 216 292 174 256 168 206 C 162 158 184 118 220 96 C 210 92 200 90 190 92 Z" fill="#ffffff" ${LINE}/>
      <path d="M 824 102 L 840 144 L 884 150 L 850 178 L 858 222 L 824 200 L 790 222 L 798 178 L 764 150 L 808 144 Z" fill="#ffffff" ${LINE}/>
      <path d="M 278 272 L 288 300 L 318 304 L 294 322 L 300 350 L 278 334 L 256 350 L 262 322 L 238 304 L 268 300 Z" fill="#ffffff" ${THIN}/>
      <path d="M 758 296 L 768 324 L 798 328 L 774 346 L 780 374 L 758 358 L 736 374 L 742 346 L 718 328 L 748 324 Z" fill="#ffffff" ${THIN}/>
      <path d="M 142 404 L 152 430 L 180 434 L 158 450 L 164 476 L 142 462 L 120 476 L 126 450 L 104 434 L 132 430 Z" fill="#ffffff" ${THIN}/>

      <!-- Tree Branch & Leafy Twigs -->
      <g>
        <path d="M 164 624 C 110 568 122 508 174 516 C 218 524 226 578 194 622 Z" fill="#ffffff" ${LINE}/>
        <path d="M 232 694 C 190 742 226 786 272 764 C 304 746 296 704 256 686 Z" fill="#ffffff" ${LINE}/>
        <path d="M 790 618 C 836 558 898 564 892 612 C 886 654 832 666 792 640 Z" fill="#ffffff" ${LINE}/>
        <path d="M 756 690 C 804 736 858 714 844 670 C 832 634 784 646 756 690 Z" fill="#ffffff" ${LINE}/>
        <path d="M -10 644 Q 250 610 500 638 Q 750 666 1010 620 L 1010 682 Q 750 726 500 698 Q 250 672 -10 706 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Tufted Owl Ear Horns -->
      <path d="M 358 216 C 326 150 364 114 414 156 L 428 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 216 C 674 150 636 114 586 156 L 572 192 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Round Owl Body -->
      <ellipse cx="500" cy="416" rx="194" ry="236" fill="#ffffff" ${LINE}/>

      <!-- Folded Wings Hugging Sides -->
      <path d="M 326 364 C 254 410 248 524 316 584 C 350 546 364 474 344 394 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 476 Q 316 490 344 474" fill="none" ${THIN}/>
      <path d="M 674 364 C 746 410 752 524 684 584 C 650 546 636 474 656 394 Z" fill="#ffffff" ${LINE}/>
      <path d="M 716 476 Q 684 490 656 474" fill="none" ${THIN}/>

      <!-- Big Oval Belly with Scalloped Feathers (colorable individual scales!) -->
      <ellipse cx="500" cy="508" rx="128" ry="126" fill="#ffffff" ${LINE}/>
      <!-- Row 1 Scales -->
      <path d="M 396 446 A 35 35 0 0 0 466 446 Z" fill="#ffffff" ${THIN}/>
      <path d="M 465 446 A 35 35 0 0 0 535 446 Z" fill="#ffffff" ${THIN}/>
      <path d="M 534 446 A 35 35 0 0 0 604 446 Z" fill="#ffffff" ${THIN}/>
      <!-- Row 2 Scales -->
      <path d="M 406 508 A 32 32 0 0 0 470 508 Z" fill="#ffffff" ${THIN}/>
      <path d="M 468 508 A 32 32 0 0 0 532 508 Z" fill="#ffffff" ${THIN}/>
      <path d="M 530 508 A 32 32 0 0 0 594 508 Z" fill="#ffffff" ${THIN}/>
      <!-- Row 3 Scales -->
      <path d="M 434 568 A 33 33 0 0 0 500 568 Z" fill="#ffffff" ${THIN}/>
      <path d="M 500 568 A 33 33 0 0 0 566 568 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Owl Feet Gripping Branch -->
      <g>
        <ellipse cx="406" cy="642" rx="16" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="436" cy="644" rx="16" ry="28" fill="#ffffff" ${LINE}/>
        <ellipse cx="466" cy="642" rx="16" ry="26" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <ellipse cx="534" cy="642" rx="16" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="564" cy="644" rx="16" ry="28" fill="#ffffff" ${LINE}/>
        <ellipse cx="594" cy="642" rx="16" ry="26" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Giant Expressive Spectacle Eye Rings -->
      <circle cx="426" cy="306" r="76" fill="#ffffff" ${LINE}/>
      <circle cx="574" cy="306" r="76" fill="#ffffff" ${LINE}/>

      <!-- Big Shiny Owl Eyes & Diamond Beak -->
      <circle cx="428" cy="306" r="36" fill="#2b2236"/>
      <circle cx="416" cy="292" r="12" fill="#ffffff"/>
      <circle cx="440" cy="320" r="6" fill="#ffffff"/>
      <circle cx="572" cy="306" r="36" fill="#2b2236"/>
      <circle cx="560" cy="292" r="12" fill="#ffffff"/>
      <circle cx="584" cy="320" r="6" fill="#ffffff"/>

      <polygon points="500,322 532,356 500,398 468,356" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'ani-turtle',
    theme: 'animals',
    title: 'Sea Turtle',
    emoji: '🐢',
    accent: '#b8f2e0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Ocean Bubbles -->
      <circle cx="152" cy="186" r="34" fill="#ffffff" ${THIN}/>
      <circle cx="222" cy="126" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="844" cy="176" r="32" fill="#ffffff" ${THIN}/>
      <circle cx="786" cy="116" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="888" cy="264" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="122" cy="286" r="20" fill="#ffffff" ${THIN}/>

      <!-- Sandy Seafloor -->
      <path d="M -10 692 Q 300 648 640 688 Q 840 708 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Swaying Seaweed Ribbons -->
      <path d="M 106 720 C 78 634 142 560 112 464 C 98 418 128 386 146 426 C 174 504 124 584 156 716 Z" fill="#ffffff" ${LINE}/>
      <path d="M 184 720 C 174 654 224 606 206 534 C 198 498 228 486 240 520 C 260 584 218 642 232 720 Z" fill="#ffffff" ${LINE}/>
      <path d="M 858 724 C 826 636 894 562 864 466 C 850 420 882 390 898 430 C 926 508 876 588 908 720 Z" fill="#ffffff" ${LINE}/>

      <!-- Little Turtle Tail -->
      <path d="M 226 424 L 154 448 L 222 478 Z" fill="#ffffff" ${LINE}/>

      <!-- Back Flippers -->
      <path d="M 284 480 C 232 528 214 594 252 612 C 288 628 338 574 352 512 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 292 C 378 214 398 144 446 150 C 488 156 500 228 476 296 Z" fill="#ffffff" ${LINE}/>

      <!-- Extending Turtle Neck & Happy Head -->
      <path d="M 608 354 C 668 336 724 278 794 294 C 856 308 880 374 848 424 C 818 468 742 462 698 430 C 664 422 632 426 604 428 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="776" cy="396" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="786" cy="348" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="780" cy="340" r="6" fill="#ffffff"/>
      <path d="M 790 420 Q 824 434 846 406" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Big Domed Turtle Shell with Rim & Geometric Patterned Plates -->
      <ellipse cx="436" cy="402" rx="228" ry="166" fill="#ffffff" ${LINE}/>
      <ellipse cx="436" cy="402" rx="188" ry="130" fill="#ffffff" ${LINE}/>
      <!-- Center Hexagon Plate -->
      <polygon points="376,368 436,334 496,368 496,436 436,470 376,436" fill="#ffffff" ${LINE}/>
      <!-- Dividing Spokes Connecting Center Hexagon to Inner Shell Ring -->
      <path d="M 436 334 L 436 272" fill="none" ${LINE}/>
      <path d="M 496 368 L 598 333" fill="none" ${LINE}/>
      <path d="M 496 436 L 598 471" fill="none" ${LINE}/>
      <path d="M 436 470 L 436 532" fill="none" ${LINE}/>
      <path d="M 376 436 L 274 471" fill="none" ${LINE}/>
      <path d="M 376 368 L 274 333" fill="none" ${LINE}/>
      <!-- Rim Scutes (Dividers between outer & inner oval) -->
      <path d="M 342 289 L 322 258" fill="none" ${THIN}/>
      <path d="M 530 289 L 550 258" fill="none" ${THIN}/>
      <path d="M 624 402 L 664 402" fill="none" ${THIN}/>
      <path d="M 530 515 L 550 546" fill="none" ${THIN}/>
      <path d="M 342 515 L 322 546" fill="none" ${THIN}/>
      <path d="M 248 402 L 208 402" fill="none" ${THIN}/>

      <!-- Wide Sweeping Front Flipper (in foreground!) -->
      <path d="M 484 484 C 464 584 522 678 588 672 C 638 666 644 596 604 524 C 580 484 542 468 484 484 Z" fill="#ffffff" ${LINE}/>
      <circle cx="556" cy="564" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="584" cy="618" r="16" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  {
    id: 'ani-dolphin',
    theme: 'animals',
    title: 'Jumping Dolphin',
    emoji: '🐬',
    accent: '#bfeaff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Big Graceful Rainbow Arch (4 Colorable Bands!) -->
      <path d="M 86 640 A 414 414 0 0 1 914 640 L 860 640 A 360 360 0 0 0 140 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 140 640 A 360 360 0 0 1 860 640 L 806 640 A 306 306 0 0 0 194 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 194 640 A 306 306 0 0 1 806 640 L 752 640 A 252 252 0 0 0 248 640 Z" fill="#ffffff" ${LINE}/>
      <path d="M 248 640 A 252 252 0 0 1 752 640 L 698 640 A 198 198 0 0 0 302 640 Z" fill="#ffffff" ${LINE}/>

      <!-- Bright Sunny Sun in Upper Left -->
      <g>
        <path d="M 144 56 L 158 90 L 130 90 Z" fill="#ffffff" ${THIN}/>
        <path d="M 144 224 L 158 190 L 130 190 Z" fill="#ffffff" ${THIN}/>
        <path d="M 60 140 L 94 126 L 94 154 Z" fill="#ffffff" ${THIN}/>
        <path d="M 228 140 L 194 126 L 194 154 Z" fill="#ffffff" ${THIN}/>
        <path d="M 82 78 L 112 92 L 94 110 Z" fill="#ffffff" ${THIN}/>
        <path d="M 206 78 L 176 92 L 194 110 Z" fill="#ffffff" ${THIN}/>
        <path d="M 82 202 L 112 188 L 94 170 Z" fill="#ffffff" ${THIN}/>
        <path d="M 206 202 L 176 188 L 194 170 Z" fill="#ffffff" ${THIN}/>
        <circle cx="144" cy="140" r="48" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Splash Droplets & Bubbles -->
      <circle cx="246" cy="526" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="192" cy="466" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="776" cy="534" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="826" cy="472" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="496" cy="508" r="22" fill="#ffffff" ${THIN}/>

      <!-- Far Pectoral Flipper -->
      <path d="M 594 374 C 652 394 690 434 672 464 C 648 484 598 446 574 406 Z" fill="#ffffff" ${LINE}/>

      <!-- Dorsal Fin -->
      <path d="M 404 228 C 362 156 300 154 294 198 C 318 220 330 250 326 276 Z" fill="#ffffff" ${LINE}/>

      <!-- Forked Tail Flukes -->
      <path d="M 248 532 C 176 520 144 568 184 612 C 216 604 246 592 272 574 C 296 612 344 624 366 588 C 362 544 316 526 286 528 Z" fill="#ffffff" ${LINE}/>

      <!-- Joyful Leaping Dolphin Body -->
      <path d="M 248 536 C 242 356 350 206 508 210 C 618 212 696 276 720 354 C 760 364 786 388 776 414 C 766 436 726 438 692 426 C 658 466 596 472 540 442 C 464 400 374 410 318 540 Z" fill="#ffffff" ${LINE}/>

      <!-- Distinct Curved Dolphin Belly Patch -->
      <path d="M 318 540 C 374 410 464 400 540 442 C 596 472 658 466 692 426 C 648 424 606 410 568 390 C 482 344 362 364 296 534 Z" fill="#ffffff" ${THIN}/>

      <!-- Foreground Pectoral Flipper -->
      <path d="M 518 394 C 486 458 486 524 528 526 C 566 528 594 468 576 404 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Dolphin Eye, Cheek & Happy Smile -->
      <ellipse cx="644" cy="364" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="634" cy="322" rx="16" ry="20" fill="#2b2236"/>
      <circle cx="628" cy="314" r="6" fill="#ffffff"/>
      <path d="M 678 402 Q 722 414 762 396" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>

      <!-- Rolling Ocean Waves at Bottom (2 layered colorable bands!) -->
      <path d="M -10 644 Q 110 584 230 644 Q 350 704 470 644 Q 590 584 710 644 Q 830 704 950 644 Q 980 628 1010 636 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 726 Q 130 676 270 726 Q 410 776 550 726 Q 690 676 830 726 Q 920 758 1010 722 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  {
    id: 'ani-whale',
    theme: 'animals',
    title: 'Happy Whale',
    emoji: '🐳',
    accent: '#c4e4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Cloud in Upper Left -->
      <path d="M 80 176 C 60 176 54 144 78 132 C 78 102 116 88 142 106 C 166 84 214 96 218 126 C 246 130 254 164 230 176 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Heart-Shaped Water Fountain Spouting from Whale! -->
      <g>
        <path d="M 392 312 C 378 248 352 214 316 218 C 282 222 272 180 306 164 C 354 142 406 206 410 312 Z" fill="#ffffff" ${LINE}/>
        <path d="M 432 312 C 446 248 472 214 508 218 C 542 222 552 180 518 164 C 470 142 418 206 414 312 Z" fill="#ffffff" ${LINE}/>
        <path d="M 358 134 C 358 102 400 98 412 124 C 424 98 466 102 466 134 C 466 170 412 204 412 204 C 412 204 358 170 358 134 Z" fill="#ffffff" ${LINE}/>
        <path d="M 278 242 C 278 242 298 272 298 286 C 298 298 288 306 278 306 C 268 306 258 298 258 286 C 258 272 278 242 278 242 Z" fill="#ffffff" ${THIN}/>
        <path d="M 546 242 C 546 242 566 272 566 286 C 566 298 556 306 546 306 C 536 306 526 298 526 286 C 526 272 546 242 546 242 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Cute Little Jumping Fish on Right -->
      <g>
        <path d="M 852 246 L 902 214 L 892 278 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="812" cy="248" rx="46" ry="30" fill="#ffffff" ${LINE}/>
        <circle cx="792" cy="242" r="7" fill="#2b2236"/>
        <path d="M 776 260 Q 792 268 806 260" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Chubby Baby Whale Tail Flukes -->
      <path d="M 762 430 C 742 362 802 326 842 368 C 862 390 850 426 818 446 C 858 448 892 486 864 522 C 836 556 778 532 768 476 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Smiling Baby Whale Body -->
      <path d="M 164 510 C 160 368 278 290 428 298 C 560 304 634 398 666 476 C 708 486 746 470 778 442 L 802 474 C 770 554 684 624 552 648 C 386 676 168 648 164 510 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped Whale Belly (Cleanly Divided Colorable Stripes!) -->
      <path d="M 176 566 Q 350 530 572 588 C 534 636 450 658 354 656 C 254 654 196 618 176 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 244 554 L 236 626" fill="none" ${THIN}/>
      <path d="M 326 548 L 322 652" fill="none" ${THIN}/>
      <path d="M 412 554 L 410 652" fill="none" ${THIN}/>
      <path d="M 494 568 L 494 638" fill="none" ${THIN}/>

      <!-- Chunky Side Flipper -->
      <path d="M 454 532 C 474 598 534 622 572 596 C 594 580 576 534 526 516 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy Cheek, Big Shiny Eye & Huge Happy Smile -->
      <ellipse cx="332" cy="496" rx="26" ry="16" fill="#ffffff" ${THIN}/>
      <ellipse cx="294" cy="444" rx="18" ry="22" fill="#2b2236"/>
      <circle cx="288" cy="436" r="6" fill="#ffffff"/>
      <path d="M 176 522 Q 252 554 334 524" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Rolling Ocean Waves at Bottom -->
      <path d="M -10 636 Q 110 584 230 636 Q 350 688 470 636 Q 590 584 710 636 Q 830 688 950 636 Q 980 622 1010 630 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 726 Q 140 676 290 726 Q 440 776 590 726 Q 740 676 890 726 Q 950 746 1010 724 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Second Cute Little Fish in Lower Right Wave -->
      <g>
        <path d="M 838 696 L 882 670 L 876 726 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="802" cy="698" rx="40" ry="26" fill="#ffffff" ${LINE}/>
        <circle cx="786" cy="694" r="6" fill="#2b2236"/>
      </g>
    </svg>`
  },

  {
    id: 'ani-frog',
    theme: 'animals',
    title: 'Lily Pad Frog',
    emoji: '🐸',
    accent: '#c4f5c8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Cloud -->
      <path d="M 76 164 C 56 164 50 132 74 120 C 74 90 112 76 138 94 C 162 72 210 84 214 114 C 242 118 250 152 226 164 Z" fill="#ffffff" ${LINE}/>

      <!-- Calm Pond Water Horizon -->
      <path d="M -10 530 Q 500 500 1010 530 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cattails & Reeds on Left & Right -->
      <g>
        <path d="M 116 554 C 76 462 72 362 96 294 C 118 358 134 456 144 554 Z" fill="#ffffff" ${LINE}/>
        <path d="M 152 554 L 160 218" fill="none" ${LINE}/>
        <rect x="138" y="218" width="40" height="122" rx="20" fill="#ffffff" ${LINE}/>
        <path d="M 164 554 C 194 468 232 396 226 328 C 196 382 174 462 152 554 Z" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 884 554 C 924 462 928 362 904 294 C 882 358 866 456 856 554 Z" fill="#ffffff" ${LINE}/>
        <path d="M 848 554 L 840 208" fill="none" ${LINE}/>
        <rect x="822" y="208" width="40" height="122" rx="20" fill="#ffffff" ${LINE}/>
        <path d="M 836 554 C 806 468 768 396 774 328 C 804 382 826 462 848 554 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Pond Ripples -->
      <path d="M 118 690 Q 176 708 236 690" fill="none" ${THIN}/>
      <path d="M 762 708 Q 824 726 888 708" fill="none" ${THIN}/>
      <path d="M 412 758 Q 500 778 588 758" fill="none" ${THIN}/>

      <!-- Giant Notched Lily Pad -->
      <path d="M 156 626 C 156 534 316 498 500 498 C 684 498 844 534 844 626 C 844 694 748 732 622 738 L 570 658 L 538 740 C 336 744 156 704 156 626 Z" fill="#ffffff" ${LINE}/>

      <!-- Blooming Lotus Flower on Left of Lily Pad -->
      <g>
        <path d="M 278 588 C 216 588 186 544 214 514 C 242 524 274 552 284 584 Z" fill="#ffffff" ${LINE}/>
        <path d="M 294 588 C 356 588 386 544 358 514 C 330 524 298 552 288 584 Z" fill="#ffffff" ${LINE}/>
        <path d="M 284 584 C 234 550 232 486 270 472 C 296 494 300 544 290 584 Z" fill="#ffffff" ${LINE}/>
        <path d="M 288 584 C 338 550 340 486 302 472 C 276 494 272 544 282 584 Z" fill="#ffffff" ${LINE}/>
        <path d="M 286 584 C 254 532 264 466 286 452 C 308 466 318 532 286 584 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Frog Folded Hind Legs & Webbed Feet -->
      <ellipse cx="384" cy="548" rx="74" ry="86" transform="rotate(-18 384 548)" fill="#ffffff" ${LINE}/>
      <ellipse cx="648" cy="548" rx="74" ry="86" transform="rotate(18 648 548)" fill="#ffffff" ${LINE}/>
      <path d="M 316 614 C 282 618 274 650 306 658 C 336 666 382 658 394 636 Z" fill="#ffffff" ${LINE}/>
      <path d="M 716 614 C 750 618 758 650 726 658 C 696 666 650 658 638 636 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Sitting Frog Body & Big Oval Belly -->
      <ellipse cx="516" cy="524" rx="134" ry="122" fill="#ffffff" ${LINE}/>
      <ellipse cx="516" cy="542" rx="92" ry="82" fill="#ffffff" ${THIN}/>

      <!-- Frog Front Arms & Little Hands -->
      <path d="M 412 504 C 392 558 412 630 452 642 C 474 648 486 626 472 608 C 452 586 446 544 456 508 Z" fill="#ffffff" ${LINE}/>
      <path d="M 620 504 C 640 558 620 630 580 642 C 558 648 546 626 560 608 C 580 586 586 544 576 508 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Perched Frog Eye Domes & Wide Smiling Head -->
      <circle cx="426" cy="272" r="70" fill="#ffffff" ${LINE}/>
      <circle cx="606" cy="272" r="70" fill="#ffffff" ${LINE}/>
      <ellipse cx="516" cy="368" rx="164" ry="108" fill="#ffffff" ${LINE}/>

      <!-- Big Expressive Frog Eyes (inside white circles!), Cheeks & Wide Happy Smile -->
      <circle cx="426" cy="274" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="426" cy="274" r="24" fill="#2b2236"/>
      <circle cx="418" cy="264" r="8" fill="#ffffff"/>
      <circle cx="606" cy="274" r="46" fill="#ffffff" ${THIN}/>
      <circle cx="606" cy="274" r="24" fill="#2b2236"/>
      <circle cx="598" cy="264" r="8" fill="#ffffff"/>

      <ellipse cx="400" cy="382" rx="26" ry="16" fill="#ffffff" ${THIN}/>
      <ellipse cx="632" cy="382" rx="26" ry="16" fill="#ffffff" ${THIN}/>
      <circle cx="496" cy="346" r="5" fill="#2b2236"/>
      <circle cx="536" cy="346" r="5" fill="#2b2236"/>
      <path d="M 426 402 Q 516 456 606 402" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-ladybug',
    theme: 'animals',
    title: 'Garden Ladybug',
    emoji: '🐞',
    accent: '#ffd0d6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Blooming Meadow Flowers Around the Leaf -->
      <g>
        <circle cx="136" cy="186" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="196" cy="186" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="166" cy="154" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="166" cy="218" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="166" cy="186" r="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="806" cy="166" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="866" cy="166" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="134" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="198" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="166" r="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="146" cy="642" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="206" cy="642" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="176" cy="610" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="176" cy="674" r="28" fill="#ffffff" ${THIN}/>
        <circle cx="176" cy="642" r="22" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Giant Lush Veined Garden Leaf -->
      <g>
        <path d="M 744 644 C 794 676 854 714 904 740 L 884 766 C 830 738 776 700 726 666 Z" fill="#ffffff" ${LINE}/>
        <path d="M 104 294 C 244 196 544 186 734 328 C 864 426 888 576 784 674 C 674 776 426 756 260 618 C 146 522 92 406 104 294 Z" fill="#ffffff" ${LINE}/>
        <!-- Center Midrib & Leaf Veins -->
        <path d="M 108 298 Q 446 476 778 672" fill="none" ${LINE}/>
        <path d="M 272 384 Q 350 314 438 264" fill="none" ${THIN}/>
        <path d="M 488 502 Q 618 424 720 344" fill="none" ${THIN}/>
        <path d="M 326 422 Q 254 500 226 574" fill="none" ${THIN}/>
        <path d="M 556 544 Q 478 638 430 704" fill="none" ${THIN}/>
      </g>

      <!-- Ladybug 6 Chunky Cute Legs -->
      <g>
        <path d="M 326 382 C 270 364 242 386 248 416 C 254 440 288 432 332 418 Z" fill="#ffffff" ${LINE}/>
        <path d="M 314 474 C 250 474 226 504 244 532 C 260 554 292 536 332 510 Z" fill="#ffffff" ${LINE}/>
        <path d="M 358 554 C 304 584 298 624 328 638 C 354 648 378 616 396 576 Z" fill="#ffffff" ${LINE}/>
        <path d="M 674 382 C 730 364 758 386 752 416 C 746 440 712 432 668 418 Z" fill="#ffffff" ${LINE}/>
        <path d="M 686 474 C 750 474 774 504 756 532 C 740 554 708 536 668 510 Z" fill="#ffffff" ${LINE}/>
        <path d="M 642 554 C 696 584 702 624 672 638 C 646 648 622 616 604 576 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Curly Antennae with Cute Ball Tips -->
      <path d="M 442 192 C 424 134 384 114 358 134" fill="none" ${LINE}/>
      <circle cx="352" cy="138" r="20" fill="#ffffff" ${LINE}/>
      <path d="M 558 192 C 576 134 616 114 642 134" fill="none" ${LINE}/>
      <circle cx="648" cy="138" r="20" fill="#ffffff" ${LINE}/>

      <!-- Big Round Ladybug Wing Shells (Left & Right Closed Halves!) -->
      <path d="M 500 320 C 370 320 306 420 314 524 C 322 624 402 678 500 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 320 C 630 320 694 420 686 524 C 678 624 598 678 500 676 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Polka-Dot Spots on Wing Shells (6 Big Colorable Dots!) -->
      <circle cx="408" cy="412" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="378" cy="524" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="448" cy="596" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="592" cy="412" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="622" cy="524" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="552" cy="596" r="32" fill="#ffffff" ${LINE}/>

      <!-- Neck Collar Band -->
      <path d="M 378 338 Q 500 374 622 338 C 614 294 568 274 500 274 C 432 274 386 294 378 338 Z" fill="#ffffff" ${LINE}/>

      <!-- Adorable Smiling Ladybug Head -->
      <ellipse cx="500" cy="252" rx="122" ry="92" fill="#ffffff" ${LINE}/>

      <!-- Rosy Cheeks, Big Shiny Eyes & Happy Smile -->
      <ellipse cx="418" cy="276" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="582" cy="276" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="452" cy="238" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="446" cy="230" r="6" fill="#ffffff"/>
      <ellipse cx="548" cy="238" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="542" cy="230" r="6" fill="#ffffff"/>
      <path d="M 464 282 Q 500 314 536 282" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-bee',
    theme: 'animals',
    title: 'Buzzy Honeybee',
    emoji: '🐝',
    accent: '#fff2a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Meadow Hill -->
      <path d="M -10 666 Q 300 622 640 658 Q 840 676 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Round Honey Pot on Right -->
      <g>
        <path d="M 730 564 C 696 606 698 708 754 734 L 866 734 C 922 708 924 606 890 564 Z" fill="#ffffff" ${LINE}/>
        <rect x="734" y="524" width="152" height="44" rx="20" fill="#ffffff" ${LINE}/>
        <!-- Dripping Honey Rim -->
        <path d="M 736 568 C 734 606 764 612 770 584 C 778 564 794 568 796 594 C 798 634 834 634 836 594 C 838 568 854 564 860 586 C 866 608 886 604 886 568 Z" fill="#ffffff" ${THIN}/>
        <!-- Heart Label on Honey Pot -->
        <path d="M 782 652 C 782 634 804 632 810 646 C 816 632 838 634 838 652 C 838 674 810 692 810 692 C 810 692 782 674 782 652 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Big Blooming Daisies on Left & Center -->
      <g>
        <path d="M 192 566 L 192 714" fill="none" ${LINE}/>
        <path d="M 192 656 C 142 630 120 656 144 682 C 164 696 184 680 192 666 Z" fill="#ffffff" ${THIN}/>
        <circle cx="144" cy="542" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="240" cy="542" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="164" cy="494" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="220" cy="494" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="164" cy="588" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="220" cy="588" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="192" cy="542" r="32" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 464 614 L 464 726" fill="none" ${LINE}/>
        <circle cx="424" cy="596" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="504" cy="596" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="442" cy="558" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="486" cy="558" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="442" cy="634" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="486" cy="634" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="464" cy="596" r="26" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Flight Dotted Trail -->
      <path d="M 744 336 Q 824 316 864 256" fill="none" stroke="#2b2236" stroke-width="7" stroke-dasharray="14 18" stroke-linecap="round"/>

      <!-- Big Heart-Shaped Bumblebee Wings -->
      <path d="M 456 260 C 414 148 488 74 562 126 C 602 88 676 124 648 206 C 626 266 544 282 478 278 Z" fill="#ffffff" ${LINE}/>
      <path d="M 498 242 C 474 176 516 134 558 164 C 584 140 624 162 608 208 C 594 244 544 254 498 242 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Little Stinger -->
      <polygon points="692,318 756,338 692,374" fill="#ffffff" ${LINE}/>

      <!-- Little Dangling Bee Feet -->
      <path d="M 432 454 C 422 486 440 502 458 492" fill="none" ${LINE}/>
      <path d="M 516 462 C 510 494 528 508 546 496" fill="none" ${LINE}/>
      <path d="M 596 446 C 596 476 614 490 632 478" fill="none" ${LINE}/>

      <!-- Chubby Striped Bumblebee Body -->
      <ellipse cx="524" cy="356" rx="184" ry="118" fill="#ffffff" ${LINE}/>
      <!-- 3 Vertical Curved Stripes Splitting Body into 4 Big Colorable Regions! -->
      <path d="M 452 248 Q 422 356 452 464" fill="none" ${LINE}/>
      <path d="M 534 240 Q 504 356 534 472" fill="none" ${LINE}/>
      <path d="M 616 254 Q 586 356 616 458" fill="none" ${LINE}/>

      <!-- Curly Antennae with Ball Tips -->
      <path d="M 288 232 C 266 170 218 152 196 178" fill="none" ${LINE}/>
      <circle cx="192" cy="182" r="18" fill="#ffffff" ${LINE}/>
      <path d="M 358 220 C 354 156 312 126 286 146" fill="none" ${LINE}/>
      <circle cx="282" cy="150" r="18" fill="#ffffff" ${LINE}/>

      <!-- Adorable Round Bee Head -->
      <circle cx="336" cy="336" r="118" fill="#ffffff" ${LINE}/>

      <!-- Rosy Cheeks, Big Expressive Eyes & Happy Smile -->
      <ellipse cx="268" cy="368" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="404" cy="368" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="294" cy="322" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="288" cy="314" r="6" fill="#ffffff"/>
      <ellipse cx="378" cy="322" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="372" cy="314" r="6" fill="#ffffff"/>
      <path d="M 308 376 Q 336 404 364 376" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-bear',
    theme: 'animals',
    title: 'Teddy Bear',
    emoji: '🐻',
    accent: '#f2dfc8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Twinkling Stars Around Teddy -->
      <path d="M 156 138 L 172 178 L 214 184 L 182 212 L 190 254 L 156 232 L 122 254 L 130 212 L 98 184 L 140 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 148 394 L 158 422 L 188 426 L 164 444 L 170 472 L 148 456 L 126 472 L 132 444 L 108 426 L 138 422 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 470 L 862 498 L 892 502 L 868 520 L 874 548 L 852 532 L 830 548 L 836 520 L 812 502 L 842 498 Z" fill="#ffffff" ${THIN}/>

      <!-- Soft Floor Cushion Line -->
      <path d="M -10 684 Q 500 644 1010 684 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant Heart Balloon & Curved String -->
      <path d="M 792 318 C 776 386 734 440 656 496" fill="none" ${LINE}/>
      <polygon points="792,306 774,328 810,328" fill="#ffffff" ${THIN}/>
      <path d="M 672 184 C 672 106 764 94 792 152 C 820 94 912 106 912 184 C 912 256 792 312 792 312 C 792 312 672 256 672 184 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="732" cy="166" rx="18" ry="28" transform="rotate(-24 732 166)" fill="#ffffff" ${THIN}/>

      <!-- Cuddly Teddy Bear Arms -->
      <path d="M 332 456 C 254 474 226 534 256 574 C 284 608 344 584 374 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 546 462 C 608 440 668 452 678 492 C 686 528 634 558 564 542 Z" fill="#ffffff" ${LINE}/>

      <!-- Chubby Teddy Bear Body -->
      <ellipse cx="446" cy="566" rx="154" ry="152" fill="#ffffff" ${LINE}/>

      <!-- Big Stitched Tummy Patch -->
      <ellipse cx="446" cy="576" rx="92" ry="96" fill="#ffffff" ${THIN}/>
      <path d="M 418 510 L 424 494 M 474 510 L 468 494 M 368 576 L 352 576 M 524 576 L 540 576" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <!-- Big Round Teddy Bear Feet with Paw Pads -->
      <ellipse cx="322" cy="672" rx="74" ry="64" transform="rotate(-14 322 672)" fill="#ffffff" ${LINE}/>
      <ellipse cx="322" cy="688" rx="30" ry="24" fill="#ffffff" ${THIN}/>
      <circle cx="294" cy="648" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="322" cy="638" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="350" cy="648" r="12" fill="#ffffff" ${THIN}/>

      <ellipse cx="570" cy="672" rx="74" ry="64" transform="rotate(14 570 672)" fill="#ffffff" ${LINE}/>
      <ellipse cx="570" cy="688" rx="30" ry="24" fill="#ffffff" ${THIN}/>
      <circle cx="542" cy="648" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="570" cy="638" r="12" fill="#ffffff" ${THIN}/>
      <circle cx="598" cy="648" r="12" fill="#ffffff" ${THIN}/>

      <!-- Big Cute Bow Tie -->
      <path d="M 446 446 L 372 406 C 354 434 354 468 372 496 L 446 456 Z" fill="#ffffff" ${LINE}/>
      <path d="M 446 446 L 520 406 C 538 434 538 468 520 496 L 446 456 Z" fill="#ffffff" ${LINE}/>
      <circle cx="446" cy="452" r="24" fill="#ffffff" ${LINE}/>

      <!-- Round Bear Ears -->
      <circle cx="316" cy="186" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="316" cy="186" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="576" cy="186" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="576" cy="186" r="30" fill="#ffffff" ${THIN}/>

      <!-- Big Cuddly Teddy Bear Head -->
      <ellipse cx="446" cy="300" rx="154" ry="136" fill="#ffffff" ${LINE}/>

      <!-- Stitched Forehead Patch -->
      <rect x="488" y="200" width="46" height="36" rx="8" transform="rotate(14 511 218)" fill="#ffffff" ${THIN}/>

      <!-- Oval Muzzle Patch, Nose, Cheeks, Shiny Eyes & Smile -->
      <ellipse cx="446" cy="354" rx="64" ry="48" fill="#ffffff" ${THIN}/>
      <ellipse cx="352" cy="340" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="540" cy="340" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="388" cy="288" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="382" cy="280" r="6" fill="#ffffff"/>
      <ellipse cx="504" cy="288" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="498" cy="280" r="6" fill="#ffffff"/>
      <ellipse cx="446" cy="336" rx="24" ry="16" fill="#2b2236"/>
      <ellipse cx="439" cy="331" rx="6" ry="3.5" fill="#ffffff"/>
      <path d="M 418 368 Q 432 386 446 368 Q 460 386 474 368" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-monkey',
    theme: 'animals',
    title: 'Playful Monkey',
    emoji: '🐵',
    accent: '#ffe4b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Jungle Vine Arching Across Top -->
      <path d="M -10 132 Q 300 66 600 132 Q 820 178 1010 104 L 1010 134 Q 820 208 600 162 Q 300 96 -10 162 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Jungle Palm Leaves in Corners -->
      <g>
        <path d="M 104 114 C 58 64 96 28 160 54 C 194 68 186 106 142 122 Z" fill="#ffffff" ${LINE}/>
        <path d="M 106 140 C 32 166 26 244 82 264 C 122 276 154 226 142 152 Z" fill="#ffffff" ${LINE}/>
        <path d="M 152 142 C 166 206 226 228 248 184 C 262 152 216 122 158 134 Z" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 888 122 C 948 158 958 232 904 252 C 864 264 834 214 854 140 Z" fill="#ffffff" ${LINE}/>
        <path d="M 852 136 C 830 198 768 214 752 170 C 742 138 790 112 848 128 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Ground Hill -->
      <path d="M -10 676 Q 500 634 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Bunch of Bananas Hanging on Right! -->
      <g>
        <rect x="760" y="154" width="38" height="46" rx="10" fill="#ffffff" ${LINE}/>
        <path d="M 768 194 C 710 242 698 338 746 392 C 770 404 786 382 770 356 C 744 316 748 256 786 202 Z" fill="#ffffff" ${LINE}/>
        <path d="M 786 196 C 756 266 766 364 824 410 C 850 416 862 390 842 364 C 804 324 794 260 806 198 Z" fill="#ffffff" ${LINE}/>
        <path d="M 800 194 C 824 252 854 334 904 366 C 928 370 934 342 912 318 C 874 284 844 236 814 190 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Long Curly Playful Monkey Tail -->
      <path d="M 332 598 C 218 614 134 548 144 452 C 152 384 220 358 258 396 C 284 422 268 468 232 466 C 210 464 206 436 226 426 C 232 414 212 398 194 416 C 170 442 180 512 228 544 C 266 568 308 564 342 558 Z" fill="#ffffff" ${LINE}/>

      <!-- Sitting Monkey Body & Oval Tummy Patch -->
      <ellipse cx="476" cy="542" rx="126" ry="142" fill="#ffffff" ${LINE}/>
      <ellipse cx="476" cy="554" rx="82" ry="94" fill="#ffffff" ${THIN}/>

      <!-- Monkey Feet -->
      <ellipse cx="380" cy="672" rx="64" ry="38" transform="rotate(-12 380 672)" fill="#ffffff" ${LINE}/>
      <ellipse cx="572" cy="672" rx="64" ry="38" transform="rotate(12 572 672)" fill="#ffffff" ${LINE}/>

      <!-- Playful Monkey Arms (Left Waving, Right Reaching Toward Bananas!) -->
      <path d="M 366 462 C 304 452 266 404 282 362 C 296 330 340 342 338 380 C 336 404 358 420 388 428 Z" fill="#ffffff" ${LINE}/>
      <path d="M 586 462 C 652 444 704 402 708 358 C 710 324 664 322 652 360 C 642 392 612 414 568 428 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Round Monkey Ears -->
      <circle cx="316" cy="306" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="316" cy="306" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="636" cy="306" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="636" cy="306" r="30" fill="#ffffff" ${THIN}/>

      <!-- Cheeky Hair Tuft on Top -->
      <path d="M 454 184 C 450 132 492 126 498 168 C 514 134 550 154 522 192 Z" fill="#ffffff" ${LINE}/>

      <!-- Round Monkey Head -->
      <ellipse cx="476" cy="312" rx="144" ry="132" fill="#ffffff" ${LINE}/>

      <!-- Iconic Heart/Double-Arch Monkey Face Mask -->
      <path d="M 476 246 C 446 206 376 226 376 292 C 376 318 382 332 366 350 C 350 384 398 426 476 426 C 554 426 602 384 586 350 C 570 332 576 318 576 292 C 576 226 506 206 476 246 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheeks, Big Shiny Eyes, Nostrils & Cheeky Wide Grin -->
      <ellipse cx="394" cy="360" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="558" cy="360" rx="22" ry="14" fill="#ffffff" ${THIN}/>
      <ellipse cx="430" cy="298" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="424" cy="290" r="6" fill="#ffffff"/>
      <ellipse cx="522" cy="298" rx="17" ry="21" fill="#2b2236"/>
      <circle cx="516" cy="290" r="6" fill="#ffffff"/>
      <circle cx="462" cy="336" r="5" fill="#2b2236"/>
      <circle cx="490" cy="336" r="5" fill="#2b2236"/>
      <path d="M 418 372 Q 476 418 534 372" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-dino',
    theme: 'animals',
    title: 'Baby Dinosaur',
    emoji: '🦕',
    accent: '#c8f5d2',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Clouds -->
      <path d="M 78 164 C 58 164 52 132 76 120 C 76 90 114 76 140 94 C 164 72 212 84 216 114 C 244 118 252 152 228 164 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 122 C 452 122 448 96 466 86 C 468 62 500 52 520 66 C 540 50 578 60 582 84 C 604 88 610 114 592 122 Z" fill="#ffffff" ${THIN}/>

      <!-- Prehistoric Meadow Hill -->
      <path d="M -10 668 Q 340 620 680 658 Q 860 676 1010 646 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Tropical Palm Tree on Right -->
      <g>
        <!-- Segmented Curved Palm Trunk -->
        <path d="M 816 664 C 814 544 824 414 854 276 L 802 270 C 772 410 760 544 760 668 Z" fill="#ffffff" ${LINE}/>
        <path d="M 764 584 Q 790 594 814 580" fill="none" ${THIN}/>
        <path d="M 768 498 Q 794 508 820 494" fill="none" ${THIN}/>
        <path d="M 778 412 Q 804 422 830 408" fill="none" ${THIN}/>
        <path d="M 792 332 Q 818 342 844 328" fill="none" ${THIN}/>
        <!-- Palm Fronds -->
        <path d="M 824 268 C 744 210 672 232 678 278 C 718 266 768 274 818 286 Z" fill="#ffffff" ${LINE}/>
        <path d="M 826 258 C 770 162 806 102 854 134 C 858 176 854 220 842 260 Z" fill="#ffffff" ${LINE}/>
        <path d="M 840 264 C 900 176 966 196 954 248 C 918 250 878 264 844 282 Z" fill="#ffffff" ${LINE}/>
        <path d="M 844 282 C 918 282 964 334 926 366 C 896 340 864 316 832 296 Z" fill="#ffffff" ${LINE}/>
        <path d="M 814 286 C 742 302 708 358 750 382 C 776 352 800 322 824 298 Z" fill="#ffffff" ${LINE}/>
        <!-- Coconuts -->
        <circle cx="808" cy="296" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="844" cy="298" r="20" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Hatched Cracked Dino Egg on Left -->
      <g>
        <!-- Tilted Cracked Top Shell -->
        <path d="M 96 632 C 96 574 156 554 198 584 L 182 614 L 154 598 L 132 624 L 106 614 Z" fill="#ffffff" ${LINE}/>
        <!-- Bottom Cracked Egg Cup -->
        <path d="M 104 654 L 136 674 L 164 646 L 194 674 L 224 648 C 234 704 202 746 164 746 C 122 746 92 706 104 654 Z" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Rounded Cute Back Plates Along Neck, Back & Tail -->
      <circle cx="430" cy="252" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="448" cy="316" r="26" fill="#ffffff" ${LINE}/>
      <circle cx="476" cy="382" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="534" cy="436" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="602" cy="472" r="26" fill="#ffffff" ${LINE}/>
      <circle cx="668" cy="524" r="22" fill="#ffffff" ${LINE}/>

      <!-- Back Legs -->
      <path d="M 412 566 L 408 696 C 408 712 422 722 444 722 L 464 722 C 482 722 492 710 490 694 L 484 568 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 566 L 570 696 C 570 712 584 722 606 722 L 626 722 C 644 722 654 710 652 694 L 640 564 Z" fill="#ffffff" ${LINE}/>

      <!-- Baby Brontosaurus Long Neck, Plump Body & Curvy Tail -->
      <path d="M 338 286 C 350 374 342 464 358 538 C 378 614 484 636 574 614 C 656 594 726 574 746 520 C 756 492 726 484 708 506 C 686 534 654 536 626 508 C 584 466 532 444 474 434 C 450 380 434 316 420 248 C 408 182 342 154 276 178 C 216 200 202 256 232 292 C 258 322 308 314 338 286 Z" fill="#ffffff" ${LINE}/>

      <!-- Fun-to-Color Rounded Dino Spots! -->
      <circle cx="456" cy="496" r="30" fill="#ffffff" ${THIN}/>
      <circle cx="534" cy="528" r="34" fill="#ffffff" ${THIN}/>
      <circle cx="604" cy="554" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="386" cy="396" r="22" fill="#ffffff" ${THIN}/>

      <!-- Front Legs with Rounded Toenails -->
      <path d="M 366 558 L 360 708 C 360 726 376 736 402 736 L 424 736 C 446 736 458 724 456 706 L 448 564 Z" fill="#ffffff" ${LINE}/>
      <path d="M 372 734 A 15 15 0 0 1 402 734 Z" fill="#ffffff" ${THIN}/>
      <path d="M 406 734 A 15 15 0 0 1 436 734 Z" fill="#ffffff" ${THIN}/>

      <path d="M 508 568 L 512 708 C 512 726 528 736 554 736 L 576 736 C 598 736 610 724 608 706 L 596 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 522 734 A 15 15 0 0 1 552 734 Z" fill="#ffffff" ${THIN}/>
      <path d="M 556 734 A 15 15 0 0 1 586 734 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Dino Face: Rosy Cheek, Eye, Nostril & Happy Smile -->
      <ellipse cx="328" cy="256" rx="20" ry="13" fill="#ffffff" ${THIN}/>
      <ellipse cx="312" cy="216" rx="15" ry="19" fill="#2b2236"/>
      <circle cx="306" cy="209" r="5.5" fill="#ffffff"/>
      <circle cx="242" cy="236" r="5" fill="#2b2236"/>
      <path d="M 226 268 Q 262 292 302 272" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'ani-flamingo',
    theme: 'animals',
    title: 'Pink Flamingo',
    emoji: '🦩',
    accent: '#ffd0e6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Warm Lagoon Sun & Fluffy Clouds -->
      <g>
        <path d="M 852 58 L 866 92 L 838 92 Z" fill="#ffffff" ${THIN}/>
        <path d="M 852 226 L 866 192 L 838 192 Z" fill="#ffffff" ${THIN}/>
        <path d="M 768 142 L 802 128 L 802 156 Z" fill="#ffffff" ${THIN}/>
        <path d="M 936 142 L 902 128 L 902 156 Z" fill="#ffffff" ${THIN}/>
        <path d="M 790 80 L 820 94 L 802 112 Z" fill="#ffffff" ${THIN}/>
        <path d="M 914 80 L 884 94 L 902 112 Z" fill="#ffffff" ${THIN}/>
        <path d="M 790 204 L 820 190 L 802 172 Z" fill="#ffffff" ${THIN}/>
        <path d="M 914 204 L 884 190 L 902 172 Z" fill="#ffffff" ${THIN}/>
        <circle cx="852" cy="142" r="48" fill="#ffffff" ${LINE}/>
      </g>
      <path d="M 76 168 C 56 168 50 136 74 124 C 74 94 112 80 138 98 C 162 76 210 88 214 118 C 242 122 250 156 226 168 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 142 C 540 142 536 116 554 106 C 556 82 588 72 608 86 C 628 70 666 80 670 104 C 692 108 698 134 680 142 Z" fill="#ffffff" ${THIN}/>

      <!-- Sunny Lagoon Water -->
      <path d="M -10 650 Q 250 622 500 650 Q 750 678 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 730 Q 486 750 574 730" fill="none" ${THIN}/>

      <!-- Tropical Hibiscus Flowers & Leaves Along Lagoon Edge -->
      <g>
        <path d="M 118 682 C 62 638 64 568 112 566 C 148 566 164 622 146 676 Z" fill="#ffffff" ${LINE}/>
        <path d="M 192 694 C 248 656 286 686 266 728 C 248 756 204 738 186 704 Z" fill="#ffffff" ${LINE}/>
        <circle cx="144" cy="672" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="212" cy="672" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="158" cy="624" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="198" cy="624" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="178" cy="708" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="178" cy="664" r="24" fill="#ffffff" ${LINE}/>
      </g>
      <g>
        <path d="M 858 682 C 914 638 912 568 864 566 C 828 566 812 622 830 676 Z" fill="#ffffff" ${LINE}/>
        <path d="M 784 694 C 728 656 690 686 710 728 C 728 756 772 738 790 704 Z" fill="#ffffff" ${LINE}/>
        <circle cx="764" cy="672" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="832" cy="672" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="778" cy="624" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="818" cy="624" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="798" cy="708" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="798" cy="664" r="24" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Flamingo Legs: Standing Leg + Gracefully Tucked Leg! -->
      <!-- Standing Straight Leg -->
      <path d="M 476 520 L 476 720 L 498 720 L 498 520 Z" fill="#ffffff" ${LINE}/>
      <circle cx="487" cy="624" r="14" fill="#ffffff" ${THIN}/>
      <!-- Tucked Bent Leg -->
      <path d="M 526 520 L 586 604 L 502 644 L 496 624 L 558 596 L 508 526 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Scalloped Flamingo Tail Feathers -->
      <path d="M 604 416 C 674 402 722 432 706 468 C 734 484 720 526 672 522 C 668 552 622 564 584 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Graceful Flamingo Body, S-Curved Neck & Head -->
      <path d="M 464 196 C 488 244 468 304 452 356 C 446 376 446 396 456 412 C 492 396 546 394 594 412 C 648 432 664 494 624 534 C 584 574 468 578 408 534 C 354 494 358 416 394 344 C 418 296 436 258 424 234 C 406 242 384 238 368 224 C 344 202 344 162 368 138 C 398 110 452 118 470 156 C 476 170 472 184 464 196 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Crown Feather Tuft -->
      <path d="M 404 126 C 406 86 446 78 448 118 C 466 96 492 116 462 142 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Curved Two-Tone Flamingo Beak -->
      <path d="M 358 164 C 304 166 272 204 282 254 C 306 254 328 242 332 218 C 344 218 358 214 368 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 280 218 Q 308 224 330 220" fill="none" ${THIN}/>

      <!-- Heart-Shaped Wing on Flamingo Side! -->
      <path d="M 454 470 C 454 426 512 418 530 450 C 548 418 606 426 606 470 C 606 516 530 554 530 554 C 530 554 454 516 454 470 Z" fill="#ffffff" ${LINE}/>
      <path d="M 490 474 C 490 450 520 446 530 464 C 540 446 570 450 570 474 C 570 498 530 520 530 520 C 530 520 490 498 490 474 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy Cheek, Expressive Eye with Lashes & Sweet Smile -->
      <ellipse cx="424" cy="204" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="404" cy="170" rx="14" ry="18" fill="#2b2236"/>
      <circle cx="399" cy="163" r="5" fill="#ffffff"/>
      <path d="M 416 156 L 428 148 M 420 166 L 434 164" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 358 204 Q 382 216 402 204" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  }
];
