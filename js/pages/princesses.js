// Disney Princesses theme coloring pages (20 original hand-crafted 1000x800 SVGs)
// Crisp closed shapes with painter-order occlusion for leak-free flood-fill coloring

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';

export const PRINCESS_PAGES = [
  // 1. Ice Queen Elsa
  {
    id: 'dp-elsa',
    theme: 'princesses',
    title: 'Ice Queen Elsa',
    emoji: '❄️',
    accent: '#c4ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Big geometric snowflakes in sky -->
      <g>
        <path d="M 165 110 L 185 150 L 228 138 L 204 176 L 244 198 L 200 212 L 214 256 L 176 232 L 154 272 L 140 228 L 96 242 L 120 204 L 80 182 L 124 168 L 110 124 L 148 148 Z" fill="#ffffff" ${THIN}/>
        <circle cx="162" cy="190" r="24" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 835 160 L 854 202 L 900 192 L 874 230 L 912 256 L 866 268 L 876 314 L 838 288 L 812 326 L 800 280 L 754 290 L 780 252 L 742 226 L 788 214 L 778 168 L 816 194 Z" fill="#ffffff" ${THIN}/>
        <circle cx="827" cy="242" r="24" fill="#ffffff" ${THIN}/>
      </g>
      <!-- Ice diamond sparkles -->
      <path d="M 140 440 L 160 475 L 195 495 L 160 515 L 140 550 L 120 515 L 85 495 L 120 475 Z" fill="#ffffff" ${THIN}/>
      <path d="M 850 470 L 866 498 L 894 514 L 866 530 L 850 558 L 834 530 L 806 514 L 834 498 Z" fill="#ffffff" ${THIN}/>
      <path d="M 740 105 L 752 128 L 775 140 L 752 152 L 740 175 L 728 152 L 705 140 L 728 128 Z" fill="#ffffff" ${THIN}/>

      <!-- Snowy icy ground -->
      <path d="M -10 715 Q 260 676 500 704 Q 750 732 1010 692 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sparkling translucent snowflake cape billowing behind -->
      <path d="M 418 390 C 316 410 218 486 178 654 C 228 690 294 696 368 680 L 444 480 Z" fill="#ffffff" ${LINE}/>
      <path d="M 582 390 C 684 410 782 486 822 654 C 772 690 706 696 632 680 L 556 480 Z" fill="#ffffff" ${LINE}/>
      <!-- Cape crystal motifs -->
      <path d="M 278 555 L 294 585 L 324 600 L 294 615 L 278 645 L 262 615 L 232 600 L 262 585 Z" fill="#ffffff" ${THIN}/>
      <path d="M 722 555 L 738 585 L 768 600 L 738 615 L 722 645 L 706 615 L 676 600 L 706 585 Z" fill="#ffffff" ${THIN}/>

      <!-- Back hair -->
      <path d="M 386 226 C 350 264 344 336 376 382 L 624 382 C 656 336 650 264 614 226 C 578 164 422 164 386 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Magic ice swirl burst from raised right hand -->
      <path d="M 678 360 C 708 328 748 308 784 316 C 756 340 726 360 692 384 Z" fill="#ffffff" ${THIN}/>

      <!-- Arms (left poised out, right raised casting snow magic) -->
      <path d="M 426 400 C 374 428 336 472 344 500 C 352 518 380 516 392 496 C 406 472 422 448 446 432 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 400 C 618 394 662 372 688 344 C 706 328 726 348 712 370 C 686 408 634 434 574 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Ice gown skirt -->
      <path d="M 436 490 C 368 554 320 644 304 748 C 398 772 602 772 696 748 C 680 644 632 554 564 490 Z" fill="#ffffff" ${LINE}/>
      <!-- Center ice crystal front panel -->
      <path d="M 468 498 L 414 756 C 470 766 530 766 586 756 L 532 498 Z" fill="#ffffff" ${LINE}/>
      <!-- Hem snowflake diamonds on skirt -->
      <path d="M 500 618 L 522 656 L 500 694 L 478 656 Z" fill="#ffffff" ${THIN}/>

      <!-- Sheer neckline & scalloped ice bodice -->
      <path d="M 434 388 C 460 374 540 374 566 388 L 566 496 C 530 512 470 512 434 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped sweetheart ice bodice overlay -->
      <path d="M 434 428 Q 466 404 500 432 Q 534 404 566 428 L 566 496 Q 500 518 434 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Faceted ice diamond brooch -->
      <path d="M 500 436 L 520 462 L 500 488 L 480 462 Z" fill="#ffffff" ${THIN}/>

      <!-- Neck & Head -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="256" r="100" fill="#ffffff" ${LINE}/>

      <!-- Sweeping platinum side bangs & pompadour -->
      <path d="M 400 248 C 398 166 486 130 562 162 C 594 176 606 218 600 258 C 564 228 524 204 476 202 C 446 216 424 238 400 248 Z" fill="#ffffff" ${LINE}/>
      <!-- Tiny snowflake hair ornament -->
      <path d="M 554 152 L 566 174 L 590 176 L 572 192 L 578 214 L 554 202 L 530 214 L 536 192 L 518 176 L 542 174 Z" fill="#ffffff" ${THIN}/>

      <!-- Long swooping side braid cascading over left shoulder -->
      <path d="M 384 318 C 350 344 344 390 374 410 C 402 426 428 394 422 362 C 416 336 404 322 384 318 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 392 C 334 422 332 468 364 486 C 394 500 420 468 412 436 C 406 410 388 396 366 392 Z" fill="#ffffff" ${LINE}/>
      <path d="M 362 468 C 334 498 338 544 372 558 C 400 570 424 538 414 506 C 404 482 384 472 362 468 Z" fill="#ffffff" ${LINE}/>
      <path d="M 374 542 C 354 574 364 614 396 624 C 420 630 436 600 424 574 C 414 554 396 544 374 542 Z" fill="#ffffff" ${LINE}/>
      <!-- Braid tip tuft -->
      <path d="M 388 618 C 378 652 396 676 418 666 C 430 658 424 632 414 616 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute snowflake pin on braid -->
      <circle cx="384" cy="442" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="384" cy="518" r="12" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & sweet face -->
      <ellipse cx="438" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="562" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="254" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="254" r="4.5" fill="#ffffff"/>
      <path d="M 478 304 Q 500 324 522 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 2. Arendelle Anna
  {
    id: 'dp-anna',
    theme: 'princesses',
    title: 'Arendelle Anna',
    emoji: '🌻',
    accent: '#d8f0c8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating hearts & Nordic flowers -->
      <path d="M 140 190 C 140 162 178 156 188 182 C 198 156 236 162 236 190 C 236 224 188 256 188 256 C 188 256 140 224 140 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 768 185 C 768 158 804 152 814 176 C 824 152 860 158 860 185 C 860 218 814 248 814 248 C 814 248 768 218 768 185 Z" fill="#ffffff" ${LINE}/>

      <!-- Ground path -->
      <path d="M -10 710 Q 500 682 1010 710 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Side blooming flowers on ground -->
      <g>
        <path d="M 150 712 L 150 610" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
        <path d="M 150 668 C 110 656 102 624 128 624 C 146 624 152 648 150 668 Z" fill="#ffffff" ${THIN}/>
        <path d="M 150 668 C 190 656 198 624 172 624 C 154 624 148 648 150 668 Z" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="560" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="182" cy="586" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="168" cy="622" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="132" cy="622" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="118" cy="586" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="150" cy="594" r="20" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 850 712 L 850 610" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
        <path d="M 850 668 C 810 656 802 624 828 624 C 846 624 852 648 850 668 Z" fill="#ffffff" ${THIN}/>
        <path d="M 850 668 C 890 656 898 624 872 624 C 854 624 848 648 850 668 Z" fill="#ffffff" ${THIN}/>
        <circle cx="850" cy="560" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="882" cy="586" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="868" cy="622" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="832" cy="622" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="818" cy="586" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="850" cy="594" r="20" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Back hair -->
      <path d="M 382 226 C 344 268 342 356 382 394 L 618 394 C 658 356 656 268 618 226 C 580 162 420 162 382 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Pleated floral skirt -->
      <path d="M 426 486 C 350 556 296 644 282 742 C 378 768 622 768 718 742 C 704 644 650 556 574 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Pleat panels (closed overlapping shapes) -->
      <path d="M 456 494 L 380 752 C 414 758 446 760 472 760 L 484 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 494 L 620 752 C 586 758 554 760 528 760 L 516 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Big Nordic tulip motifs along skirt -->
      <path d="M 476 664 C 464 636 488 614 500 638 C 512 614 536 636 524 664 C 518 684 500 694 500 694 C 500 694 482 684 476 664 Z" fill="#ffffff" ${THIN}/>
      <path d="M 340 668 C 330 644 352 624 362 646 C 372 624 394 644 384 668 C 378 684 362 694 362 694 C 362 694 346 684 340 668 Z" fill="#ffffff" ${THIN}/>
      <path d="M 616 668 C 606 644 628 624 638 646 C 648 624 670 644 660 668 C 654 684 638 694 638 694 C 638 694 622 684 616 668 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy sleeves & arms -->
      <path d="M 410 404 C 354 432 324 476 334 506 C 342 526 374 522 388 500 C 402 478 416 456 436 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M 590 404 C 646 432 676 476 666 506 C 658 526 626 522 612 500 C 598 478 584 456 564 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Bodice -->
      <path d="M 430 390 C 454 378 546 378 570 390 L 574 494 C 532 510 468 510 426 494 Z" fill="#ffffff" ${LINE}/>

      <!-- Buttoned winter cape over shoulders -->
      <path d="M 442 372 C 374 374 314 416 290 486 C 346 502 406 494 454 468 L 500 416 Z" fill="#ffffff" ${LINE}/>
      <path d="M 558 372 C 626 374 686 416 710 486 C 654 502 594 494 546 468 L 500 416 Z" fill="#ffffff" ${LINE}/>
      <!-- Cape collar band -->
      <path d="M 444 368 Q 500 398 556 368 L 566 398 Q 500 430 434 398 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute heart brooch at cape clasp -->
      <path d="M 476 410 C 476 394 496 390 500 404 C 504 390 524 394 524 410 C 524 430 500 446 500 446 C 500 446 476 430 476 410 Z" fill="#ffffff" ${THIN}/>

      <!-- Twin braided pigtails (left & right!) -->
      <g>
        <ellipse cx="384" cy="396" rx="26" ry="30" fill="#ffffff" ${LINE}/>
        <ellipse cx="372" cy="448" rx="24" ry="28" fill="#ffffff" ${LINE}/>
        <ellipse cx="364" cy="496" rx="22" ry="26" fill="#ffffff" ${LINE}/>
        <path d="M 346 520 C 338 554 358 572 376 560 C 386 552 384 530 378 518 Z" fill="#ffffff" ${LINE}/>
        <rect x="346" y="512" width="36" height="14" rx="7" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="616" cy="396" rx="26" ry="30" fill="#ffffff" ${LINE}/>
        <ellipse cx="628" cy="448" rx="24" ry="28" fill="#ffffff" ${LINE}/>
        <ellipse cx="636" cy="496" rx="22" ry="26" fill="#ffffff" ${LINE}/>
        <path d="M 654 520 C 662 554 642 572 624 560 C 614 552 616 530 622 518 Z" fill="#ffffff" ${LINE}/>
        <rect x="618" y="512" width="36" height="14" rx="7" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Neck & Head -->
      <rect x="478" y="338" width="44" height="40" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="256" r="100" fill="#ffffff" ${LINE}/>

      <!-- Sweeping bangs + iconic white streak lock -->
      <path d="M 400 252 C 404 176 470 150 512 154 C 494 202 454 236 400 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 600 252 C 596 176 534 150 494 154 C 512 202 552 236 600 252 Z" fill="#ffffff" ${LINE}/>
      <!-- Signature lighter hair streak on right bang -->
      <path d="M 520 160 C 546 178 566 206 584 242 C 562 234 538 214 514 186 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks, bright eyes & cheerful smile -->
      <ellipse cx="438" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="562" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="254" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="254" r="4.5" fill="#ffffff"/>
      <path d="M 472 302 Q 500 328 528 302" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 3. Happy Snowman (Olaf)
  {
    id: 'dp-olaf',
    theme: 'princesses',
    title: 'Happy Snowman',
    emoji: '⛄',
    accent: '#d4f2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sunny cloud in upper right -->
      <circle cx="826" cy="146" r="56" fill="#ffffff" ${LINE}/>
      <path d="M 716 232 C 690 232 680 194 708 180 C 706 144 750 124 784 144 C 810 116 868 128 874 166 C 906 172 916 212 890 230 C 878 236 742 236 716 232 Z" fill="#ffffff" ${LINE}/>

      <!-- Falling geometric snowflakes on left & right -->
      <path d="M 164 114 L 180 152 L 222 142 L 198 176 L 234 198 L 194 210 L 204 250 L 170 226 L 148 262 L 136 222 L 96 232 L 120 198 L 84 176 L 124 164 L 114 124 L 148 148 Z" fill="#ffffff" ${THIN}/>
      <circle cx="159" cy="187" r="20" fill="#ffffff" ${THIN}/>
      <path d="M 150 385 L 164 415 L 194 429 L 164 443 L 150 473 L 136 443 L 106 429 L 136 415 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 380 L 866 410 L 896 424 L 866 438 L 852 468 L 838 438 L 808 424 L 838 410 Z" fill="#ffffff" ${THIN}/>

      <!-- Snowy meadow hill -->
      <path d="M -10 680 Q 260 634 500 670 Q 760 706 1010 656 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute summer flowers blooming in the snow -->
      <g>
        <circle cx="176" cy="672" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="204" cy="692" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="192" cy="724" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="160" cy="724" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="148" cy="692" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="176" cy="700" r="15" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="820" cy="676" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="696" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="728" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="804" cy="728" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="792" cy="696" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="820" cy="704" r="15" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Snowman cute round snowball feet -->
      <ellipse cx="426" cy="704" rx="52" ry="34" fill="#ffffff" ${LINE}/>
      <ellipse cx="574" cy="704" rx="52" ry="34" fill="#ffffff" ${LINE}/>

      <!-- Chunky stick arms raised happily -->
      <path d="M 386 436 L 266 362 L 234 316 L 254 306 L 280 342 L 298 300 L 318 308 L 300 356 L 398 416 Z" fill="#ffffff" ${LINE}/>
      <path d="M 614 436 L 734 362 L 766 316 L 746 306 L 720 342 L 702 300 L 682 308 L 700 356 L 602 416 Z" fill="#ffffff" ${LINE}/>

      <!-- Bottom snowball -->
      <ellipse cx="500" cy="602" rx="144" ry="118" fill="#ffffff" ${LINE}/>
      <!-- Middle tummy snowball -->
      <ellipse cx="500" cy="444" rx="108" ry="86" fill="#ffffff" ${LINE}/>

      <!-- Three chunky coal buttons -->
      <circle cx="500" cy="436" r="24" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="548" r="26" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="634" r="26" fill="#ffffff" ${LINE}/>

      <!-- Twig hair tufts on top of head -->
      <path d="M 480 154 L 456 86 L 478 82 L 496 148 Z" fill="#ffffff" ${LINE}/>
      <path d="M 498 150 L 504 68 L 526 72 L 516 150 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 156 L 552 96 L 570 108 L 532 166 Z" fill="#ffffff" ${LINE}/>

      <!-- Peanut/oval snowman head -->
      <path d="M 412 246 C 402 184 446 142 500 142 C 554 142 598 184 588 246 C 608 280 604 342 562 368 C 526 390 474 390 438 368 C 396 342 392 280 412 246 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy cheeks -->
      <ellipse cx="424" cy="272" rx="18" ry="12" fill="#ffffff" ${THIN}/>
      <ellipse cx="576" cy="272" rx="18" ry="12" fill="#ffffff" ${THIN}/>

      <!-- Big joyful eyes -->
      <ellipse cx="458" cy="216" rx="22" ry="26" fill="#ffffff" ${THIN}/>
      <circle cx="460" cy="218" r="11" fill="#2b2236"/>
      <circle cx="456" cy="213" r="4" fill="#ffffff"/>
      <ellipse cx="542" cy="216" rx="22" ry="26" fill="#ffffff" ${THIN}/>
      <circle cx="540" cy="218" r="11" fill="#2b2236"/>
      <circle cx="536" cy="213" r="4" fill="#ffffff"/>

      <!-- Big happy open smile & cute buck tooth -->
      <path d="M 434 294 Q 500 318 566 294 C 558 354 442 354 434 294 Z" fill="#ffffff" ${LINE}/>
      <rect x="476" y="302" width="48" height="26" rx="6" fill="#ffffff" ${THIN}/>

      <!-- Chunky carrot nose pointing right -->
      <path d="M 494 242 C 544 236 606 250 644 274 C 604 292 544 294 494 282 C 482 276 482 248 494 242 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 4. Ocean Moana
  {
    id: 'dp-moana',
    theme: 'princesses',
    title: 'Ocean Moana',
    emoji: '🌊',
    accent: '#b8f0ec',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Tropical palm leaves framing upper left -->
      <path d="M 40 70 C 126 60 218 92 268 152 C 206 164 128 148 56 106 Z" fill="#ffffff" ${LINE}/>
      <path d="M 36 144 C 118 142 198 176 238 232 C 176 240 106 218 46 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 36 228 C 98 228 164 256 196 304 C 142 308 86 290 42 258 Z" fill="#ffffff" ${LINE}/>

      <!-- Curling ocean wave on the right -->
      <path d="M 650 680 C 680 510 730 340 834 256 C 910 196 968 258 936 332 C 914 380 854 378 846 336 C 840 306 870 288 892 304 C 858 294 824 328 830 374 C 838 430 924 446 970 398 L 998 696 Z" fill="#ffffff" ${LINE}/>
      <!-- Wave foam bubbles -->
      <circle cx="776" cy="216" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="834" cy="176" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="732" cy="264" r="16" fill="#ffffff" ${THIN}/>

      <!-- Sandy tropical beach floor -->
      <path d="M -10 694 Q 300 656 620 694 Q 820 718 1010 684 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Starfish on the beach -->
      <path d="M 160 688 L 176 720 L 212 724 L 184 748 L 194 782 L 160 762 L 126 782 L 136 748 L 108 724 L 144 720 Z" fill="#ffffff" ${THIN}/>

      <!-- Carved wooden wayfinder oar behind/held by right hand -->
      <path d="M 642 468 L 732 232 L 758 242 L 668 478 Z" fill="#ffffff" ${LINE}/>
      <path d="M 718 196 C 742 132 786 98 814 110 C 840 120 832 178 796 232 C 776 260 742 262 722 252 C 708 242 708 220 718 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 776 146 L 792 178 L 766 206 L 750 174 Z" fill="#ffffff" ${THIN}/>

      <!-- Big voluminous wavy flowing hair -->
      <path d="M 332 224 C 266 268 246 376 286 462 C 304 504 344 522 396 516 L 560 516 C 618 522 648 474 654 418 C 664 334 628 242 566 204 C 504 152 394 166 332 224 Z" fill="#ffffff" ${LINE}/>

      <!-- Legs & bare feet on sand -->
      <rect x="412" y="654" width="44" height="68" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="494" y="654" width="44" height="68" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Arms -->
      <path d="M 392 406 C 340 428 310 470 318 498 C 326 516 356 514 368 494 C 380 472 394 452 414 438 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 406 C 602 422 640 444 654 468 C 664 486 640 506 620 492 C 598 476 576 456 544 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Patterned woven skirt (inner layer + scalloped overskirt) -->
      <path d="M 404 504 C 362 562 346 626 350 684 C 426 704 524 704 600 684 C 604 626 588 562 546 504 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped patterned overskirt -->
      <path d="M 404 504 C 378 552 364 602 362 636 C 402 652 436 626 458 606 C 476 634 504 634 522 606 C 544 626 574 648 594 634 C 590 598 574 552 546 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Torso & bandeau top -->
      <path d="M 412 384 C 440 374 510 374 538 384 L 544 506 C 504 520 446 520 406 506 Z" fill="#ffffff" ${LINE}/>
      <!-- Patterned island top -->
      <path d="M 408 412 Q 475 428 542 412 L 544 466 Q 475 480 406 466 Z" fill="#ffffff" ${LINE}/>
      <!-- Wide waist sash with hanging side tie -->
      <path d="M 402 490 Q 475 512 548 490 L 552 528 Q 475 550 398 528 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 524 L 566 618 L 528 628 L 498 534 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & Head -->
      <rect x="454" y="340" width="42" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <!-- Spiral ocean pendant necklace -->
      <path d="M 442 382 Q 475 416 508 382" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="475" cy="408" rx="20" ry="24" fill="#ffffff" ${THIN}/>
      <circle cx="475" cy="408" r="10" fill="#ffffff" ${THIN}/>

      <circle cx="475" cy="258" r="98" fill="#ffffff" ${LINE}/>

      <!-- Wavy parted bangs -->
      <path d="M 378 256 C 380 182 444 154 486 158 C 468 204 432 238 378 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 572 256 C 570 182 510 154 470 158 C 488 204 524 238 572 256 Z" fill="#ffffff" ${LINE}/>

      <!-- Big 5-petal hibiscus flower hair clip -->
      <g>
        <circle cx="560" cy="166" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="592" cy="188" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="580" cy="224" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="542" cy="224" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="530" cy="188" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="560" cy="198" r="18" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Rosy cheeks & bright face -->
      <ellipse cx="416" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="534" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="436" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="431" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="514" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="509" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 450 304 Q 475 328 500 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 5. Lantern Rapunzel
  {
    id: 'dp-rapunzel',
    theme: 'princesses',
    title: 'Lantern Rapunzel',
    emoji: '🏮',
    accent: '#ebd0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating glowing sky lanterns -->
      <g>
        <rect x="108" y="88" width="96" height="122" rx="22" fill="#ffffff" ${LINE}/>
        <ellipse cx="156" cy="208" rx="34" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="156" cy="146" r="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <rect x="784" y="80" width="104" height="132" rx="24" fill="#ffffff" ${LINE}/>
        <ellipse cx="836" cy="210" rx="38" ry="12" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="144" r="24" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <rect x="706" y="254" width="78" height="98" rx="18" fill="#ffffff" ${THIN}/>
        <ellipse cx="745" cy="350" rx="28" ry="10" fill="#ffffff" ${THIN}/>
        <circle cx="745" cy="302" r="16" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <rect x="218" y="246" width="74" height="94" rx="18" fill="#ffffff" ${THIN}/>
        <ellipse cx="255" cy="338" rx="26" ry="9" fill="#ffffff" ${THIN}/>
        <circle cx="255" cy="292" r="15" fill="#ffffff" ${THIN}/>
      </g>
      <!-- Sky stars -->
      <path d="M 888 308 L 898 332 L 924 336 L 904 354 L 910 380 L 888 366 L 866 380 L 872 354 L 852 336 L 878 332 Z" fill="#ffffff" ${THIN}/>
      <path d="M 110 318 L 120 340 L 144 344 L 126 360 L 130 384 L 110 370 L 90 384 L 94 360 L 76 344 L 100 340 Z" fill="#ffffff" ${THIN}/>

      <!-- Ground terrace -->
      <path d="M -10 708 Q 500 682 1010 708 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Back hair -->
      <path d="M 384 226 C 348 266 346 348 386 392 L 614 392 C 654 348 652 266 616 226 C 578 164 422 164 384 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms -->
      <path d="M 412 396 C 358 424 334 468 342 496 C 350 516 378 514 390 494 C 404 472 418 448 438 432 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 396 C 642 422 678 448 690 472 C 698 490 674 510 656 496 C 632 478 606 452 572 432 Z" fill="#ffffff" ${LINE}/>

      <!-- Striped puff sleeves -->
      <circle cx="412" cy="402" r="44" fill="#ffffff" ${LINE}/>
      <path d="M 404 358 Q 388 402 404 446" fill="none" ${THIN}/>
      <path d="M 426 360 Q 416 402 426 444" fill="none" ${THIN}/>
      <circle cx="588" cy="402" r="44" fill="#ffffff" ${LINE}/>
      <path d="M 596 358 Q 612 402 596 446" fill="none" ${THIN}/>
      <path d="M 574 360 Q 584 402 574 444" fill="none" ${THIN}/>

      <!-- Gown Skirt -->
      <path d="M 432 486 C 356 548 302 646 288 742 C 378 766 622 766 712 742 C 698 646 644 548 568 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Front gown panel -->
      <path d="M 464 494 C 446 576 432 666 428 756 C 476 764 524 764 572 756 C 568 666 554 576 536 494 Z" fill="#ffffff" ${LINE}/>

      <!-- Corset ribbon bodice -->
      <path d="M 434 388 C 456 376 544 376 566 388 L 568 494 C 530 508 470 508 432 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Center corset lacing panel -->
      <path d="M 472 394 L 528 394 L 522 496 L 478 496 Z" fill="#ffffff" ${THIN}/>
      <path d="M 476 416 L 524 440 M 524 416 L 476 440 M 478 450 L 522 474 M 522 450 L 478 474" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <!-- Waist sash -->
      <path d="M 426 476 Q 500 498 574 476 L 570 506 Q 500 528 430 506 Z" fill="#ffffff" ${LINE}/>

      <!-- Super long thick braided hair looping left and curving across bottom foreground! -->
      <ellipse cx="364" cy="368" rx="34" ry="38" fill="#ffffff" ${LINE}/>
      <ellipse cx="312" cy="422" rx="36" ry="38" fill="#ffffff" ${LINE}/>
      <ellipse cx="266" cy="488" rx="38" ry="40" fill="#ffffff" ${LINE}/>
      <ellipse cx="242" cy="564" rx="40" ry="40" fill="#ffffff" ${LINE}/>
      <ellipse cx="256" cy="642" rx="42" ry="38" fill="#ffffff" ${LINE}/>
      <ellipse cx="322" cy="696" rx="44" ry="36" fill="#ffffff" ${LINE}/>
      <ellipse cx="404" cy="726" rx="46" ry="34" fill="#ffffff" ${LINE}/>
      <ellipse cx="490" cy="738" rx="46" ry="34" fill="#ffffff" ${LINE}/>
      <ellipse cx="576" cy="734" rx="42" ry="32" fill="#ffffff" ${LINE}/>
      <path d="M 612 722 C 656 710 688 730 676 756 C 664 776 626 766 606 752 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute flowers tucked along Rapunzel's braid -->
      <g>
        <circle cx="304" cy="424" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="304" cy="424" r="8" fill="#ffffff" ${THIN}/>
        <circle cx="240" cy="566" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="240" cy="566" r="9" fill="#ffffff" ${THIN}/>
        <circle cx="324" cy="698" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="324" cy="698" r="9" fill="#ffffff" ${THIN}/>
        <circle cx="490" cy="738" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="490" cy="738" r="9" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Neck & Head -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="256" r="98" fill="#ffffff" ${LINE}/>

      <!-- Sweeping golden bangs -->
      <path d="M 402 252 C 406 178 470 152 508 156 C 492 202 454 236 402 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 252 C 594 178 534 152 496 156 C 512 202 550 236 598 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Princess Tiara -->
      <path d="M 434 180 L 424 122 L 468 148 L 500 100 L 532 148 L 576 122 L 566 180 Q 500 194 434 180 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="148" r="12" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & joyful face -->
      <ellipse cx="440" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="254" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="254" r="4.5" fill="#ffffff"/>
      <path d="M 476 304 Q 500 326 524 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 6. Mermaid Ariel
  {
    id: 'dp-ariel',
    theme: 'princesses',
    title: 'Mermaid Ariel',
    emoji: '🧜‍♀️',
    accent: '#b8f5e2',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Bubbles -->
      <circle cx="144" cy="156" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="204" cy="108" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="848" cy="140" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="792" cy="196" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="672" cy="138" r="18" fill="#ffffff" ${THIN}/>

      <!-- Sandy sea floor -->
      <path d="M -10 676 Q 280 636 530 676 Q 780 714 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Seaweed & coral -->
      <path d="M 88 688 C 58 614 114 560 88 492 C 74 452 110 426 124 460 C 144 508 108 556 132 618 C 142 644 134 668 126 688 Z" fill="#ffffff" ${LINE}/>
      <path d="M 890 678 C 918 614 872 560 894 498 C 908 460 940 478 928 514 C 912 564 950 614 924 678 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute striped fish friend swimming on the right! -->
      <g>
        <!-- Fish tail fin -->
        <path d="M 822 332 C 858 292 894 294 892 332 C 894 370 858 372 822 332 Z" fill="#ffffff" ${LINE}/>
        <!-- Top fin -->
        <path d="M 730 278 C 748 242 798 244 806 286 Z" fill="#ffffff" ${THIN}/>
        <!-- Bottom fin -->
        <path d="M 744 382 C 756 410 792 410 798 378 Z" fill="#ffffff" ${THIN}/>
        <!-- Chubby fish body -->
        <ellipse cx="758" cy="332" rx="74" ry="56" fill="#ffffff" ${LINE}/>
        <!-- Closed decorative stripes on fish -->
        <path d="M 756 276 Q 774 332 756 388 L 782 384 Q 798 332 782 280 Z" fill="#ffffff" ${THIN}/>
        <path d="M 798 288 Q 810 332 798 376 L 818 364 Q 826 332 818 300 Z" fill="#ffffff" ${THIN}/>
        <!-- Fish side fin -->
        <path d="M 738 336 C 758 326 774 342 762 362 C 748 372 732 356 738 336 Z" fill="#ffffff" ${THIN}/>
        <!-- Fish eye & smile -->
        <circle cx="716" cy="318" r="10" fill="#2b2236"/>
        <circle cx="713" cy="314" r="3.5" fill="#ffffff"/>
        <path d="M 696 346 Q 714 360 730 348" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Flowing voluminous red-style back hair -->
      <path d="M 314 218 C 236 270 212 392 262 486 C 308 518 456 508 516 462 C 556 388 544 268 486 212 C 436 164 358 176 314 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Big symmetrical tail fins -->
      <path d="M 724 562 C 766 490 848 468 886 512 C 910 542 876 590 814 598 C 780 602 748 590 724 562 Z" fill="#ffffff" ${LINE}/>
      <path d="M 724 562 C 784 576 854 616 852 670 C 850 704 794 716 752 676 C 728 654 718 610 724 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Shimmering Mermaid Tail Body with closed band sections -->
      <path d="M 374 494 C 378 594 456 668 574 668 C 654 668 712 628 746 566 C 716 538 662 554 602 566 C 530 580 480 550 478 490 Z" fill="#ffffff" ${LINE}/>
      <!-- Scale band dividers cleanly spanning edge-to-edge -->
      <path d="M 406 572 Q 474 556 514 526" fill="none" ${LINE}/>
      <path d="M 480 638 Q 540 606 572 566" fill="none" ${LINE}/>
      <path d="M 592 666 Q 632 614 644 558" fill="none" ${LINE}/>
      <path d="M 678 638 Q 698 596 702 554" fill="none" ${LINE}/>

      <!-- Waist fin peplum ruffle -->
      <path d="M 368 492 Q 400 526 426 502 Q 454 526 486 492 Q 454 474 426 480 Q 398 474 368 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms -->
      <path d="M 372 396 C 326 416 292 456 298 484 C 304 504 334 500 346 480 C 358 456 376 438 394 424 Z" fill="#ffffff" ${LINE}/>
      <path d="M 482 396 C 530 412 568 438 578 464 C 584 484 558 494 540 476 C 520 456 498 438 468 424 Z" fill="#ffffff" ${LINE}/>

      <!-- Torso -->
      <path d="M 382 378 C 410 368 452 368 478 378 L 480 492 C 446 506 412 506 378 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Seashell top -->
      <path d="M 374 426 C 372 392 422 388 430 422 C 422 446 382 446 374 426 Z" fill="#ffffff" ${THIN}/>
      <path d="M 430 422 C 438 388 488 392 486 426 C 478 446 438 446 430 422 Z" fill="#ffffff" ${THIN}/>

      <!-- Neck & Head -->
      <rect x="408" y="338" width="42" height="42" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="428" cy="260" r="98" fill="#ffffff" ${LINE}/>

      <!-- Iconic sweeping Ariel wave bangs -->
      <path d="M 330 258 C 330 174 406 130 476 146 C 522 158 540 202 526 254 C 492 222 456 204 416 206 C 384 224 360 246 330 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 154 C 448 122 508 130 534 176 C 510 172 478 176 446 196 C 422 184 414 168 412 154 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute sea flower hair clip -->
      <circle cx="348" cy="196" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="372" cy="180" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="378" cy="208" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="352" cy="222" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="362" cy="202" r="14" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & Happy Face -->
      <ellipse cx="370" cy="290" rx="16" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="486" cy="290" rx="16" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="390" cy="264" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="386" cy="258" r="4" fill="#ffffff"/>
      <ellipse cx="466" cy="264" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="462" cy="258" r="4" fill="#ffffff"/>
      <path d="M 406 306 Q 428 326 450 306" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 7. Rose Belle
  {
    id: 'dp-belle',
    theme: 'princesses',
    title: 'Rose Belle',
    emoji: '🌹',
    accent: '#fff0b0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating ballroom sparkles & hearts -->
      <path d="M 156 172 L 172 208 L 210 214 L 180 238 L 190 276 L 156 254 L 122 276 L 132 238 L 102 214 L 140 208 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 146 L 866 178 L 898 184 L 874 206 L 882 238 L 852 220 L 822 238 L 830 206 L 806 184 L 838 178 Z" fill="#ffffff" ${THIN}/>
      <path d="M 140 436 C 140 412 172 406 180 428 C 188 406 220 412 220 436 C 220 464 180 490 180 490 C 180 490 140 464 140 436 Z" fill="#ffffff" ${THIN}/>

      <!-- Grand ballroom floor -->
      <path d="M -10 714 Q 500 686 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Half-up royal bun & flowing wavy back hair -->
      <circle cx="442" cy="134" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 334 228 C 288 274 274 390 308 468 C 344 488 540 488 576 468 C 610 390 596 274 550 228 C 514 166 370 166 334 228 Z" fill="#ffffff" ${LINE}/>

      <!-- Grand draped pleated ballgown skirt -->
      <path d="M 374 486 C 292 552 228 652 212 746 C 314 772 570 772 672 746 C 656 652 592 552 510 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Draped scalloped swags along ballgown -->
      <path d="M 374 486 C 330 538 296 594 276 644 C 330 662 376 634 402 602 C 424 644 460 644 482 602 C 508 634 554 662 608 644 C 588 594 554 538 510 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Rosette bows on skirt swags -->
      <circle cx="402" cy="602" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="482" cy="602" r="20" fill="#ffffff" ${THIN}/>
      <!-- Bottom ruffle pleats -->
      <path d="M 244 744 Q 300 714 352 752 Q 442 720 532 752 Q 584 714 640 744" fill="none" ${THIN}/>

      <!-- Arms in long opera gloves (right arm reaching out holding the rose dome!) -->
      <path d="M 366 402 C 316 428 294 470 302 498 C 310 518 340 516 352 496 C 364 474 378 452 398 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 518 402 C 566 420 622 442 666 468 C 682 478 672 508 646 502 C 602 488 552 464 510 438 Z" fill="#ffffff" ${LINE}/>

      <!-- Bodice & off-shoulder pleated drape collar -->
      <path d="M 378 390 C 402 378 482 378 506 390 L 510 492 C 470 508 414 508 374 492 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 406 C 366 378 416 384 442 414 C 468 384 518 378 542 406 C 534 438 484 446 442 434 C 400 446 350 438 342 406 Z" fill="#ffffff" ${LINE}/>
      <!-- Center waist V-point -->
      <path d="M 372 478 Q 442 522 512 478 L 510 504 Q 442 544 374 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Enchanted Rose in a Glass Dome held on right! -->
      <g>
        <!-- Glass bell dome -->
        <path d="M 672 474 L 672 326 C 672 252 812 252 812 326 L 812 474 Z" fill="#ffffff" ${LINE}/>
        <!-- Rose stem & leaves -->
        <path d="M 742 466 L 742 368" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
        <path d="M 742 426 C 712 418 706 394 726 396 C 738 398 742 412 742 426 Z" fill="#ffffff" ${THIN}/>
        <path d="M 742 414 C 772 406 778 382 758 384 C 746 386 742 400 742 414 Z" fill="#ffffff" ${THIN}/>
        <!-- Big enchanted rose bloom -->
        <circle cx="722" cy="346" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="762" cy="346" r="22" fill="#ffffff" ${THIN}/>
        <circle cx="742" cy="322" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="742" cy="348" r="22" fill="#ffffff" ${THIN}/>
        <!-- Fallen petal -->
        <ellipse cx="776" cy="456" rx="14" ry="8" fill="#ffffff" ${THIN}/>
        <!-- Pedestal base -->
        <rect x="652" y="472" width="180" height="34" rx="14" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Neck & Head -->
      <rect x="420" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="442" cy="258" r="98" fill="#ffffff" ${LINE}/>

      <!-- Sweeping center-parted bangs & bun ribbon -->
      <path d="M 344 256 C 348 180 412 154 450 158 C 434 204 396 238 344 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 540 256 C 536 180 476 154 438 158 C 454 204 492 238 540 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 400 154 Q 442 174 484 154 L 478 134 Q 442 152 406 134 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & gentle face -->
      <ellipse cx="382" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="502" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="402" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="397" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="482" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="477" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 418 306 Q 442 326 466 306" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 8. Glass Slipper Cinderella
  {
    id: 'dp-cinderella',
    theme: 'princesses',
    title: 'Glass Slipper Cinderella',
    emoji: '👠',
    accent: '#cce8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fairy-dust stars & diamond sparkles -->
      <path d="M 152 154 L 168 192 L 208 198 L 178 224 L 188 264 L 152 242 L 116 264 L 126 224 L 96 198 L 136 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 836 154 L 852 192 L 892 198 L 862 224 L 872 264 L 836 242 L 800 264 L 810 224 L 780 198 L 820 192 Z" fill="#ffffff" ${LINE}/>
      <path d="M 156 410 L 172 440 L 202 456 L 172 472 L 156 502 L 140 472 L 110 456 L 140 440 Z" fill="#ffffff" ${THIN}/>
      <path d="M 796 368 L 810 394 L 836 408 L 810 422 L 796 448 L 782 422 L 756 408 L 782 394 Z" fill="#ffffff" ${THIN}/>

      <!-- Palace steps floor -->
      <path d="M -10 714 Q 500 688 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Gleaming Glass Slipper on the right! -->
      <g>
        <!-- Cushion beneath slipper -->
        <rect x="706" y="656" width="212" height="58" rx="22" fill="#ffffff" ${LINE}/>
        <!-- Glass slipper heel & shoe body -->
        <path d="M 738 656 L 744 590 L 766 590 L 762 656 Z" fill="#ffffff" ${THIN}/>
        <path d="M 734 552 C 744 574 778 602 824 614 C 858 622 894 618 898 640 C 900 656 870 660 822 656 C 786 654 756 626 734 594 Z" fill="#ffffff" ${LINE}/>
        <!-- Slipper heart ornament -->
        <path d="M 852 604 C 852 590 868 588 872 598 C 876 588 892 590 892 604 C 892 618 872 630 872 630 C 872 630 852 618 852 604 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- High Royal Bun on top -->
      <circle cx="456" cy="126" r="54" fill="#ffffff" ${LINE}/>
      <!-- Curved headband wrapping top of head -->
      <path d="M 366 206 C 392 146 520 146 546 206 C 520 176 392 176 366 206 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms in long gloves -->
      <path d="M 372 400 C 318 426 292 470 300 498 C 308 518 338 516 350 496 C 362 474 378 452 398 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 540 400 C 594 426 620 470 612 498 C 604 518 574 516 562 496 C 550 474 534 452 514 436 Z" fill="#ffffff" ${LINE}/>

      <!-- Puff sleeves -->
      <circle cx="370" cy="404" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="542" cy="404" r="44" fill="#ffffff" ${LINE}/>

      <!-- Grand bell ballgown skirt -->
      <path d="M 388 486 C 306 550 242 650 226 746 C 324 772 588 772 686 746 C 670 650 606 550 524 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Center front panel -->
      <path d="M 420 494 C 400 578 384 668 380 758 C 430 766 482 766 532 758 C 528 668 512 578 492 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Iconic rounded side peplum bustles (left & right hip drapes!) -->
      <path d="M 392 486 C 334 504 294 556 300 602 C 336 624 388 606 416 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 520 486 C 578 504 618 556 612 602 C 576 624 524 606 496 560 Z" fill="#ffffff" ${LINE}/>

      <!-- Fitted sweetheart bodice -->
      <path d="M 390 390 C 414 378 498 378 522 390 L 524 494 C 484 512 428 512 388 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 384 478 Q 456 514 528 478 L 524 506 Q 456 540 388 506 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & classic choker ribbon -->
      <rect x="434" y="340" width="44" height="46" rx="16" fill="#ffffff" ${LINE}/>
      <rect x="430" y="356" width="52" height="14" rx="6" fill="#ffffff" ${THIN}/>

      <!-- Pearl drop earrings -->
      <circle cx="352" cy="296" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="560" cy="296" r="14" fill="#ffffff" ${THIN}/>

      <!-- Head -->
      <circle cx="456" cy="258" r="100" fill="#ffffff" ${LINE}/>

      <!-- Classic smooth bangs -->
      <path d="M 356 254 C 360 178 424 152 464 156 C 448 202 410 238 356 254 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 254 C 552 178 492 152 452 156 C 468 202 506 238 556 254 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy cheeks & gentle face -->
      <ellipse cx="394" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="518" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="416" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="411" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="496" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="491" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 432 306 Q 456 326 480 306" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 9. Carpet Jasmine
  {
    id: 'dp-jasmine',
    theme: 'princesses',
    title: 'Carpet Jasmine',
    emoji: '🧞',
    accent: '#b8f5f0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Crescent moon & starry night sky -->
      <path d="M 182 94 C 122 102 92 164 114 218 C 134 266 196 284 242 256 C 194 260 156 226 154 180 C 152 140 166 112 182 94 Z" fill="#ffffff" ${LINE}/>
      <path d="M 822 108 L 838 148 L 882 154 L 848 182 L 858 224 L 822 200 L 786 224 L 796 182 L 762 154 L 806 148 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 258 L 748 282 L 774 286 L 754 304 L 760 330 L 738 316 L 716 330 L 722 304 L 702 286 L 728 282 Z" fill="#ffffff" ${THIN}/>
      <path d="M 244 302 L 254 326 L 280 330 L 260 348 L 266 374 L 244 360 L 222 374 L 228 348 L 208 330 L 234 326 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy night clouds at bottom -->
      <path d="M 44 760 C 20 760 12 720 42 706 C 40 668 88 648 124 668 C 150 640 212 652 218 690 C 250 694 262 736 234 756 C 222 762 68 762 44 760 Z" fill="#ffffff" ${LINE}/>
      <path d="M 762 760 C 738 760 730 720 760 706 C 758 668 806 648 842 668 C 868 640 930 652 936 690 C 968 694 980 736 952 756 C 940 762 786 762 762 760 Z" fill="#ffffff" ${LINE}/>

      <!-- Flying Magic Carpet with 4 corner tassels! -->
      <g>
        <!-- Four corner tassels -->
        <path d="M 184 574 L 136 594 L 154 624 L 194 596 Z" fill="#ffffff" ${LINE}/>
        <path d="M 816 574 L 864 594 L 846 624 L 806 596 Z" fill="#ffffff" ${LINE}/>
        <path d="M 146 686 L 94 720 L 120 752 L 166 710 Z" fill="#ffffff" ${LINE}/>
        <path d="M 854 686 L 906 720 L 880 752 L 834 710 Z" fill="#ffffff" ${LINE}/>
        <!-- Outer carpet body -->
        <path d="M 186 574 Q 500 546 814 574 L 856 694 Q 500 736 144 694 Z" fill="#ffffff" ${LINE}/>
        <!-- Inner decorative border -->
        <path d="M 224 598 Q 500 574 776 598 L 806 672 Q 500 706 194 672 Z" fill="#ffffff" ${THIN}/>
        <!-- Carpet center diamond pattern -->
        <path d="M 500 604 L 584 644 L 500 682 L 416 644 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Banded long ponytail sweeping to the left -->
      <ellipse cx="364" cy="306" rx="48" ry="42" fill="#ffffff" ${LINE}/>
      <rect x="318" y="336" width="56" height="16" rx="8" fill="#ffffff" ${THIN}/>
      <ellipse cx="326" cy="390" rx="44" ry="42" fill="#ffffff" ${LINE}/>
      <rect x="284" y="422" width="56" height="16" rx="8" fill="#ffffff" ${THIN}/>
      <ellipse cx="294" cy="472" rx="38" ry="38" fill="#ffffff" ${LINE}/>
      <path d="M 272 502 C 254 536 276 566 306 550 C 320 542 320 516 312 500 Z" fill="#ffffff" ${LINE}/>

      <!-- Billowing harem pants (sitting cross-legged on the magic carpet!) -->
      <path d="M 412 496 C 350 514 316 566 346 608 C 378 642 464 636 500 618 C 536 636 622 642 654 608 C 684 566 650 514 588 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Center pants fold divide -->
      <path d="M 500 504 L 500 618" fill="none" ${LINE}/>
      <!-- Cute curled-toe slippers peeking out -->
      <path d="M 382 608 C 354 608 340 632 362 646 C 384 656 420 644 434 624 Z" fill="#ffffff" ${THIN}/>
      <path d="M 618 608 C 646 608 660 632 638 646 C 616 656 580 644 566 624 Z" fill="#ffffff" ${THIN}/>

      <!-- Arms -->
      <path d="M 426 402 C 376 428 352 470 364 498 C 374 516 404 510 416 490 C 426 470 438 448 454 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 402 C 624 428 648 470 636 498 C 626 516 596 510 584 490 C 574 470 562 448 546 434 Z" fill="#ffffff" ${LINE}/>

      <!-- Off-shoulder puff sleeves -->
      <ellipse cx="422" cy="414" rx="36" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="578" cy="414" rx="36" ry="26" fill="#ffffff" ${LINE}/>

      <!-- Torso, cropped top & jeweled waist sash -->
      <path d="M 434 388 C 460 378 540 378 566 388 L 570 502 C 530 516 470 516 430 502 Z" fill="#ffffff" ${LINE}/>
      <!-- Cropped top bodice -->
      <path d="M 432 402 Q 466 386 500 408 Q 534 386 568 402 L 566 456 Q 500 470 434 456 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 412 L 516 434 L 500 454 L 484 434 Z" fill="#ffffff" ${THIN}/>
      <!-- Wide waist sash -->
      <path d="M 420 486 Q 500 508 580 486 L 584 522 Q 500 546 416 522 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & big statement earrings -->
      <rect x="478" y="338" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <path d="M 388 286 L 408 320 L 388 346 L 368 320 Z" fill="#ffffff" ${THIN}/>
      <path d="M 612 286 L 632 320 L 612 346 L 592 320 Z" fill="#ffffff" ${THIN}/>

      <!-- Head -->
      <circle cx="500" cy="254" r="98" fill="#ffffff" ${LINE}/>

      <!-- Voluminous curved bangs -->
      <path d="M 402 252 C 396 174 466 144 508 152 C 488 198 448 232 402 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 252 C 604 174 534 144 492 152 C 512 198 552 232 598 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Jeweled headband with big center gem -->
      <path d="M 402 204 Q 500 132 598 204 L 594 176 Q 500 104 406 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 112 L 522 150 L 500 186 L 478 150 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & smiling face -->
      <ellipse cx="440" cy="286" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="286" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="258" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="252" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="258" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="252" r="4.5" fill="#ffffff"/>
      <path d="M 476 302 Q 500 324 524 302" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 10. Bayou Tiana
  {
    id: 'dp-tiana',
    theme: 'princesses',
    title: 'Bayou Tiana',
    emoji: '🪷',
    accent: '#c8f5c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating firefly stars -->
      <path d="M 150 150 L 164 182 L 196 196 L 164 210 L 150 242 L 136 210 L 104 196 L 136 182 Z" fill="#ffffff" ${THIN}/>
      <circle cx="222" cy="290" r="16" fill="#ffffff" ${THIN}/>
      <path d="M 830 144 L 844 176 L 876 190 L 844 204 L 830 236 L 816 204 L 784 190 L 816 176 Z" fill="#ffffff" ${THIN}/>
      <circle cx="770" cy="288" r="16" fill="#ffffff" ${THIN}/>
      <circle cx="144" cy="436" r="18" fill="#ffffff" ${THIN}/>

      <!-- Bayou water line -->
      <path d="M -10 704 Q 250 676 500 704 Q 750 732 1010 694 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Left floating lily pad & water lily blossom -->
      <ellipse cx="152" cy="726" rx="94" ry="34" fill="#ffffff" ${LINE}/>
      <path d="M 118 712 C 110 678 136 668 152 694 C 168 668 194 678 186 712 C 172 722 132 722 118 712 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute smiling Frog Prince on a Lily Pad (right!) -->
      <g>
        <ellipse cx="826" cy="710" rx="112" ry="42" fill="#ffffff" ${LINE}/>
        <!-- Frog legs -->
        <ellipse cx="766" cy="686" rx="28" ry="20" fill="#ffffff" ${LINE}/>
        <ellipse cx="886" cy="686" rx="28" ry="20" fill="#ffffff" ${LINE}/>
        <!-- Frog chubby body -->
        <ellipse cx="826" cy="642" rx="64" ry="56" fill="#ffffff" ${LINE}/>
        <!-- Frog belly oval -->
        <ellipse cx="826" cy="656" rx="38" ry="32" fill="#ffffff" ${THIN}/>
        <!-- Frog bulging eyes -->
        <circle cx="792" cy="588" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="792" cy="588" r="9" fill="#2b2236"/>
        <circle cx="789" cy="584" r="3" fill="#ffffff"/>
        <circle cx="860" cy="588" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="860" cy="588" r="9" fill="#2b2236"/>
        <circle cx="857" cy="584" r="3" fill="#ffffff"/>
        <!-- Tiny golden frog crown -->
        <path d="M 804 570 L 798 534 L 818 552 L 826 524 L 834 552 L 854 534 L 848 570 Z" fill="#ffffff" ${THIN}/>
        <!-- Frog happy smile -->
        <path d="M 796 624 Q 826 646 856 624" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- High royal crown bun -->
      <circle cx="448" cy="134" r="52" fill="#ffffff" ${LINE}/>

      <!-- Arms in long gloves -->
      <path d="M 374 402 C 322 428 294 470 302 498 C 310 518 340 516 352 496 C 364 474 378 452 398 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 522 402 C 574 428 602 470 594 498 C 586 518 556 516 544 496 C 532 474 518 452 498 436 Z" fill="#ffffff" ${LINE}/>

      <!-- Layered water-lily petal ballgown skirt -->
      <path d="M 380 486 C 300 552 240 650 226 746 C 322 770 574 770 670 746 C 656 650 596 552 516 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Inner vertical petal panels -->
      <path d="M 412 496 C 392 580 378 668 374 756 C 424 764 472 764 522 756 C 518 668 504 580 484 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Iconic overlapping pointed lotus-petal overskirt (5 petals!) -->
      <path d="M 382 486 C 330 516 286 574 282 622 C 326 628 370 598 396 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 514 486 C 566 516 610 574 614 622 C 570 628 526 598 500 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 490 C 368 548 352 608 370 648 C 406 640 434 606 448 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 494 490 C 528 548 544 608 526 648 C 490 640 462 606 448 560 Z" fill="#ffffff" ${LINE}/>
      <path d="M 424 492 C 414 556 426 612 448 648 C 470 612 482 556 472 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Petal-layered bodice -->
      <path d="M 384 392 C 408 378 488 378 512 392 L 516 494 C 476 510 420 510 380 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Waist water-lily flower accent -->
      <circle cx="448" cy="492" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="448" cy="492" r="10" fill="#ffffff" ${THIN}/>

      <!-- Neck & Head -->
      <rect x="426" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="448" cy="258" r="98" fill="#ffffff" ${LINE}/>

      <!-- Sleek curved bangs -->
      <path d="M 350 254 C 354 178 418 152 456 156 C 440 202 402 238 350 254 Z" fill="#ffffff" ${LINE}/>
      <path d="M 546 254 C 542 178 482 152 444 156 C 460 202 498 238 546 254 Z" fill="#ffffff" ${LINE}/>

      <!-- Leaf-petal tiara -->
      <path d="M 380 184 L 372 130 L 416 154 L 448 106 L 480 154 L 524 130 L 516 184 Q 448 198 380 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 448 128 L 462 154 L 448 176 L 434 154 Z" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & radiant smile -->
      <ellipse cx="388" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="508" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="408" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="403" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="488" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="483" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 424 304 Q 448 328 472 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 11. Woodland Snow White
  {
    id: 'dp-snowwhite',
    theme: 'princesses',
    title: 'Woodland Snow White',
    emoji: '🍎',
    accent: '#ffd6d6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating woodland hearts -->
      <path d="M 140 176 C 140 150 174 144 184 168 C 194 144 228 150 228 176 C 228 208 184 238 184 238 C 184 238 140 208 140 176 Z" fill="#ffffff" ${THIN}/>
      <path d="M 784 166 C 784 140 818 134 828 158 C 838 134 872 140 872 166 C 872 198 828 228 828 228 C 828 228 784 198 784 166 Z" fill="#ffffff" ${THIN}/>

      <!-- Woodland meadow ground -->
      <path d="M -10 708 Q 260 676 500 704 Q 760 732 1010 694 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute forest flowers -->
      <g>
        <circle cx="152" cy="654" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="182" cy="674" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="170" cy="708" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="134" cy="708" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="122" cy="674" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="152" cy="682" r="16" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="848" cy="654" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="878" cy="674" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="866" cy="708" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="830" cy="708" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="818" cy="674" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="848" cy="682" r="16" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Curly bob hair back -->
      <path d="M 380 220 C 330 248 318 328 352 372 C 378 398 424 390 444 378 L 556 378 C 576 390 622 398 648 372 C 682 328 670 248 620 220 C 580 158 420 158 380 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Dramatic standing high royal collar -->
      <path d="M 418 388 L 386 308 Q 436 300 468 346 L 532 346 Q 564 300 614 308 L 582 388 Z" fill="#ffffff" ${LINE}/>

      <!-- Full wide ballgown skirt -->
      <path d="M 432 488 C 350 554 290 648 274 744 C 372 770 628 770 726 744 C 710 648 650 554 568 488 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped hem band -->
      <path d="M 282 710 Q 340 684 396 712 Q 448 684 500 712 Q 552 684 604 712 Q 660 684 718 710 L 726 744 C 628 770 372 770 274 744 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms: Left arm holding a cute songbird, Right arm holding a big shiny apple! -->
      <path d="M 408 408 C 350 428 294 452 260 446 C 242 444 238 474 260 480 C 304 492 362 472 426 446 Z" fill="#ffffff" ${LINE}/>
      <path d="M 592 408 C 650 428 706 452 740 446 C 758 444 762 474 740 480 C 696 492 638 472 574 446 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute songbird perched on left hand! -->
      <g>
        <path d="M 192 406 L 154 384 L 166 426 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="236" cy="410" rx="46" ry="38" fill="#ffffff" ${LINE}/>
        <path d="M 218 402 C 236 392 260 404 252 424 C 240 432 214 424 218 402 Z" fill="#ffffff" ${THIN}/>
        <path d="M 278 398 L 304 408 L 278 418 Z" fill="#ffffff" ${THIN}/>
        <circle cx="258" cy="396" r="7" fill="#2b2236"/>
      </g>

      <!-- Big shiny Apple held in right hand! -->
      <g>
        <path d="M 760 364 C 764 338 778 326 790 326" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
        <path d="M 768 352 C 796 324 832 330 824 356 C 812 372 784 370 768 352 Z" fill="#ffffff" ${THIN}/>
        <path d="M 760 366 C 722 350 694 388 702 428 C 710 468 740 484 760 474 C 780 484 810 468 818 428 C 826 388 798 350 760 366 Z" fill="#ffffff" ${LINE}/>
        <!-- Shiny highlight oval -->
        <ellipse cx="732" cy="404" rx="11" ry="20" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Puffed striped sleeves (teardrop slashes!) -->
      <circle cx="408" cy="404" r="46" fill="#ffffff" ${LINE}/>
      <ellipse cx="390" cy="404" rx="10" ry="22" fill="#ffffff" ${THIN}/>
      <ellipse cx="422" cy="404" rx="10" ry="22" fill="#ffffff" ${THIN}/>
      <circle cx="592" cy="404" r="46" fill="#ffffff" ${LINE}/>
      <ellipse cx="578" cy="404" rx="10" ry="22" fill="#ffffff" ${THIN}/>
      <ellipse cx="610" cy="404" rx="10" ry="22" fill="#ffffff" ${THIN}/>

      <!-- Bodice -->
      <path d="M 434 388 C 456 376 544 376 566 388 L 568 494 C 530 510 470 510 432 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 430 474 Q 500 508 570 474 L 568 502 Q 500 534 432 502 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & Head -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="258" r="98" fill="#ffffff" ${LINE}/>

      <!-- Bob bangs -->
      <path d="M 402 254 C 406 178 470 152 508 156 C 492 202 454 236 402 254 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 254 C 594 178 534 152 496 156 C 512 202 550 236 598 254 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Ribbon Headband & Double-Loop Bow on top! -->
      <path d="M 406 200 Q 500 134 594 200 L 588 176 Q 500 112 412 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 492 146 C 454 96 404 106 410 144 C 414 172 464 174 492 158 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 146 C 546 96 596 106 590 144 C 586 172 536 174 508 158 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="152" r="18" fill="#ffffff" ${LINE}/>

      <!-- Rosy cheeks & sweet face -->
      <ellipse cx="440" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 476 306 Q 500 326 524 306" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 12. Sleeping Beauty Aurora
  {
    id: 'dp-aurora',
    theme: 'princesses',
    title: 'Sleeping Beauty Aurora',
    emoji: '🌸',
    accent: '#ffd0ea',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Three fairy sparkle stars -->
      <path d="M 184 134 L 198 168 L 234 174 L 206 198 L 214 234 L 184 214 L 154 234 L 162 198 L 134 174 L 170 168 Z" fill="#ffffff" ${THIN}/>
      <path d="M 816 134 L 830 168 L 866 174 L 838 198 L 846 234 L 816 214 L 786 234 L 794 198 L 766 174 L 802 168 Z" fill="#ffffff" ${THIN}/>
      <path d="M 790 326 L 802 352 L 828 364 L 802 376 L 790 402 L 778 376 L 752 364 L 778 352 Z" fill="#ffffff" ${THIN}/>

      <!-- Blooming garden roses framing left & right -->
      <g>
        <path d="M 160 660 C 110 644 92 606 124 596 C 148 590 164 624 160 660 Z" fill="#ffffff" ${THIN}/>
        <path d="M 164 660 C 214 644 232 606 200 596 C 176 590 160 624 164 660 Z" fill="#ffffff" ${THIN}/>
        <circle cx="136" cy="574" r="32" fill="#ffffff" ${LINE}/>
        <circle cx="188" cy="574" r="32" fill="#ffffff" ${LINE}/>
        <circle cx="162" cy="534" r="34" fill="#ffffff" ${LINE}/>
        <circle cx="162" cy="576" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="162" cy="576" r="14" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 836 660 C 786 644 768 606 800 596 C 824 590 840 624 836 660 Z" fill="#ffffff" ${THIN}/>
        <path d="M 840 660 C 890 644 908 606 876 596 C 852 590 836 624 840 660 Z" fill="#ffffff" ${THIN}/>
        <circle cx="812" cy="574" r="32" fill="#ffffff" ${LINE}/>
        <circle cx="864" cy="574" r="32" fill="#ffffff" ${LINE}/>
        <circle cx="838" cy="534" r="34" fill="#ffffff" ${LINE}/>
        <circle cx="838" cy="576" r="30" fill="#ffffff" ${LINE}/>
        <circle cx="838" cy="576" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Garden floor -->
      <path d="M -10 714 Q 500 686 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Long wavy golden hair with curled tips -->
      <path d="M 374 226 C 310 278 292 406 328 506 C 350 538 398 534 416 504 L 584 504 C 602 534 650 538 672 506 C 708 406 690 278 626 226 C 584 162 416 162 374 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Grand flaring ballgown skirt -->
      <path d="M 430 486 C 344 552 282 650 266 748 C 368 774 632 774 734 748 C 718 650 656 552 570 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Layered angled peplum & center panel -->
      <path d="M 464 496 C 446 580 430 668 424 758 C 474 766 526 766 576 758 C 570 668 554 580 536 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 430 486 C 384 522 346 576 336 626 C 386 636 432 606 462 562 L 500 596 L 538 562 C 568 606 614 636 664 626 C 654 576 616 522 570 486 Z" fill="#ffffff" ${LINE}/>

      <!-- Graceful long-sleeved arms -->
      <path d="M 412 408 C 358 432 332 474 340 502 C 348 522 378 520 390 500 C 402 478 416 456 436 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 408 C 642 432 668 474 660 502 C 652 522 622 520 610 500 C 598 478 584 456 564 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Fitted V-peak bodice -->
      <path d="M 434 394 L 566 394 L 568 492 L 500 534 L 432 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic off-shoulder peaked white collar wrap -->
      <path d="M 382 412 L 424 374 L 500 416 L 576 374 L 618 412 C 594 452 544 458 500 442 C 456 458 406 452 382 412 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & Head -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="258" r="98" fill="#ffffff" ${LINE}/>

      <!-- Iconic curved swoop bangs -->
      <path d="M 402 256 C 406 178 470 152 510 156 C 492 204 454 240 402 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 256 C 594 178 534 152 494 156 C 512 204 550 240 598 256 Z" fill="#ffffff" ${LINE}/>

      <!-- Angular peaked golden royal tiara -->
      <path d="M 416 184 L 404 120 L 456 144 L 500 84 L 544 144 L 596 120 L 584 184 Q 500 198 416 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 122 L 516 150 L 500 174 L 484 150 Z" fill="#ffffff" ${THIN}/>
      <circle cx="448" cy="160" r="10" fill="#ffffff" ${THIN}/>
      <circle cx="552" cy="160" r="10" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & dreamy sweet face -->
      <ellipse cx="440" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 476 306 Q 500 326 524 306" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 13. Warrior Mulan
  {
    id: 'dp-mulan',
    theme: 'princesses',
    title: 'Warrior Mulan',
    emoji: '🐉',
    accent: '#ffd6cc',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating 5-petal cherry blossoms -->
      <g>
        <circle cx="836" cy="126" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="864" cy="146" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="852" cy="178" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="820" cy="178" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="808" cy="146" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="836" cy="154" r="13" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="152" cy="544" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="176" cy="562" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="166" cy="590" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="138" cy="590" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="128" cy="562" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="152" cy="570" r="12" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Cute tiny friendly dragon swirl floating on the left! -->
      <g>
        <!-- Curving dragon body -->
        <path d="M 196 226 C 148 258 134 318 168 354 C 194 382 172 418 132 420 C 166 446 224 430 232 378 C 238 338 202 310 218 266 Z" fill="#ffffff" ${LINE}/>
        <!-- Dragon tail tuft -->
        <path d="M 134 420 C 102 414 90 436 112 452 C 126 462 144 446 146 430 Z" fill="#ffffff" ${THIN}/>
        <!-- Dragon cute head & horns -->
        <path d="M 194 174 L 180 138 L 208 158 Z" fill="#ffffff" ${THIN}/>
        <path d="M 232 174 L 248 138 L 220 158 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="218" cy="204" rx="44" ry="34" fill="#ffffff" ${LINE}/>
        <circle cx="234" cy="196" r="7" fill="#2b2236"/>
        <circle cx="204" cy="196" r="7" fill="#2b2236"/>
        <path d="M 206 218 Q 220 230 236 218" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Courtyard floor -->
      <path d="M -10 714 Q 500 688 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek high bun & long straight flowing back hair -->
      <circle cx="500" cy="136" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 382 228 C 344 282 332 406 356 490 L 644 490 C 668 406 656 282 618 228 C 580 166 420 166 382 228 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide flowing kimono/hanfu sleeves -->
      <path d="M 426 404 C 350 426 300 486 304 562 C 352 574 402 552 436 510 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 404 C 650 426 694 476 700 546 C 654 558 604 542 564 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Sweeping layered skirt -->
      <path d="M 432 496 C 368 564 326 654 316 746 C 412 770 588 770 684 746 C 674 654 632 564 568 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Center hanging obi ribbon drape -->
      <path d="M 468 518 L 456 756 C 484 762 516 762 544 756 L 532 518 Z" fill="#ffffff" ${LINE}/>

      <!-- Layered crossed V-collar wrap bodice -->
      <path d="M 426 392 C 454 378 546 378 574 392 L 570 496 C 530 510 470 510 430 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Crossed collar bands -->
      <path d="M 442 384 L 528 476 L 502 486 L 426 402 Z" fill="#ffffff" ${THIN}/>
      <path d="M 558 384 L 496 452 L 516 468 L 574 402 Z" fill="#ffffff" ${THIN}/>
      <!-- Broad obi waist sash with bow knot -->
      <rect x="424" y="468" width="152" height="54" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="495" r="22" fill="#ffffff" ${THIN}/>

      <!-- Open decorated folding fan held in right hand! -->
      <g>
        <path d="M 678 468 L 626 324 C 696 294 786 302 848 352 L 728 468 Z" fill="#ffffff" ${LINE}/>
        <!-- Fan pleats (edge to edge inside fan) -->
        <path d="M 692 464 L 678 310" fill="none" ${THIN}/>
        <path d="M 704 464 L 738 308" fill="none" ${THIN}/>
        <path d="M 716 464 L 796 324" fill="none" ${THIN}/>
        <!-- Fan handle -->
        <rect x="668" y="462" width="66" height="24" rx="10" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Neck & Head -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="256" r="98" fill="#ffffff" ${LINE}/>

      <!-- Sleek curved bangs -->
      <path d="M 402 254 C 406 176 472 152 510 156 C 492 202 454 236 402 254 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 254 C 594 176 532 152 494 156 C 512 202 550 236 598 254 Z" fill="#ffffff" ${LINE}/>

      <!-- Flower hair comb tucked at bun -->
      <path d="M 442 158 Q 500 130 558 158 L 548 182 Q 500 162 452 182 Z" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="146" r="20" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & brave smiling face -->
      <ellipse cx="440" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="254" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="254" r="4.5" fill="#ffffff"/>
      <path d="M 476 304 Q 500 324 524 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 14. Archer Merida
  {
    id: 'dp-merida',
    theme: 'princesses',
    title: 'Archer Merida',
    emoji: '🏹',
    accent: '#c4f0d8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Highland Celtic clover/swirl emblems in sky -->
      <g>
        <circle cx="146" cy="142" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="118" cy="184" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="174" cy="184" r="26" fill="#ffffff" ${THIN}/>
        <circle cx="146" cy="172" r="14" fill="#ffffff" ${THIN}/>
      </g>
      <path d="M 790 120 L 804 152 L 836 166 L 804 180 L 790 212 L 776 180 L 744 166 L 776 152 Z" fill="#ffffff" ${THIN}/>

      <!-- Scottish highland hills -->
      <path d="M -10 704 Q 260 660 520 700 Q 770 734 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Forest Archery Target on wooden stand (right!) -->
      <g>
        <path d="M 812 586 L 772 716 L 798 716 L 832 590 Z" fill="#ffffff" ${LINE}/>
        <path d="M 852 586 L 892 716 L 866 716 L 832 590 Z" fill="#ffffff" ${LINE}/>
        <circle cx="832" cy="496" r="106" fill="#ffffff" ${LINE}/>
        <circle cx="832" cy="496" r="72" fill="#ffffff" ${THIN}/>
        <circle cx="832" cy="496" r="38" fill="#ffffff" ${THIN}/>
        <circle cx="832" cy="496" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Huge curly cloud-like hair framing head & shoulders! -->
      <path d="M 304 168 C 254 190 240 250 264 294 C 224 334 226 408 274 440 C 266 490 318 532 368 516 C 412 544 476 544 518 516 C 568 532 618 490 610 440 C 658 408 660 334 620 294 C 644 250 630 190 580 168 C 556 112 486 94 442 122 C 398 94 328 112 304 168 Z" fill="#ffffff" ${LINE}/>

      <!-- Long medieval A-line gown -->
      <path d="M 374 494 C 316 566 276 654 268 746 C 364 770 520 770 616 746 C 608 654 568 566 510 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Center gown panel -->
      <path d="M 412 504 L 386 756 C 424 762 460 762 498 756 L 472 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms: Right arm pulling back, Left arm holding curved bow -->
      <path d="M 376 410 C 324 430 302 470 318 496 C 330 512 356 508 370 486 C 384 466 396 446 412 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 506 410 C 558 412 608 422 642 440 C 658 448 652 478 628 476 C 588 470 546 456 502 444 Z" fill="#ffffff" ${LINE}/>

      <!-- Puffed medieval shoulder sleeves -->
      <circle cx="372" cy="410" r="40" fill="#ffffff" ${LINE}/>
      <circle cx="512" cy="410" r="40" fill="#ffffff" ${LINE}/>

      <!-- Bodice & wide Celtic belt -->
      <path d="M 378 394 C 402 380 482 380 506 394 L 510 498 C 470 512 414 512 374 498 Z" fill="#ffffff" ${LINE}/>
      <rect x="372" y="470" width="140" height="36" rx="12" fill="#ffffff" ${LINE}/>
      <circle cx="442" cy="488" r="20" fill="#ffffff" ${THIN}/>

      <!-- Curved Wooden Bow & Feathered Arrow! -->
      <g>
        <!-- Bowstring -->
        <path d="M 608 264 L 538 446 L 614 604" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
        <!-- Curved wooden bow arc -->
        <path d="M 596 256 C 682 318 692 544 602 612 L 622 618 C 718 546 708 310 616 248 Z" fill="#ffffff" ${LINE}/>
        <!-- Arrow shaft -->
        <rect x="526" y="438" width="182" height="14" rx="7" fill="#ffffff" ${THIN}/>
        <!-- Arrowhead -->
        <path d="M 702 426 L 746 445 L 702 464 Z" fill="#ffffff" ${THIN}/>
        <!-- Arrow fletching feathers -->
        <path d="M 516 424 L 552 438 L 516 445 Z" fill="#ffffff" ${THIN}/>
        <path d="M 516 466 L 552 452 L 516 445 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Neck & Head -->
      <rect x="420" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="442" cy="260" r="96" fill="#ffffff" ${LINE}/>

      <!-- Bouncy curly bangs -->
      <path d="M 346 252 C 344 190 390 156 436 162 C 424 198 394 230 346 252 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 252 C 540 190 494 156 448 162 C 460 198 490 230 538 252 Z" fill="#ffffff" ${LINE}/>
      <circle cx="442" cy="176" r="24" fill="#ffffff" ${LINE}/>

      <!-- Rosy cheeks & spirited grin -->
      <ellipse cx="384" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="500" cy="290" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="404" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="399" cy="256" r="4.5" fill="#ffffff"/>
      <ellipse cx="480" cy="262" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="475" cy="256" r="4.5" fill="#ffffff"/>
      <path d="M 418 306 Q 442 328 468 302" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 15. Forest Pocahontas
  {
    id: 'dp-pocahontas',
    theme: 'princesses',
    title: 'Forest Pocahontas',
    emoji: '🍃',
    accent: '#ffe2c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Swirling autumn leaves dancing on the breeze -->
      <path d="M 134 150 C 166 112 222 118 232 154 C 194 186 154 184 134 150 Z" fill="#ffffff" ${THIN}/>
      <path d="M 100 326 C 140 296 196 310 202 350 C 162 376 118 366 100 326 Z" fill="#ffffff" ${THIN}/>
      <path d="M 796 134 C 836 108 886 128 886 168 C 846 190 806 174 796 134 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 310 C 884 282 932 298 934 336 C 896 358 858 346 848 310 Z" fill="#ffffff" ${THIN}/>
      <path d="M 218 518 C 254 494 298 512 298 548 C 262 568 226 554 218 518 Z" fill="#ffffff" ${THIN}/>

      <!-- Forest ridge ground -->
      <path d="M -10 704 Q 260 668 500 702 Q 760 734 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute chubby Raccoon friend sitting on the right! -->
      <g>
        <!-- Striped bushy tail -->
        <path d="M 852 666 C 918 656 958 602 934 552 C 916 516 864 532 858 584 C 854 614 846 642 838 666 Z" fill="#ffffff" ${LINE}/>
        <path d="M 862 590 Q 902 586 936 602" fill="none" ${THIN}/>
        <path d="M 852 630 Q 892 628 920 644" fill="none" ${THIN}/>
        <!-- Raccoon body -->
        <ellipse cx="806" cy="654" rx="56" ry="62" fill="#ffffff" ${LINE}/>
        <ellipse cx="806" cy="666" rx="34" ry="40" fill="#ffffff" ${THIN}/>
        <!-- Raccoon ears & head -->
        <circle cx="764" cy="542" r="22" fill="#ffffff" ${LINE}/>
        <circle cx="848" cy="542" r="22" fill="#ffffff" ${LINE}/>
        <ellipse cx="806" cy="576" rx="58" ry="46" fill="#ffffff" ${LINE}/>
        <!-- Raccoon eye masks -->
        <ellipse cx="780" cy="574" rx="22" ry="16" fill="#ffffff" ${THIN}/>
        <ellipse cx="832" cy="574" rx="22" ry="16" fill="#ffffff" ${THIN}/>
        <circle cx="782" cy="574" r="7" fill="#2b2236"/>
        <circle cx="830" cy="574" r="7" fill="#2b2236"/>
        <!-- Nose & smile -->
        <ellipse cx="806" cy="594" rx="9" ry="7" fill="#2b2236"/>
        <path d="M 792 608 Q 806 618 820 608" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      </g>

      <!-- Dramatic wind-swept flowing hair streaming smoothly to the left! -->
      <path d="M 594 218 C 544 150 424 152 364 218 C 304 282 204 304 114 390 C 176 436 254 444 334 424 C 282 470 264 522 308 552 C 378 556 544 516 594 466 C 640 398 636 276 594 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Legs & moccasin boots -->
      <rect x="442" y="652" width="44" height="72" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="518" y="652" width="44" height="72" rx="18" fill="#ffffff" ${LINE}/>

      <!-- Graceful outstretched arms -->
      <path d="M 432 404 C 376 420 330 452 326 482 C 324 502 354 508 370 488 C 388 468 412 448 446 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 568 404 C 624 414 676 436 694 462 C 706 480 682 502 662 488 C 636 470 606 450 564 438 Z" fill="#ffffff" ${LINE}/>

      <!-- One-shoulder fringed dress -->
      <path d="M 434 396 C 464 388 526 376 566 392 L 598 656 C 538 672 462 672 402 656 Z" fill="#ffffff" ${LINE}/>
      <!-- Chunky fringe tabs along hem -->
      <path d="M 402 650 L 400 688 C 414 694 426 694 438 688 L 440 656 L 442 690 C 456 696 468 696 480 690 L 482 660 L 484 692 C 498 698 512 698 524 692 L 526 660 L 528 690 C 542 696 554 696 566 690 L 568 656 L 570 688 C 584 694 596 694 602 686 L 598 650 Z" fill="#ffffff" ${LINE}/>
      <!-- Diagonal one-shoulder trim band -->
      <path d="M 432 426 L 566 392 L 568 416 L 430 450 Z" fill="#ffffff" ${THIN}/>
      <!-- Waist sash -->
      <path d="M 420 492 Q 500 512 580 492 L 584 522 Q 500 542 416 522 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & iconic turquoise-style pendant necklace with feather charm -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <path d="M 464 378 Q 500 412 536 378" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <rect x="484" y="388" width="32" height="24" rx="8" fill="#ffffff" ${THIN}/>
      <path d="M 500 412 C 488 430 492 454 500 462 C 508 454 512 430 500 412 Z" fill="#ffffff" ${THIN}/>

      <!-- Head -->
      <circle cx="500" cy="256" r="98" fill="#ffffff" ${LINE}/>

      <!-- Wind-swept parted bangs -->
      <path d="M 402 256 C 406 178 470 152 512 156 C 492 204 454 238 402 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 256 C 594 178 534 152 494 156 C 512 204 550 238 598 256 Z" fill="#ffffff" ${LINE}/>

      <!-- Rosy cheeks & serene warm smile -->
      <ellipse cx="440" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="254" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="254" r="4.5" fill="#ffffff"/>
      <path d="M 476 304 Q 500 324 524 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 16. Butterfly Mirabel
  {
    id: 'dp-mirabel',
    theme: 'princesses',
    title: 'Butterfly Mirabel',
    emoji: '🦋',
    accent: '#c8f2e8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluttering magical butterflies around Mirabel -->
      <g>
        <ellipse cx="132" cy="166" rx="44" ry="32" fill="#ffffff" ${LINE}/>
        <ellipse cx="204" cy="166" rx="44" ry="32" fill="#ffffff" ${LINE}/>
        <ellipse cx="140" cy="212" rx="32" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="196" cy="212" rx="32" ry="26" fill="#ffffff" ${LINE}/>
        <rect x="160" y="150" width="16" height="84" rx="8" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="798" cy="156" rx="44" ry="32" fill="#ffffff" ${LINE}/>
        <ellipse cx="870" cy="156" rx="44" ry="32" fill="#ffffff" ${LINE}/>
        <ellipse cx="806" cy="202" rx="32" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="862" cy="202" rx="32" ry="26" fill="#ffffff" ${LINE}/>
        <rect x="826" y="140" width="16" height="84" rx="8" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="146" cy="466" rx="34" ry="24" fill="#ffffff" ${THIN}/>
        <ellipse cx="202" cy="466" rx="34" ry="24" fill="#ffffff" ${THIN}/>
        <ellipse cx="154" cy="500" rx="24" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="194" cy="500" rx="24" ry="20" fill="#ffffff" ${THIN}/>
        <rect x="168" y="454" width="12" height="64" rx="6" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Courtyard floor -->
      <path d="M -10 714 Q 500 688 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy curly bob hair -->
      <path d="M 332 222 C 296 244 290 296 314 330 C 294 366 320 412 364 406 C 392 426 436 420 454 404 L 468 404 C 486 420 530 426 558 406 C 602 412 628 366 608 330 C 632 296 626 244 590 222 C 570 166 516 146 462 156 C 408 146 354 166 332 222 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide swirling tiered embroidered skirt -->
      <path d="M 390 486 C 308 550 248 648 232 744 C 330 770 592 770 690 744 C 674 648 614 550 532 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Bottom scalloped tier band -->
      <path d="M 248 696 Q 306 668 364 698 Q 412 668 462 698 Q 512 668 560 698 Q 618 668 676 696 L 690 744 C 592 770 330 770 232 744 Z" fill="#ffffff" ${LINE}/>
      <!-- Embroidered butterfly & flower motifs on skirt -->
      <g>
        <ellipse cx="442" cy="596" rx="26" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="482" cy="596" rx="26" ry="20" fill="#ffffff" ${THIN}/>
        <rect x="456" y="576" width="12" height="44" rx="6" fill="#ffffff" ${THIN}/>
      </g>
      <circle cx="348" cy="634" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="574" cy="634" r="24" fill="#ffffff" ${THIN}/>

      <!-- Arms (right arm holding the glowing magical candle!) -->
      <path d="M 380 412 C 328 434 300 476 308 504 C 316 522 346 520 358 500 C 370 478 384 456 404 440 Z" fill="#ffffff" ${LINE}/>
      <path d="M 542 412 C 598 432 652 456 692 484 C 708 496 694 524 670 516 C 626 500 578 474 532 444 Z" fill="#ffffff" ${LINE}/>

      <!-- Blouse & wide ruffled embroidered shoulder collar -->
      <path d="M 392 392 C 416 380 506 380 530 392 L 534 496 C 492 512 430 512 388 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 352 414 C 368 380 414 378 461 398 C 508 378 554 380 570 414 C 556 446 526 456 500 442 C 482 462 440 462 422 442 C 396 456 366 446 352 414 Z" fill="#ffffff" ${LINE}/>
      <!-- Waist band -->
      <rect x="386" y="476" width="150" height="30" rx="10" fill="#ffffff" ${LINE}/>

      <!-- Glowing Magical Candle held on the right! -->
      <g>
        <!-- Radiating sparkle halo around flame -->
        <circle cx="766" cy="346" r="56" fill="#ffffff" ${THIN}/>
        <!-- Big teardrop candle flame -->
        <path d="M 766 298 C 794 334 794 376 766 386 C 738 376 738 334 766 298 Z" fill="#ffffff" ${LINE}/>
        <!-- Chunky magical pillar candle -->
        <rect x="734" y="388" width="64" height="122" rx="14" fill="#ffffff" ${LINE}/>
        <!-- Candle drip wax & butterfly emblem -->
        <path d="M 734 416 Q 750 434 766 418 Q 782 436 798 416 L 798 398 C 798 392 792 388 784 388 L 748 388 C 740 388 734 392 734 398 Z" fill="#ffffff" ${THIN}/>
        <rect x="708" y="506" width="116" height="26" rx="12" fill="#ffffff" ${LINE}/>
      </g>

      <!-- Neck & Head -->
      <rect x="440" y="340" width="42" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="461" cy="260" r="96" fill="#ffffff" ${LINE}/>

      <!-- Curly bangs across forehead -->
      <path d="M 366 246 C 368 184 416 156 458 164 C 446 196 416 226 366 246 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 246 C 554 184 506 156 464 164 C 476 196 506 226 556 246 Z" fill="#ffffff" ${LINE}/>

      <!-- Signature big round glasses! -->
      <circle cx="418" cy="264" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="504" cy="264" r="36" fill="#ffffff" ${LINE}/>
      <path d="M 454 264 L 468 264" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>

      <!-- Rosy cheeks, big happy eyes inside glasses & joyful smile -->
      <ellipse cx="386" cy="306" rx="15" ry="10" fill="#ffffff" ${THIN}/>
      <ellipse cx="536" cy="306" rx="15" ry="10" fill="#ffffff" ${THIN}/>
      <ellipse cx="418" cy="264" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="414" cy="258" r="4" fill="#ffffff"/>
      <ellipse cx="504" cy="264" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="500" cy="258" r="4" fill="#ffffff"/>
      <path d="M 436 312 Q 461 334 486 312" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 17. Flower Isabela
  {
    id: 'dp-isabela',
    theme: 'princesses',
    title: 'Flower Isabela',
    emoji: '🌺',
    accent: '#f4d0ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Arching leafy floral vines framing left & right -->
      <path d="M 74 714 C 54 520 76 310 174 146" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <path d="M 926 714 C 946 520 924 310 826 146" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
      <!-- Vine leaves -->
      <path d="M 88 430 C 138 408 168 434 152 466 C 132 480 98 464 88 430 Z" fill="#ffffff" ${THIN}/>
      <path d="M 912 430 C 862 408 832 434 848 466 C 868 480 902 464 912 430 Z" fill="#ffffff" ${THIN}/>
      <path d="M 118 286 C 166 266 196 292 180 322 C 160 336 128 320 118 286 Z" fill="#ffffff" ${THIN}/>
      <path d="M 882 286 C 834 266 804 292 820 322 C 840 336 872 320 882 286 Z" fill="#ffffff" ${THIN}/>

      <!-- Four big lush hibiscus blooms on vines! -->
      <g>
        <circle cx="174" cy="118" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="212" cy="146" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="198" cy="190" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="150" cy="190" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="136" cy="146" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="174" cy="158" r="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="826" cy="118" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="864" cy="146" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="850" cy="190" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="802" cy="190" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="788" cy="146" r="28" fill="#ffffff" ${LINE}/>
        <circle cx="826" cy="158" r="22" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="134" cy="548" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="166" cy="572" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="154" cy="610" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="114" cy="610" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="102" cy="572" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="134" cy="582" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <circle cx="866" cy="548" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="898" cy="572" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="886" cy="610" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="846" cy="610" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="834" cy="572" r="24" fill="#ffffff" ${THIN}/>
        <circle cx="866" cy="582" r="18" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Blooming garden floor -->
      <path d="M -10 714 Q 500 688 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Super long flowing straight-wavy hair -->
      <path d="M 378 224 C 316 286 298 440 326 572 C 378 594 622 594 674 572 C 702 440 684 286 622 224 C 580 160 420 160 378 224 Z" fill="#ffffff" ${LINE}/>
      <!-- Blossoms tucked into her flowing hair -->
      <circle cx="348" cy="364" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="652" cy="364" r="20" fill="#ffffff" ${THIN}/>

      <!-- Graceful outstretched arms -->
      <path d="M 420 404 C 358 418 308 446 294 474 C 284 494 312 512 332 496 C 356 476 388 452 432 438 Z" fill="#ffffff" ${LINE}/>
      <path d="M 580 404 C 642 418 692 446 706 474 C 716 494 688 512 668 496 C 644 476 612 452 568 438 Z" fill="#ffffff" ${LINE}/>

      <!-- Dramatic 3-tiered ruffled floral gown! -->
      <!-- Bottom Tier 3 -->
      <path d="M 332 630 C 304 676 286 716 276 748 C 376 774 624 774 724 748 C 714 716 696 676 668 630 Z" fill="#ffffff" ${LINE}/>
      <!-- Middle Tier 2 -->
      <path d="M 378 552 C 344 596 322 636 312 674 C 398 700 602 700 688 674 C 678 636 656 596 622 552 Z" fill="#ffffff" ${LINE}/>
      <!-- Top Tier 1 -->
      <path d="M 426 486 C 390 526 364 562 356 594 C 424 618 576 618 644 594 C 636 562 610 526 574 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Floral blooms decorating the tiers -->
      <circle cx="436" cy="562" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="564" cy="562" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="500" cy="648" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="386" cy="716" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="614" cy="716" r="20" fill="#ffffff" ${THIN}/>

      <!-- Bodice & off-shoulder ruffled neckline -->
      <path d="M 432 392 C 456 380 544 380 568 392 L 574 494 C 530 510 470 510 426 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 390 412 C 406 380 452 378 500 398 C 548 378 594 380 610 412 C 594 446 550 452 500 436 C 450 452 406 446 390 412 Z" fill="#ffffff" ${LINE}/>
      <!-- Waist flower accent -->
      <circle cx="500" cy="488" r="22" fill="#ffffff" ${THIN}/>

      <!-- Neck & Head -->
      <rect x="478" y="340" width="44" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="256" r="98" fill="#ffffff" ${LINE}/>

      <!-- Smooth parted bangs -->
      <path d="M 402 256 C 406 178 470 152 508 156 C 492 204 454 238 402 256 Z" fill="#ffffff" ${LINE}/>
      <path d="M 598 256 C 594 178 534 152 496 156 C 512 204 550 238 598 256 Z" fill="#ffffff" ${LINE}/>

      <!-- Crown flower blossom on side of head -->
      <circle cx="566" cy="160" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="592" cy="184" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="574" cy="216" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="542" cy="204" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="568" cy="190" r="16" fill="#ffffff" ${THIN}/>

      <!-- Rosy cheeks & dreamy joyful face -->
      <ellipse cx="440" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="560" cy="288" rx="17" ry="11" fill="#ffffff" ${THIN}/>
      <ellipse cx="460" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="455" cy="254" r="4.5" fill="#ffffff"/>
      <ellipse cx="540" cy="260" rx="13" ry="16" fill="#2b2236"/>
      <circle cx="535" cy="254" r="4.5" fill="#ffffff"/>
      <path d="M 476 304 Q 500 326 524 304" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 18. Dragon Gem Raya
  {
    id: 'dp-raya',
    theme: 'princesses',
    title: 'Dragon Gem Raya',
    emoji: '💎',
    accent: '#ffe4b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Stylized swirling sky clouds -->
      <path d="M 86 242 C 62 242 54 206 82 194 C 80 162 122 146 154 164 C 176 140 230 150 234 184 C 262 188 272 224 246 240 C 234 246 106 246 86 242 Z" fill="#ffffff" ${LINE}/>
      <path d="M 744 214 C 722 214 714 182 740 170 C 738 140 776 124 806 142 C 826 120 874 130 878 160 C 904 164 912 198 888 212 C 878 216 764 216 744 214 Z" fill="#ffffff" ${LINE}/>

      <!-- Temple step floor -->
      <path d="M -10 706 Q 500 682 1010 706 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Dramatic flowing adventure cape behind shoulders -->
      <path d="M 382 394 C 304 426 244 510 218 656 C 276 686 350 684 416 662 L 456 490 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 394 C 618 424 674 504 698 648 C 646 676 582 678 524 656 L 484 490 Z" fill="#ffffff" ${LINE}/>

      <!-- Long straight flowing hair under hat -->
      <path d="M 366 238 C 326 294 316 402 346 472 L 580 472 C 610 402 600 294 560 238 Z" fill="#ffffff" ${LINE}/>

      <!-- Adventure tapered pants & tall boots -->
      <path d="M 402 520 L 386 636 L 452 636 L 464 564 L 476 636 L 542 636 L 526 520 Z" fill="#ffffff" ${LINE}/>
      <!-- Tall warrior boots -->
      <path d="M 384 624 L 452 624 L 454 730 C 454 744 436 752 410 752 L 382 752 C 366 752 362 738 368 724 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 624 L 544 624 L 560 724 C 566 738 562 752 546 752 L 518 752 C 492 752 474 744 474 730 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms: left poised, right raised holding the glowing Dragon Gem! -->
      <path d="M 392 406 C 338 432 312 476 322 504 C 330 524 360 520 372 500 C 386 478 400 454 420 438 Z" fill="#ffffff" ${LINE}/>
      <path d="M 534 406 C 594 400 658 386 704 374 C 724 368 734 398 712 412 C 664 436 598 446 534 446 Z" fill="#ffffff" ${LINE}/>

      <!-- Belted tunic vest & waist sash -->
      <path d="M 398 394 C 424 382 502 382 528 394 L 532 524 C 492 538 434 538 394 524 Z" fill="#ffffff" ${LINE}/>
      <!-- Shoulder cape collar -->
      <path d="M 378 384 Q 463 426 548 384 L 558 424 Q 463 466 368 424 Z" fill="#ffffff" ${LINE}/>
      <!-- Wide decorative warrior belt & buckle -->
      <rect x="392" y="484" width="142" height="40" rx="12" fill="#ffffff" ${LINE}/>
      <path d="M 463 480 L 484 504 L 463 528 L 442 504 Z" fill="#ffffff" ${THIN}/>

      <!-- Glowing Faceted Dragon Gem held on right! -->
      <g>
        <!-- Glow sparkles around gem -->
        <path d="M 792 240 L 802 264 L 826 274 L 802 284 L 792 308 L 782 284 L 758 274 L 782 264 Z" fill="#ffffff" ${THIN}/>
        <path d="M 886 350 L 896 370 L 916 380 L 896 390 L 886 410 L 876 390 L 856 380 L 876 370 Z" fill="#ffffff" ${THIN}/>
        <!-- Outer faceted dragon gem hexagon/diamond -->
        <path d="M 784 316 L 842 356 L 842 424 L 784 464 L 726 424 L 726 356 Z" fill="#ffffff" ${LINE}/>
        <!-- Inner glowing core -->
        <path d="M 784 348 L 816 390 L 784 432 L 752 390 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Neck & Head -->
      <rect x="442" y="344" width="42" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <circle cx="463" cy="272" r="92" fill="#ffffff" ${LINE}/>

      <!-- Iconic wide conical woven bamboo hat! -->
      <g>
        <!-- Wide conical hat dome -->
        <path d="M 272 224 Q 463 262 654 224 L 463 72 Z" fill="#ffffff" ${LINE}/>
        <!-- Hat decorative woven brim bands (edge-to-edge) -->
        <path d="M 332 178 Q 463 206 594 178" fill="none" ${THIN}/>
        <path d="M 390 132 Q 463 152 536 132" fill="none" ${THIN}/>
        <!-- Hat top finial tip -->
        <circle cx="463" cy="74" r="14" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Rosy cheeks & confident face -->
      <ellipse cx="408" cy="304" rx="16" ry="10" fill="#ffffff" ${THIN}/>
      <ellipse cx="518" cy="304" rx="16" ry="10" fill="#ffffff" ${THIN}/>
      <ellipse cx="426" cy="278" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="422" cy="272" r="4" fill="#ffffff"/>
      <ellipse cx="500" cy="278" rx="12" ry="15" fill="#2b2236"/>
      <circle cx="496" cy="272" r="4" fill="#ffffff"/>
      <path d="M 442 320 Q 463 338 486 318" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 19. Sparkle Ice Palace
  {
    id: 'dp-ice-palace',
    theme: 'princesses',
    title: 'Sparkle Ice Palace',
    emoji: '🏰',
    accent: '#cceeff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Winter sky stars & geometric snowflakes -->
      <path d="M 156 122 L 170 156 L 206 162 L 178 186 L 186 222 L 156 202 L 126 222 L 134 186 L 106 162 L 142 156 Z" fill="#ffffff" ${THIN}/>
      <path d="M 844 122 L 858 156 L 894 162 L 866 186 L 874 222 L 844 202 L 814 222 L 822 186 L 794 162 L 830 156 Z" fill="#ffffff" ${THIN}/>
      <path d="M 276 82 L 288 108 L 314 120 L 288 132 L 276 158 L 264 132 L 238 120 L 264 108 Z" fill="#ffffff" ${THIN}/>
      <path d="M 724 82 L 736 108 L 762 120 L 736 132 L 724 158 L 712 132 L 686 120 L 712 108 Z" fill="#ffffff" ${THIN}/>

      <!-- Snowy icy mountain peaks on left & right -->
      <path d="M -10 704 L 136 476 L 266 704 Z" fill="#ffffff" ${LINE}/>
      <path d="M 1010 704 L 864 476 L 734 704 Z" fill="#ffffff" ${LINE}/>

      <!-- Snowy mountain ground -->
      <path d="M -10 684 Q 240 648 500 676 Q 760 704 1010 668 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Outer jagged crystal turrets (left & right) -->
      <path d="M 192 676 L 208 424 L 286 424 L 302 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 188 426 L 247 268 L 306 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 247 476 L 268 518 L 247 560 L 226 518 Z" fill="#ffffff" ${THIN}/>

      <path d="M 698 676 L 714 424 L 792 424 L 808 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 694 426 L 753 268 L 812 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 753 476 L 774 518 L 753 560 L 732 518 Z" fill="#ffffff" ${THIN}/>

      <!-- Inner flanking crystal towers -->
      <path d="M 294 676 L 314 342 L 414 342 L 428 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 296 344 L 364 162 L 432 344 Z" fill="#ffffff" ${LINE}/>
      <path d="M 364 398 L 390 448 L 364 498 L 338 448 Z" fill="#ffffff" ${THIN}/>

      <path d="M 572 676 L 586 342 L 686 342 L 706 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 568 344 L 636 162 L 704 344 Z" fill="#ffffff" ${LINE}/>
      <path d="M 636 398 L 662 448 L 636 498 L 610 448 Z" fill="#ffffff" ${THIN}/>

      <!-- Soaring central faceted diamond spire & main palace hall -->
      <path d="M 398 676 L 416 280 L 584 280 L 602 676 Z" fill="#ffffff" ${LINE}/>
      <!-- Tall pointed central diamond spire -->
      <path d="M 402 282 L 500 72 L 598 282 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 72 L 500 282" fill="none" ${THIN}/>
      <!-- Crown snowflake finial atop central spire -->
      <path d="M 500 44 L 512 68 L 536 78 L 512 88 L 500 112 L 488 88 L 464 78 L 488 68 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant crystalline rosette/snowflake window above grand doorway -->
      <circle cx="500" cy="382" r="56" fill="#ffffff" ${LINE}/>
      <path d="M 500 338 L 514 368 L 544 382 L 514 396 L 500 426 L 486 396 L 456 382 L 486 368 Z" fill="#ffffff" ${THIN}/>

      <!-- Grand pointed snowflake archway & double ice doors -->
      <path d="M 426 676 L 426 534 Q 500 452 574 534 L 574 676 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 492 L 500 676" fill="none" ${LINE}/>
      <path d="M 464 560 L 480 588 L 464 616 L 448 588 Z" fill="#ffffff" ${THIN}/>
      <path d="M 536 560 L 552 588 L 536 616 L 520 588 Z" fill="#ffffff" ${THIN}/>

      <!-- Sparkling tiered crystal staircase leading up to doors -->
      <path d="M 418 676 L 582 676 L 622 710 L 378 710 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 710 L 622 710 L 664 744 L 336 744 Z" fill="#ffffff" ${LINE}/>
      <path d="M 336 744 L 664 744 L 708 778 L 292 778 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 20. Royal Slipper & Tiara
  {
    id: 'dp-magic-slipper',
    theme: 'princesses',
    title: 'Royal Slipper & Tiara',
    emoji: '👑',
    accent: '#ffe8f6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating hearts, stars & 4-point sparkles -->
      <path d="M 122 184 C 122 154 162 146 174 174 C 186 146 226 154 226 184 C 226 220 174 256 174 256 C 174 256 122 220 122 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 774 184 C 774 154 814 146 826 174 C 838 146 878 154 878 184 C 878 220 826 256 826 256 C 826 256 774 220 774 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 148 394 L 164 430 L 200 446 L 164 462 L 148 498 L 132 462 L 96 446 L 132 430 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 394 L 868 430 L 904 446 L 868 462 L 852 498 L 836 462 L 800 446 L 836 430 Z" fill="#ffffff" ${THIN}/>
      <path d="M 272 96 L 282 120 L 306 130 L 282 140 L 272 164 L 262 140 L 238 130 L 262 120 Z" fill="#ffffff" ${THIN}/>
      <path d="M 728 96 L 738 120 L 762 130 L 738 140 L 728 164 L 718 140 L 694 130 L 718 120 Z" fill="#ffffff" ${THIN}/>

      <!-- Royal stage table surface -->
      <path d="M -10 704 Q 500 676 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Jeweled Royal Tiara hovering above the slipper! -->
      <g>
        <!-- Main 5-peak tiara silhouette -->
        <path d="M 326 274 L 298 166 L 378 214 L 424 128 L 466 196 L 500 88 L 534 196 L 576 128 L 622 214 L 702 166 L 674 274 Q 500 306 326 274 Z" fill="#ffffff" ${LINE}/>
        <!-- Tiara base band -->
        <path d="M 326 248 Q 500 278 674 248 L 674 276 Q 500 306 326 276 Z" fill="#ffffff" ${LINE}/>
        <!-- Center heart jewel -->
        <path d="M 472 204 C 472 184 496 180 500 196 C 504 180 528 184 528 204 C 528 228 500 246 500 246 C 500 246 472 228 472 204 Z" fill="#ffffff" ${THIN}/>
        <!-- Side oval jewels & pearl tips -->
        <ellipse cx="418" cy="222" rx="16" ry="22" fill="#ffffff" ${THIN}/>
        <ellipse cx="582" cy="222" rx="16" ry="22" fill="#ffffff" ${THIN}/>
        <circle cx="500" cy="84" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="424" cy="126" r="13" fill="#ffffff" ${THIN}/>
        <circle cx="576" cy="126" r="13" fill="#ffffff" ${THIN}/>
        <circle cx="298" cy="164" r="12" fill="#ffffff" ${THIN}/>
        <circle cx="702" cy="164" r="12" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Tufted Velvet Royal Cushion with 4 big corner tassels! -->
      <g>
        <!-- Left & right corner tassels -->
        <path d="M 196 574 C 148 566 124 606 144 636 C 160 658 192 644 206 620 Z" fill="#ffffff" ${LINE}/>
        <path d="M 804 574 C 852 566 876 606 856 636 C 840 658 808 644 794 620 Z" fill="#ffffff" ${LINE}/>
        <path d="M 218 688 L 166 742 L 208 762 L 254 712 Z" fill="#ffffff" ${LINE}/>
        <path d="M 782 688 L 834 742 L 792 762 L 746 712 Z" fill="#ffffff" ${LINE}/>
        <!-- Main plump velvet cushion -->
        <path d="M 218 552 Q 500 518 782 552 C 824 584 824 676 782 712 Q 500 752 218 712 C 176 676 176 584 218 552 Z" fill="#ffffff" ${LINE}/>
        <!-- Decorative piping cord trim around front -->
        <path d="M 212 632 Q 500 668 788 632" fill="none" ${LINE}/>
        <!-- Tufted button rosettes on front of cushion -->
        <circle cx="348" cy="686" r="18" fill="#ffffff" ${THIN}/>
        <circle cx="500" cy="696" r="20" fill="#ffffff" ${THIN}/>
        <circle cx="652" cy="686" r="18" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Fancy Heeled Glass Slipper resting on the cushion! -->
      <g>
        <!-- Curved crystal heel -->
        <path d="M 326 456 C 334 504 334 544 326 576 L 372 576 C 368 538 378 502 396 476 Z" fill="#ffffff" ${LINE}/>
        <!-- Main arched glass slipper body -->
        <path d="M 308 376 C 344 416 402 478 492 504 C 556 522 628 504 674 522 C 708 536 706 578 656 586 C 594 596 516 588 456 544 C 402 504 358 470 326 456 C 304 446 294 402 308 376 Z" fill="#ffffff" ${LINE}/>
        <!-- Inner crystal lining opening -->
        <path d="M 326 392 C 366 440 434 494 526 516 C 562 524 594 522 612 514 C 554 498 486 474 432 436 C 388 406 352 384 326 392 Z" fill="#ffffff" ${THIN}/>
        <!-- Sparkling glass facet lines -->
        <path d="M 442 520 L 494 558" fill="none" ${THIN}/>
        <path d="M 526 534 L 568 584" fill="none" ${THIN}/>
        <!-- Big heart crystal brooch on slipper toe! -->
        <path d="M 594 486 C 594 462 626 458 632 478 C 638 458 670 462 670 486 C 670 516 632 540 632 540 C 632 540 594 516 594 486 Z" fill="#ffffff" ${LINE}/>
      </g>
    </svg>`
  }
];
