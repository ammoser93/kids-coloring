// Disney Princesses theme coloring pages (20 original hand-crafted 1000x800 SVGs)
// Graceful Disney storybook proportions, crisp closed shapes, and painter-order occlusion for leak-free flood-fill coloring

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';
const FINE = 'stroke="#2b2236" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';

// Reusable crisp closed decorative primitives
function star4(cx, cy, r, inner = 0.36, style = THIN) {
  const ir = r * inner;
  return `<path d="M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z" fill="#ffffff" ${style}/>`;
}

function star5(cx, cy, r, style = THIN) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + i * 36) * Math.PI / 180;
    const rad = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<path d="M ${pts.join(' L ')} Z" fill="#ffffff" ${style}/>`;
}

function heart(cx, cy, s, style = THIN) {
  const w = s, h = s * 0.9;
  return `<path d="M ${cx} ${(cy + h * 0.65).toFixed(1)} C ${(cx - w * 1.15).toFixed(1)} ${(cy + h * 0.05).toFixed(1)} ${(cx - w * 1.05).toFixed(1)} ${(cy - h * 0.85).toFixed(1)} ${cx} ${(cy - h * 0.25).toFixed(1)} C ${(cx + w * 1.05).toFixed(1)} ${(cy - h * 0.85).toFixed(1)} ${(cx + w * 1.15).toFixed(1)} ${(cy + h * 0.05).toFixed(1)} ${cx} ${(cy + h * 0.65).toFixed(1)} Z" fill="#ffffff" ${style}/>`;
}

function snowflake(cx, cy, r, style = THIN) {
  // 6-pointed bold closed crystalline snowflake with center jewel
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = (-90 + i * 30) * Math.PI / 180;
    const rad = i % 2 === 0 ? r : r * 0.46;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  const innerR = (r * 0.24).toFixed(1);
  return `<g><path d="M ${pts.join(' L ')} Z" fill="#ffffff" ${style}/><circle cx="${cx}" cy="${cy}" r="${innerR}" fill="#ffffff" ${FINE}/></g>`;
}

function blossom(cx, cy, r, style = THIN) {
  let out = '<g>';
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * Math.PI / 180;
    const px = (cx + Math.cos(a) * r * 0.62).toFixed(1);
    const py = (cy + Math.sin(a) * r * 0.62).toFixed(1);
    out += `<circle cx="${px}" cy="${py}" r="${(r * 0.46).toFixed(1)}" fill="#ffffff" ${style}/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.34).toFixed(1)}" fill="#ffffff" ${style}/></g>`;
  return out;
}

// Expressive Disney-storybook eye (individualized per princess via width, height, lash wing, gaze, and brow arch)
function eye(cx, cy, side, { rx = 17, ry = 19, gx = 0, gy = 1, wing = 12, browDy = -26, browArch = 10, tilt = 0 } = {}) {
  const s = side; // -1 left eye, +1 right eye
  const ix = cx + gx;
  const iy = cy + gy;
  const irx = rx * 0.62;
  const iry = ry * 0.76;
  const lx1 = cx - s * (rx + 2);
  const ly1 = cy + 2;
  const lx2 = cx + s * (rx + wing);
  const ly2 = cy - 4 - tilt;
  const lcx = cx + s * (rx * 0.15);
  const lcy = cy - ry - 7;
  // Secondary winged lash
  const w1x = cx + s * (rx + wing * 0.65);
  const w1y = cy - 1 - tilt;
  const w2x = cx + s * (rx + wing * 1.15);
  const w2y = cy - 11 - tilt;
  // Eyebrow
  const bx1 = cx - s * (rx * 0.95);
  const by1 = cy + browDy + 4;
  const bcx = cx + s * (rx * 0.1);
  const bcy = cy + browDy - browArch;
  const bx2 = cx + s * (rx * 1.15);
  const by2 = cy + browDy + 3 - tilt * 0.5;
  return `<g>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff" stroke="#2b2236" stroke-width="5"/>
    <ellipse cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" rx="${irx.toFixed(1)}" ry="${iry.toFixed(1)}" fill="#2b2236"/>
    <circle cx="${(ix - irx * 0.34).toFixed(1)}" cy="${(iy - iry * 0.36).toFixed(1)}" r="${Math.max(3.6, rx * 0.27).toFixed(1)}" fill="#ffffff"/>
    <circle cx="${(ix + irx * 0.32).toFixed(1)}" cy="${(iy + iry * 0.32).toFixed(1)}" r="${Math.max(2.1, rx * 0.13).toFixed(1)}" fill="#ffffff"/>
    <path d="M ${lx1.toFixed(1)} ${ly1.toFixed(1)} Q ${lcx.toFixed(1)} ${lcy.toFixed(1)} ${lx2.toFixed(1)} ${ly2.toFixed(1)}" fill="none" stroke="#2b2236" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M ${w1x.toFixed(1)} ${w1y.toFixed(1)} L ${w2x.toFixed(1)} ${w2y.toFixed(1)}" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M ${bx1.toFixed(1)} ${by1.toFixed(1)} Q ${bcx.toFixed(1)} ${bcy.toFixed(1)} ${bx2.toFixed(1)} ${by2.toFixed(1)}" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>
  </g>`;
}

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

      <!-- Snowy mountain horizon & icy floor -->
      <path d="M -10 680 L 125 570 L 235 660 L 765 655 L 885 555 L 1010 675 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 725 Q 250 695 500 718 Q 760 740 1010 704 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Giant crystal snowflake cast by Elsa's magic -->
      ${snowflake(820, 215, 108, LINE)}
      ${snowflake(152, 182, 68, THIN)}
      ${star4(695, 130, 32, 0.32, THIN)}
      ${star4(895, 390, 36, 0.32, THIN)}
      ${star4(130, 440, 34, 0.32, THIN)}

      <!-- Sweeping translucent-style ice snowflake cape billowing dramatically behind -->
      <path d="M 382 365 C 285 395 190 485 138 668 C 195 708 278 712 362 686 L 424 475 Z" fill="#ffffff" ${LINE}/>
      <path d="M 518 365 C 618 395 708 492 758 668 C 702 706 626 710 546 686 L 484 475 Z" fill="#ffffff" ${LINE}/>
      ${star4(248, 575, 42, 0.34, THIN)}
      ${star4(648, 575, 42, 0.34, THIN)}
      <path d="M 295 478 L 315 505 L 295 532 L 275 505 Z" fill="#ffffff" ${FINE}/>
      <path d="M 605 478 L 625 505 L 605 532 L 585 505 Z" fill="#ffffff" ${FINE}/>

      <!-- Sweeping back hair volume -->
      <path d="M 362 178 C 330 220 332 296 364 342 L 534 342 C 566 296 568 214 532 168 C 492 104 398 112 362 178 Z" fill="#ffffff" ${LINE}/>

      <!-- Swirling magic ice ribbon from raised hand to giant snowflake -->
      <path d="M 664 342 C 702 318 732 296 762 288 C 736 322 706 346 672 366 Z" fill="#ffffff" ${THIN}/>
      ${star4(722, 348, 22, 0.32, FINE)}

      <!-- Left poised arm & Right raised casting arm -->
      <path d="M 384 374 C 334 406 298 462 308 506 C 314 526 342 522 350 498 C 362 462 384 432 410 412 Z" fill="#ffffff" ${LINE}/>
      <path d="M 516 374 C 570 374 618 358 654 328 C 674 312 694 332 678 354 C 646 394 584 416 516 418 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek flowing Ice Gown Skirt -->
      <path d="M 402 476 C 350 546 306 644 282 752 C 378 776 528 776 626 752 C 600 644 554 546 502 476 Z" fill="#ffffff" ${LINE}/>
      <!-- Shimmering central crystal panel -->
      <path d="M 432 486 L 376 762 C 425 772 478 772 528 762 L 474 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Crystalline diamond motifs down skirt -->
      <path d="M 452 544 L 476 588 L 452 632 L 428 588 Z" fill="#ffffff" ${THIN}/>
      <path d="M 452 652 L 480 698 L 452 744 L 424 698 Z" fill="#ffffff" ${THIN}/>

      <!-- Sheer upper neckline & Sweetheart Ice Bodice -->
      <path d="M 392 366 C 422 352 482 352 512 366 L 504 484 C 470 498 434 498 400 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 396 406 Q 424 382 452 414 Q 480 382 508 406 L 504 484 Q 452 504 400 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 452 424 L 470 452 L 452 480 L 434 452 Z" fill="#ffffff" ${FINE}/>

      <!-- Sculpted Neck & Graceful Heart-Oval Face -->
      <path d="M 434 298 L 432 356 Q 452 370 472 356 L 470 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 214 C 376 154 410 128 452 128 C 494 128 528 154 526 214 C 524 268 486 310 452 312 C 418 310 380 268 378 214 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Swept-Back Voluminous Platinum Coiffure -->
      <path d="M 376 214 C 362 138 416 78 492 94 C 538 104 556 156 544 214 C 514 176 474 156 426 164 C 406 184 392 200 376 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 408 112 Q 466 118 518 156" fill="none" ${FINE}/>
      ${snowflake(524, 126, 26, FINE)}

      <!-- Thick Continuous Woven Braid Draped Over Left Shoulder -->
      <path d="M 374 282 C 344 304 342 352 372 368 C 398 380 416 350 408 320 C 402 298 390 286 374 282 Z" fill="#ffffff" ${LINE}/>
      <path d="M 360 350 C 330 378 332 426 364 440 C 392 452 412 420 402 388 C 394 366 378 354 360 350 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 422 C 330 452 336 500 368 514 C 396 524 414 492 404 460 C 394 438 378 426 358 422 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 494 C 342 526 350 572 382 582 C 406 590 422 560 410 530 C 400 508 384 498 366 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 566 C 360 594 368 634 394 640 C 414 644 424 618 414 594 C 406 576 392 568 378 566 Z" fill="#ffffff" ${LINE}/>
      <path d="M 388 634 C 378 666 394 692 414 684 C 428 676 422 650 412 634 Z" fill="#ffffff" ${LINE}/>
      <!-- Woven braid crease lines & tiny snowflake hair pins -->
      <path d="M 362 326 L 398 350 M 352 398 L 392 420 M 354 470 L 392 492 M 364 542 L 400 562" fill="none" ${FINE}/>
      <circle cx="378" cy="404" r="13" fill="#ffffff" ${FINE}/>
      <circle cx="384" cy="548" r="12" fill="#ffffff" ${FINE}/>

      <!-- Regal Expressive Face -->
      ${eye(420, 224, -1, { rx: 16, ry: 17, gx: 2, gy: 0, wing: 14, browDy: -25, browArch: 12, tilt: 3 })}
      ${eye(486, 224, 1, { rx: 16, ry: 17, gx: 2, gy: 0, wing: 14, browDy: -25, browArch: 12, tilt: 3 })}
      <path d="M 450 248 Q 456 258 448 262" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 432 278 Q 452 292 474 276" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Rolling Arendelle hills & Scandinavian blossoms -->
      <path d="M -10 704 Q 260 662 500 694 Q 740 726 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      ${heart(165, 180, 44, LINE)}
      ${heart(835, 180, 44, LINE)}
      ${star4(250, 115, 24, 0.34, FINE)}
      ${star4(750, 115, 24, 0.34, FINE)}

      <!-- Left & Right blooming Scandinavian flower stems -->
      <g>
        <path d="M 138 712 C 134 656 144 612 146 574" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
        <path d="M 140 666 C 98 656 88 622 118 618 C 136 616 144 644 140 666 Z" fill="#ffffff" ${THIN}/>
        <path d="M 142 652 C 184 642 194 608 164 604 C 146 602 138 630 142 652 Z" fill="#ffffff" ${THIN}/>
        ${blossom(146, 545, 52, THIN)}
      </g>
      <g>
        <path d="M 862 712 C 866 656 856 612 854 574" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
        <path d="M 860 666 C 902 656 912 622 882 618 C 864 616 856 644 860 666 Z" fill="#ffffff" ${THIN}/>
        <path d="M 858 652 C 816 642 806 608 836 604 C 854 602 862 630 858 652 Z" fill="#ffffff" ${THIN}/>
        ${blossom(854, 545, 52, THIN)}
      </g>

      <!-- Back hair -->
      <path d="M 412 174 C 380 214 382 292 414 336 L 586 336 C 618 292 620 214 588 174 C 552 114 448 114 412 174 Z" fill="#ffffff" ${LINE}/>

      <!-- Pleated Nordic Folk Skirt -->
      <path d="M 442 478 C 368 548 312 642 294 748 C 392 774 608 774 706 748 C 688 642 632 548 558 478 Z" fill="#ffffff" ${LINE}/>
      <!-- Pleated front panels -->
      <path d="M 468 486 L 392 758 C 426 764 456 766 482 766 L 490 488 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 486 L 608 758 C 574 764 544 766 518 766 L 510 488 Z" fill="#ffffff" ${LINE}/>
      <!-- Scandinavian Rosemaling Tulip Motifs along hem -->
      <path d="M 476 668 C 464 640 488 616 500 642 C 512 616 536 640 524 668 C 518 688 500 698 500 698 C 500 698 482 688 476 668 Z" fill="#ffffff" ${THIN}/>
      <path d="M 342 674 C 332 648 354 628 364 650 C 374 628 396 648 386 674 C 380 690 364 700 364 700 C 364 700 348 690 342 674 Z" fill="#ffffff" ${THIN}/>
      <path d="M 614 674 C 604 648 626 628 636 650 C 646 628 668 648 658 674 C 652 690 636 700 636 700 C 636 700 620 690 614 674 Z" fill="#ffffff" ${THIN}/>

      <!-- Warm Joyful Arms & Cozy Sleeves -->
      <path d="M 426 392 C 368 422 332 472 342 508 C 348 528 378 524 390 500 C 404 474 422 448 444 432 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 392 C 632 422 668 472 658 508 C 652 528 622 524 610 500 C 596 474 578 448 556 432 Z" fill="#ffffff" ${LINE}/>

      <!-- Fitted Rosemaling Vest Bodice -->
      <path d="M 442 368 C 466 356 534 356 558 368 L 560 484 C 526 502 474 502 440 484 Z" fill="#ffffff" ${LINE}/>
      <!-- Heart/tulip vest motif -->
      <path d="M 480 438 C 472 418 492 406 500 422 C 508 406 528 418 520 438 C 514 456 500 468 500 468 C 500 468 486 456 480 438 Z" fill="#ffffff" ${FINE}/>

      <!-- Fastened Winter Cloak Cape swept open over shoulders -->
      <path d="M 450 356 C 378 360 314 408 282 492 C 338 510 398 502 448 470 L 494 396 Z" fill="#ffffff" ${LINE}/>
      <path d="M 550 356 C 622 360 686 408 718 492 C 662 510 602 502 552 470 L 506 396 Z" fill="#ffffff" ${LINE}/>
      <!-- Cloak pom-pom border dots -->
      <circle cx="316" cy="494" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="356" cy="498" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="396" cy="490" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="684" cy="494" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="644" cy="498" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="604" cy="490" r="12" fill="#ffffff" ${FINE}/>
      <!-- Cloak collar & ornate heart clasp -->
      <path d="M 452 350 Q 500 382 548 350 L 556 382 Q 500 412 444 382 Z" fill="#ffffff" ${LINE}/>
      ${heart(500, 392, 22, FINE)}

      <!-- Iconic Twin Braided Pigtails falling over both shoulders -->
      <g>
        <path d="M 412 326 C 386 346 384 388 410 402 C 432 414 448 386 440 360 C 434 340 424 330 412 326 Z" fill="#ffffff" ${LINE}/>
        <path d="M 398 392 C 372 414 372 456 398 468 C 420 478 436 452 428 426 C 422 406 410 396 398 392 Z" fill="#ffffff" ${LINE}/>
        <path d="M 388 456 C 366 478 368 518 392 528 C 414 536 426 510 418 486 C 412 468 400 460 388 456 Z" fill="#ffffff" ${LINE}/>
        <path d="M 378 524 C 368 558 388 580 408 568 C 418 560 416 538 410 524 Z" fill="#ffffff" ${LINE}/>
        <rect x="374" y="514" width="42" height="16" rx="8" fill="#ffffff" ${FINE}/>
        <path d="M 396 364 L 428 382 M 384 430 L 416 446" fill="none" ${FINE}/>
      </g>
      <g>
        <path d="M 588 326 C 614 346 616 388 590 402 C 568 414 552 386 560 360 C 566 340 576 330 588 326 Z" fill="#ffffff" ${LINE}/>
        <path d="M 602 392 C 628 414 628 456 602 468 C 580 478 564 452 572 426 C 578 406 590 396 602 392 Z" fill="#ffffff" ${LINE}/>
        <path d="M 612 456 C 634 478 632 518 608 528 C 586 536 574 510 582 486 C 588 468 600 460 612 456 Z" fill="#ffffff" ${LINE}/>
        <path d="M 622 524 C 632 558 612 580 592 568 C 582 560 584 538 590 524 Z" fill="#ffffff" ${LINE}/>
        <rect x="584" y="514" width="42" height="16" rx="8" fill="#ffffff" ${FINE}/>
        <path d="M 604 364 L 572 382 M 616 430 L 584 446" fill="none" ${FINE}/>
      </g>

      <!-- Sculpted Neck & Warm Heart-Oval Face -->
      <path d="M 482 298 L 480 356 Q 500 370 520 356 L 518 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 218 C 424 156 458 130 500 130 C 542 130 576 156 574 218 C 572 272 536 312 500 314 C 464 312 428 272 426 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Side-Parted Sweeping Bangs + Signature White Streak -->
      <path d="M 424 220 C 424 148 474 114 522 122 C 502 168 468 202 424 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 576 220 C 578 148 538 114 504 122 C 522 168 548 202 576 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 128 C 548 148 564 176 574 214 C 554 202 536 182 518 154 Z" fill="#ffffff" ${FINE}/>

      <!-- Joyful Expressive Face -->
      ${eye(466, 228, -1, { rx: 17, ry: 19, gx: 0, gy: 1, wing: 11, browDy: -27, browArch: 10, tilt: 1 })}
      ${eye(534, 228, 1, { rx: 17, ry: 19, gx: 0, gy: 1, wing: 11, browDy: -27, browArch: 10, tilt: 1 })}
      <ellipse cx="446" cy="260" rx="13" ry="8" fill="#ffffff" ${FINE}/>
      <ellipse cx="554" cy="260" rx="13" ry="8" fill="#ffffff" ${FINE}/>
      <path d="M 498 248 Q 504 258 496 262" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 476 276 Q 500 288 524 276 C 520 300 480 300 476 276 Z" fill="#ffffff" ${FINE}/>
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

      <!-- Summer sun & fluffy cloud (Olaf loves summer!) -->
      <circle cx="834" cy="138" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 834 60 L 834 76 M 912 138 L 896 138 M 888 84 L 876 96 M 780 84 L 792 96" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 718 228 C 692 228 682 190 710 176 C 708 140 752 122 786 142 C 812 116 868 128 874 164 C 906 170 916 208 890 226 C 878 232 744 232 718 228 Z" fill="#ffffff" ${LINE}/>

      <!-- Falling snowflakes -->
      ${snowflake(164, 178, 76, THIN)}
      ${snowflake(848, 412, 46, THIN)}
      ${star4(150, 418, 34, 0.34, THIN)}
      ${star4(295, 118, 24, 0.34, FINE)}

      <!-- Snowy meadow hill -->
      <path d="M -10 688 Q 260 646 500 676 Q 760 706 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      ${blossom(174, 704, 38, THIN)}
      ${blossom(826, 704, 38, THIN)}

      <!-- Olaf's cute stubby round snow feet -->
      <ellipse cx="430" cy="712" rx="46" ry="28" fill="#ffffff" ${LINE}/>
      <ellipse cx="570" cy="712" rx="46" ry="28" fill="#ffffff" ${LINE}/>

      <!-- Raised forked wooden stick arms -->
      <path d="M 426 446 L 284 366 L 242 308 L 262 296 L 296 344 L 318 292 L 338 302 L 316 356 L 434 424 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 446 L 716 366 L 758 308 L 738 296 L 704 344 L 682 292 L 662 302 L 684 356 L 566 424 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide PEAR-SHAPED bottom snowball (TRUE Olaf silhouette!) -->
      <path d="M 412 512 C 374 548 344 608 352 658 C 362 710 426 724 500 724 C 574 724 638 710 648 658 C 656 608 626 548 588 512 C 554 484 446 484 412 512 Z" fill="#ffffff" ${LINE}/>

      <!-- Distinctly smaller compact middle snowball -->
      <ellipse cx="500" cy="450" rx="84" ry="62" fill="#ffffff" ${LINE}/>

      <!-- 3 chunky irregular coal buttons -->
      <path d="M 484 434 C 492 422 512 424 518 438 C 522 454 508 468 492 464 C 478 460 476 444 484 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 482 542 C 494 530 516 534 522 550 C 526 566 510 580 492 576 C 476 572 474 554 482 542 Z" fill="#ffffff" ${LINE}/>
      <path d="M 482 628 C 494 616 516 620 522 636 C 526 652 510 666 492 662 C 476 658 474 640 482 628 Z" fill="#ffffff" ${LINE}/>

      <!-- 3 quirky twig hairs on top of Olaf's head -->
      <path d="M 484 140 L 454 72 L 472 64 L 496 134 Z" fill="#ffffff" ${LINE}/>
      <path d="M 498 134 L 502 52 L 522 54 L 514 134 Z" fill="#ffffff" ${LINE}/>
      <path d="M 514 140 L 552 80 L 568 92 L 528 148 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall ELONGATED goofy peanut/pear Olaf head -->
      <path d="M 442 224 C 434 166 462 128 500 128 C 538 128 566 166 558 224 C 588 256 602 316 576 356 C 554 390 532 406 500 406 C 468 406 446 390 424 356 C 398 316 412 256 442 224 Z" fill="#ffffff" ${LINE}/>

      <!-- Goofy high-arched eyebrows & bright round eyes -->
      <path d="M 450 174 Q 468 158 486 170" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 514 170 Q 532 158 550 174" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="470" cy="208" rx="19" ry="24" fill="#ffffff" ${THIN}/>
      <circle cx="472" cy="210" r="10" fill="#2b2236"/>
      <circle cx="468" cy="204" r="3.8" fill="#ffffff"/>
      <ellipse cx="530" cy="208" rx="19" ry="24" fill="#ffffff" ${THIN}/>
      <circle cx="528" cy="210" r="10" fill="#2b2236"/>
      <circle cx="524" cy="204" r="3.8" fill="#ffffff"/>

      <!-- Huge wide beaming Olaf grin with SINGLE BIG SQUARE BUCK TOOTH! -->
      <path d="M 426 286 Q 500 318 574 286 C 566 368 434 368 426 286 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 298 L 524 298 L 522 332 Q 500 338 478 332 Z" fill="#ffffff" ${THIN}/>

      <!-- Long pointy carrot nose jutting boldly to the right -->
      <path d="M 494 236 C 546 226 614 238 656 260 C 612 280 546 284 494 274 C 480 268 480 242 494 236 Z" fill="#ffffff" ${LINE}/>
      <path d="M 544 238 Q 538 256 544 274 M 586 244 Q 582 258 586 270" fill="none" ${FINE}/>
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

      <!-- Graceful tropical palm frond connected cleanly to top-left corner stem -->
      <path d="M -10 -10 C 65 20 150 65 235 128" fill="none" stroke="#2b2236" stroke-width="11" stroke-linecap="round"/>
      <path d="M 38 14 C 102 8 164 24 202 58 C 148 64 90 50 38 14 Z" fill="#ffffff" ${THIN}/>
      <path d="M 86 42 C 154 44 218 68 256 108 C 198 112 138 90 86 42 Z" fill="#ffffff" ${THIN}/>
      <path d="M 134 74 C 196 86 248 118 274 160 C 218 156 168 124 134 74 Z" fill="#ffffff" ${THIN}/>
      <path d="M 28 32 C 18 92 38 152 84 188 C 92 136 74 78 28 32 Z" fill="#ffffff" ${THIN}/>
      <path d="M 74 62 C 74 122 102 180 150 212 C 152 158 126 102 74 62 Z" fill="#ffffff" ${THIN}/>

      <!-- Real curling Hawaiian ocean wave on the right -->
      <path d="M 645 702 C 672 536 728 318 824 234 C 892 174 964 218 948 294 C 934 352 868 358 854 316 C 844 286 870 264 892 276 C 858 270 824 304 832 354 C 844 416 922 424 968 374 C 986 354 1002 330 1010 310 L 1010 710 Z" fill="#ffffff" ${LINE}/>
      <path d="M 740 692 C 758 564 794 456 854 412" fill="none" ${THIN}/>
      <circle cx="776" cy="198" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="836" cy="156" r="18" fill="#ffffff" ${THIN}/>
      <circle cx="732" cy="252" r="15" fill="#ffffff" ${FINE}/>

      <!-- Sandy island beach floor -->
      <path d="M -10 692 Q 300 658 615 692 Q 825 714 1010 680 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      ${star5(168, 728, 44, THIN)}

      <!-- Tall carved wooden wayfinder boat oar held on Moana's right -->
      <path d="M 594 714 L 664 256 L 690 260 L 620 718 Z" fill="#ffffff" ${LINE}/>
      <path d="M 650 202 C 662 128 696 86 724 92 C 752 98 754 158 726 226 C 712 260 680 272 660 262 C 646 254 644 230 650 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 702 132 L 718 168 L 694 202 L 678 166 Z" fill="#ffffff" ${FINE}/>

      <!-- Huge lush cascading wild wavy Moana hair -->
      <path d="M 332 184 C 266 224 238 312 266 382 C 242 428 262 496 318 518 C 350 530 390 526 422 518 L 538 518 C 584 522 612 482 602 436 C 626 392 622 318 588 272 C 594 218 560 162 508 142 C 454 114 374 134 332 184 Z" fill="#ffffff" ${LINE}/>
      <!-- Wavy hair flow curves -->
      <path d="M 294 286 C 272 328 292 374 282 418 M 322 346 C 304 394 326 446 314 486 M 574 316 C 590 356 572 400 584 440" fill="none" ${FINE}/>

      <!-- Bare legs & feet on beach -->
      <path d="M 402 652 L 398 724 C 398 738 438 742 442 724 L 444 652 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 652 L 470 724 C 470 738 510 742 514 724 L 510 652 Z" fill="#ffffff" ${LINE}/>

      <!-- Confident Arms (left on hip, right gripping oar) -->
      <path d="M 392 380 C 336 406 308 456 322 492 C 334 516 368 514 396 492 L 394 468 C 368 478 354 474 356 458 C 360 440 380 422 404 412 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 380 C 558 398 604 422 642 426 C 660 428 660 456 638 458 C 596 460 548 438 504 416 Z" fill="#ffffff" ${LINE}/>

      <!-- Layered Woven Wrap Skirt -->
      <path d="M 392 498 C 354 558 340 622 344 676 C 414 696 498 696 568 676 C 572 622 558 558 520 498 Z" fill="#ffffff" ${LINE}/>
      <!-- Fringed hem band -->
      <path d="M 344 646 Q 456 666 568 646 L 568 676 Q 456 696 344 676 Z" fill="#ffffff" ${THIN}/>
      <!-- Scalloped patterned tapa overskirt -->
      <path d="M 392 498 C 368 548 356 594 356 626 C 394 640 426 616 446 596 C 464 624 490 624 508 596 C 528 616 552 636 564 622 C 560 588 544 544 520 498 Z" fill="#ffffff" ${LINE}/>

      <!-- Torso, Bandeau Top & Diagonal Sash -->
      <path d="M 404 366 C 430 356 482 356 508 366 L 516 498 C 478 512 434 512 396 498 Z" fill="#ffffff" ${LINE}/>
      <!-- Polynesian patterned bandeau top -->
      <path d="M 400 392 Q 456 408 512 392 L 514 448 Q 456 462 398 448 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 422 L 420 410 L 438 424 L 456 410 L 474 424 L 492 410 L 510 422" fill="none" ${FINE}/>
      <!-- Wide waist sash + iconic diagonal hanging sash -->
      <path d="M 390 486 Q 456 506 522 486 L 526 524 Q 456 544 386 524 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 518 L 548 616 L 510 626 L 472 528 Z" fill="#ffffff" ${LINE}/>

      <!-- Neck & Heart of Te Fiti Spiral Pendant Necklace -->
      <path d="M 438 298 L 436 358 Q 456 372 476 358 L 474 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 364 Q 456 392 486 364" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="456" cy="388" rx="18" ry="22" fill="#ffffff" ${THIN}/>
      <path d="M 456 378 C 466 378 466 394 456 396 C 446 398 446 384 454 384" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>

      <!-- Graceful Island Heroine Face -->
      <path d="M 382 216 C 380 156 414 130 456 130 C 498 130 532 156 530 216 C 528 270 492 310 456 312 C 420 310 384 270 382 216 Z" fill="#ffffff" ${LINE}/>

      <!-- Wavy parted bangs -->
      <path d="M 380 220 C 378 152 426 120 470 126 C 454 170 422 202 380 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 220 C 534 152 492 120 454 126 C 470 170 500 202 532 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Large 5-petal Hibiscus flower tucked behind ear -->
      ${blossom(542, 178, 62, THIN)}

      <!-- Confident Warm Expressive Face -->
      ${eye(422, 224, -1, { rx: 17, ry: 18, gx: 1, gy: 0, wing: 12, browDy: -26, browArch: 8, tilt: 2 })}
      ${eye(490, 224, 1, { rx: 17, ry: 18, gx: 1, gy: 0, wing: 12, browDy: -26, browArch: 8, tilt: 2 })}
      <path d="M 452 248 Q 456 260 462 256" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 432 276 Q 456 290 482 274 C 476 298 438 298 432 276 Z" fill="#ffffff" ${FINE}/>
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

      <!-- Floating Glowing Sky Lanterns with Sun Emblems -->
      <g>
        <path d="M 102 92 Q 146 72 190 92 L 182 196 Q 146 212 110 196 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="146" cy="198" rx="34" ry="10" fill="#ffffff" ${FINE}/>
        <circle cx="146" cy="142" r="20" fill="#ffffff" ${FINE}/>
      </g>
      <g>
        <path d="M 684 74 Q 736 52 788 74 L 778 196 Q 736 214 694 196 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="736" cy="198" rx="40" ry="11" fill="#ffffff" ${FINE}/>
        <circle cx="736" cy="134" r="24" fill="#ffffff" ${FINE}/>
      </g>
      <g>
        <path d="M 838 192 Q 882 174 926 192 L 918 290 Q 882 306 846 290 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="882" cy="292" rx="34" ry="10" fill="#ffffff" ${FINE}/>
        <circle cx="882" cy="240" r="19" fill="#ffffff" ${FINE}/>
      </g>
      <g>
        <path d="M 622 252 Q 664 234 706 252 L 698 344 Q 664 358 630 344 Z" fill="#ffffff" ${LINE}/>
        <ellipse cx="664" cy="346" rx="32" ry="9" fill="#ffffff" ${FINE}/>
        <circle cx="664" cy="298" r="18" fill="#ffffff" ${FINE}/>
      </g>
      ${star4(268, 108, 26, 0.34, FINE)}
      ${star4(588, 128, 28, 0.34, FINE)}
      ${star4(834, 412, 30, 0.34, FINE)}
      ${star4(115, 345, 24, 0.34, FINE)}

      <!-- Meadow / lake shore ground -->
      <path d="M -10 714 Q 500 680 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Back hair -->
      <path d="M 314 176 C 282 220 284 298 318 344 L 486 344 C 520 298 522 220 488 176 C 454 114 348 114 314 176 Z" fill="#ffffff" ${LINE}/>

      <!-- Full Flowing Rapunzel Skirt -->
      <path d="M 342 478 C 268 548 214 644 198 748 C 304 776 498 776 604 748 C 588 644 534 548 460 478 Z" fill="#ffffff" ${LINE}/>
      <!-- Center decorative skirt panel -->
      <path d="M 374 488 L 326 762 C 378 770 426 770 476 762 L 428 488 Z" fill="#ffffff" ${LINE}/>

      <!-- Arms (left gently poised, right raised reaching joyfully toward the sky lantern!) -->
      <path d="M 326 404 C 272 436 244 484 256 516 C 266 534 294 528 304 504 C 316 476 332 452 350 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 404 C 534 396 584 374 620 342 C 638 326 656 348 640 368 C 602 412 544 438 476 440 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Puffed Striped Sleeves -->
      <circle cx="332" cy="396" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 320 352 C 308 386 310 416 322 440 M 346 352 C 358 386 356 416 344 440" fill="none" ${FINE}/>
      <circle cx="470" cy="396" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 458 352 C 446 386 448 416 460 440 M 484 352 C 496 386 494 416 482 440" fill="none" ${FINE}/>

      <!-- Crisscrossed Laced Corset Bodice -->
      <path d="M 344 372 Q 402 356 458 372 L 460 486 Q 402 504 342 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 374 L 372 488 L 430 488 L 436 374 Z" fill="#ffffff" ${THIN}/>
      <!-- Corset X-lacing -->
      <path d="M 374 390 L 428 416 M 428 390 L 374 416 M 374 422 L 428 448 M 428 422 L 374 448 M 374 454 L 428 478 M 428 454 L 374 478" fill="none" ${FINE}/>

      <!-- Neck & Sweet Expressive Face -->
      <path d="M 384 298 L 382 356 Q 402 370 422 356 L 420 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 328 218 C 326 156 360 130 402 130 C 444 130 478 156 476 218 C 474 272 438 312 402 314 C 366 312 330 272 328 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Sweeping curtain bangs -->
      <path d="M 326 220 C 326 150 374 118 416 124 C 398 168 366 202 326 220 Z" fill="#ffffff" ${LINE}/>
      <path d="M 478 220 C 478 150 434 118 394 124 C 412 168 442 202 478 220 Z" fill="#ffffff" ${LINE}/>

      <!-- MASSIVE LUSH SWEEPING FLORAL BRAID coiling grandly across the foreground! -->
      <path d="M 314 290 C 272 324 268 386 306 408 C 338 424 360 388 348 352 C 340 324 330 302 314 290 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 390 C 242 426 238 492 278 514 C 312 532 336 492 322 454 C 314 426 302 404 284 390 Z" fill="#ffffff" ${LINE}/>
      <path d="M 262 496 C 222 540 228 614 276 634 C 314 650 342 606 322 562 C 308 532 288 512 262 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 286 608 C 284 670 338 724 398 712 C 440 704 452 652 414 622 C 382 596 336 592 286 608 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 638 C 430 704 510 738 564 704 C 600 680 594 624 548 612 C 504 600 452 610 398 638 Z" fill="#ffffff" ${LINE}/>
      <path d="M 548 628 C 584 696 668 730 724 692 C 762 666 756 610 708 598 C 664 586 608 598 548 628 Z" fill="#ffffff" ${LINE}/>
      <path d="M 702 608 C 742 670 822 690 868 644 C 896 616 882 566 838 562 C 794 558 748 576 702 608 Z" fill="#ffffff" ${LINE}/>
      <!-- Sweeping hair tassel tip at far right -->
      <path d="M 858 574 C 912 564 956 592 946 626 C 936 654 888 648 852 622 Z" fill="#ffffff" ${LINE}/>
      <!-- Woven braid texture curves -->
      <path d="M 284 354 L 330 384 M 266 458 L 312 486 M 342 654 L 404 686 M 478 656 L 548 686 M 632 646 L 702 674 M 782 618 L 844 636" fill="none" ${FINE}/>

      <!-- Big lush blossoms woven all along Rapunzel's braid -->
      ${blossom(304, 344, 36, THIN)}
      ${blossom(278, 566, 44, THIN)}
      ${blossom(468, 668, 48, THIN)}
      ${blossom(662, 650, 48, THIN)}
      ${blossom(826, 608, 44, THIN)}
      ${blossom(346, 152, 30, FINE)}

      <!-- Dreamy Joyful Face -->
      ${eye(368, 224, -1, { rx: 18, ry: 20, gx: 3, gy: -1, wing: 12, browDy: -28, browArch: 11, tilt: 2 })}
      ${eye(436, 224, 1, { rx: 18, ry: 20, gx: 3, gy: -1, wing: 12, browDy: -28, browArch: 11, tilt: 2 })}
      <path d="M 400 248 Q 406 258 398 262" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 380 278 Q 402 296 426 276" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Underwater bubbles -->
      <circle cx="144" cy="150" r="34" fill="#ffffff" ${LINE}/>
      <circle cx="204" cy="96" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="546" cy="148" r="24" fill="#ffffff" ${THIN}/>
      <circle cx="888" cy="138" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="836" cy="92" r="18" fill="#ffffff" ${THIN}/>

      <!-- Sandy ocean floor -->
      <path d="M -10 688 Q 280 648 540 690 Q 790 726 1010 676 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Swaying kelp & coral reef -->
      <path d="M 74 696 C 48 622 104 566 78 492 C 64 452 98 428 112 464 C 132 518 96 574 120 634 C 128 658 122 678 112 696 Z" fill="#ffffff" ${LINE}/>
      <path d="M 902 688 C 930 618 880 562 908 492 C 924 454 956 476 942 516 C 924 574 964 624 938 688 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 710 C 546 664 520 644 532 624 C 544 606 566 632 574 662 C 580 622 604 608 614 630 C 624 652 600 676 598 710 Z" fill="#ffffff" ${THIN}/>
      ${star5(192, 728, 42, THIN)}

      <!-- Cute chubby smiling striped tropical fish (Flounder!) -->
      <g>
        <!-- Forked tail & dorsal fin -->
        <path d="M 806 248 C 844 214 888 214 886 244 C 884 260 858 264 844 268 C 864 276 888 292 878 314 C 866 336 828 318 806 286 Z" fill="#ffffff" ${LINE}/>
        <path d="M 678 194 C 708 158 762 162 786 206 C 756 218 712 214 678 194 Z" fill="#ffffff" ${LINE}/>
        <!-- Plump fish body -->
        <path d="M 622 268 C 622 212 678 186 734 196 C 788 206 822 240 822 270 C 822 308 776 338 718 338 C 660 338 622 312 622 268 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute tropical stripes -->
        <path d="M 724 196 C 712 238 714 288 730 336" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
        <path d="M 766 206 C 756 242 758 286 772 324" fill="none" stroke="#2b2236" stroke-width="10" stroke-linecap="round"/>
        <!-- Side fin -->
        <path d="M 714 286 C 736 276 760 288 754 308 C 748 324 720 318 714 286 Z" fill="#ffffff" ${THIN}/>
        <!-- Happy fish eye & smile -->
        <circle cx="668" cy="252" r="16" fill="#ffffff" ${FINE}/>
        <circle cx="664" cy="252" r="8" fill="#2b2236"/>
        <circle cx="661" cy="248" r="3" fill="#ffffff"/>
        <path d="M 634 290 Q 656 310 682 296" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
      </g>

      <!-- Long Lush Billowing Underwater Ariel Hair -->
      <path d="M 272 178 C 194 208 134 294 148 394 C 158 456 212 496 276 488 C 324 482 372 464 418 446 C 464 388 468 272 418 196 C 378 138 312 152 272 178 Z" fill="#ffffff" ${LINE}/>
      <path d="M 218 272 C 184 320 198 386 184 432 M 256 322 C 232 374 246 426 232 462" fill="none" ${FINE}/>

      <!-- Wide Sweeping Split Mermaid Tail Flukes -->
      <path d="M 738 544 C 776 458 866 418 914 468 C 942 498 906 558 836 574 C 796 582 764 574 738 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 738 544 C 806 556 882 598 886 658 C 888 698 824 714 774 668 C 746 642 732 596 738 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 776 524 Q 832 494 878 486 M 780 578 Q 832 612 856 648" fill="none" ${FINE}/>

      <!-- Graceful Curved Mermaid Tail Body -->
      <path d="M 326 484 C 334 592 426 672 556 672 C 648 672 716 626 756 552 C 722 522 664 544 596 562 C 514 582 446 546 436 476 Z" fill="#ffffff" ${LINE}/>
      <!-- Curved scale bands along tail -->
      <path d="M 374 568 Q 438 552 478 522 M 456 644 Q 518 610 554 568 M 574 670 Q 620 618 634 556 M 674 636 Q 698 594 704 548" fill="none" ${THIN}/>

      <!-- Flared Scalloped Hip Fins at Waist -->
      <path d="M 320 476 C 296 492 300 526 330 528 C 358 530 376 512 384 494 C 396 518 426 528 450 512 C 464 502 460 478 440 472 Q 382 500 320 476 Z" fill="#ffffff" ${LINE}/>

      <!-- Graceful Arms -->
      <path d="M 332 384 C 276 394 230 374 206 340 C 194 322 216 304 234 320 C 260 344 294 358 342 362 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 384 C 474 404 510 440 518 474 C 522 492 496 498 482 478 C 466 454 446 432 418 416 Z" fill="#ffffff" ${LINE}/>

      <!-- Slender Mermaid Torso -->
      <path d="M 336 362 C 362 350 402 350 426 362 L 434 480 C 398 498 360 498 326 480 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Two-Scallop Seashell Top -->
      <path d="M 328 416 C 324 382 374 378 382 412 C 374 438 336 438 328 416 Z" fill="#ffffff" ${THIN}/>
      <path d="M 382 412 C 390 378 440 382 436 416 C 428 438 390 438 382 412 Z" fill="#ffffff" ${THIN}/>
      <path d="M 354 392 L 358 430 M 408 392 L 404 430" fill="none" ${FINE}/>

      <!-- Neck & Dreamy Mermaid Face -->
      <path d="M 364 300 L 362 356 Q 380 368 398 356 L 396 300 Z" fill="#ffffff" ${LINE}/>
      <path d="M 308 218 C 306 158 340 132 380 132 C 420 132 454 158 452 218 C 450 272 414 312 380 314 C 346 312 310 272 308 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Ariel High Sweeping Voluminous Side-Wave Bangs! -->
      <path d="M 306 226 C 282 146 336 74 426 98 C 466 110 478 164 462 216 C 436 168 396 144 352 154 C 336 184 322 208 306 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 332 114 Q 392 108 446 152" fill="none" ${FINE}/>
      ${star5(296, 174, 28, FINE)}

      <!-- Expressive Dreamy Ariel Face -->
      ${eye(348, 226, -1, { rx: 17, ry: 20, gx: 3, gy: 0, wing: 12, browDy: -27, browArch: 10, tilt: 2 })}
      ${eye(416, 226, 1, { rx: 17, ry: 20, gx: 3, gy: 0, wing: 12, browDy: -27, browArch: 10, tilt: 2 })}
      <path d="M 380 250 Q 386 260 378 264" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 360 278 Q 382 296 406 278" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Ballroom curtains & enchanted sparkles -->
      <path d="M -10 -10 L 185 -10 C 155 110 100 185 -10 225 Z" fill="#ffffff" ${LINE}/>
      <path d="M 1010 -10 L 815 -10 C 845 110 900 185 1010 225 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 712 Q 500 684 1010 712 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      ${star4(175, 295, 34, 0.32, THIN)}
      ${star4(795, 165, 36, 0.32, THIN)}
      ${star4(905, 335, 24, 0.32, FINE)}
      ${star4(665, 235, 22, 0.32, FINE)}

      <!-- Enchanted Rose inside a Tall Glass Bell Jar on Pedestal (right) -->
      <g>
        <!-- Pedestal stand -->
        <path d="M 702 586 L 878 586 L 896 626 L 684 626 Z" fill="#ffffff" ${LINE}/>
        <path d="M 728 626 L 852 626 L 844 654 L 736 654 Z" fill="#ffffff" ${THIN}/>
        <!-- Curved glass bell dome -->
        <path d="M 710 586 L 710 388 A 80 80 0 0 1 870 388 L 870 586 Z" fill="#ffffff" ${LINE}/>
        <!-- Glass shine curve -->
        <path d="M 732 422 L 732 388 A 58 58 0 0 1 776 332" fill="none" ${FINE}/>
        <!-- Enchanted blooming rose inside -->
        <path d="M 790 572 C 786 520 794 472 790 426" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
        <path d="M 790 524 C 752 516 742 486 768 482 C 784 480 790 504 790 524 Z" fill="#ffffff" ${FINE}/>
        <path d="M 790 494 C 828 486 838 456 812 452 C 796 450 790 474 790 494 Z" fill="#ffffff" ${FINE}/>
        <!-- Rose blossom -->
        <path d="M 754 406 C 750 370 778 352 790 366 C 802 352 830 370 826 406 C 822 432 802 444 790 444 C 778 444 758 432 754 406 Z" fill="#ffffff" ${THIN}/>
        <path d="M 772 396 C 772 378 808 378 808 396 C 808 416 774 418 776 398 C 778 388 798 388 796 400" fill="none" ${FINE}/>
        <!-- Fallen petal inside dome -->
        <path d="M 744 568 C 752 554 776 556 774 570 C 766 578 748 576 744 568 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- High Tied Half-Up Bun & Long Flowing Back Hair -->
      <circle cx="430" cy="108" r="52" fill="#ffffff" ${LINE}/>
      <path d="M 378 134 Q 430 156 482 134 L 474 158 Q 430 176 386 158 Z" fill="#ffffff" ${THIN}/>
      <path d="M 342 192 C 304 252 300 372 332 454 C 374 474 488 474 528 454 C 560 372 556 252 518 192 C 482 132 378 132 342 192 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Gathered Scalloped-Swag Golden Ballgown -->
      <path d="M 374 482 C 290 546 226 644 204 752 C 318 780 542 780 656 752 C 634 644 570 546 486 482 Z" fill="#ffffff" ${LINE}/>
      <!-- Pleated underskirt curves -->
      <path d="M 310 666 L 288 760 M 384 676 L 374 768 M 476 676 L 486 768 M 550 666 L 572 760" fill="none" ${FINE}/>
      <!-- Upper Gathered Scalloped Swags -->
      <path d="M 374 482 C 324 532 276 592 252 652 C 302 688 352 656 376 616 C 402 666 458 666 484 616 C 508 656 558 688 608 652 C 584 592 536 532 486 482 Z" fill="#ffffff" ${LINE}/>
      <!-- Swag fold lines -->
      <path d="M 376 616 Q 312 634 268 624 M 484 616 Q 548 634 592 624 M 376 616 Q 430 632 484 616" fill="none" ${FINE}/>
      <!-- Ribbon Rosettes at Swag Gathers -->
      <circle cx="376" cy="616" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="376" cy="616" r="9" fill="#ffffff" ${FINE}/>
      <circle cx="484" cy="616" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="484" cy="616" r="9" fill="#ffffff" ${FINE}/>

      <!-- Long Opera-Gloved Arms -->
      <path d="M 366 392 C 314 426 284 476 296 512 C 306 530 336 524 344 500 C 354 468 370 442 388 424 Z" fill="#ffffff" ${LINE}/>
      <path d="M 494 392 C 550 416 612 456 654 484 C 674 496 686 468 666 452 C 626 420 562 390 498 376 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek V-Waist Bodice & Iconic Off-Shoulder Draped Folded Collar -->
      <path d="M 376 374 C 402 364 458 364 484 374 L 486 486 Q 430 518 374 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Folded off-shoulder drape -->
      <path d="M 340 384 C 356 356 404 358 430 390 C 456 358 504 356 520 384 C 524 416 474 432 430 420 C 386 432 336 416 340 384 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 396 Q 394 406 430 404 Q 466 406 502 396" fill="none" ${FINE}/>

      <!-- Sculpted Neck & Graceful Romantic Face -->
      <path d="M 412 302 L 410 364 Q 430 378 450 364 L 448 302 Z" fill="#ffffff" ${LINE}/>
      <path d="M 356 222 C 354 162 388 136 430 136 C 472 136 506 162 504 222 C 502 276 466 316 430 318 C 394 316 358 276 356 222 Z" fill="#ffffff" ${LINE}/>

      <!-- Swooping Parted Curtain Bangs -->
      <path d="M 354 228 C 352 154 400 124 436 130 C 420 176 392 212 354 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 506 228 C 508 154 460 124 424 130 C 440 176 468 212 506 228 Z" fill="#ffffff" ${LINE}/>

      <!-- Warm Gentle Face -->
      ${eye(396, 230, -1, { rx: 16, ry: 18, gx: 3, gy: 1, wing: 12, browDy: -26, browArch: 10, tilt: 2 })}
      ${eye(464, 230, 1, { rx: 16, ry: 18, gx: 3, gy: 1, wing: 12, browDy: -26, browArch: 10, tilt: 2 })}
      <path d="M 428 254 Q 434 264 426 268" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 410 284 Q 430 298 452 282" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Ballroom floor & sparkling fairy-dust magic trail -->
      <path d="M -10 712 Q 500 684 1010 712 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M 590 368 C 668 296 764 294 824 358 C 864 402 856 462 818 504" fill="none" stroke="#2b2236" stroke-width="6" stroke-dasharray="14 14" stroke-linecap="round"/>
      ${star4(150, 210, 38, 0.32, THIN)}
      ${star4(748, 224, 42, 0.32, THIN)}
      ${star4(878, 336, 28, 0.32, FINE)}
      ${star4(666, 290, 24, 0.32, FINE)}
      ${star5(208, 434, 28, FINE)}

      <!-- Graceful Heeled Glass Slipper on Tasseled Royal Pillow (right) -->
      <g>
        <!-- Tasseled pillow -->
        <path d="M 678 634 Q 790 612 902 634 C 928 656 924 704 888 718 Q 790 740 692 718 C 656 704 652 656 678 634 Z" fill="#ffffff" ${LINE}/>
        <circle cx="670" cy="708" r="16" fill="#ffffff" ${THIN}/>
        <circle cx="910" cy="708" r="16" fill="#ffffff" ${THIN}/>
        <!-- High-heeled Glass Slipper -->
        <path d="M 702 628 C 702 604 726 592 760 598 C 792 604 816 572 842 534 C 858 512 882 514 888 538 C 892 562 884 598 886 644 L 866 644 L 860 584 C 836 610 806 640 756 642 C 722 642 702 638 702 628 Z" fill="#ffffff" ${LINE}/>
        ${heart(744, 588, 18, FINE)}
      </g>

      <!-- Tall Iconic Rounded Topknot Bun & Thick Royal Headband -->
      <circle cx="406" cy="108" r="56" fill="#ffffff" ${LINE}/>
      <path d="M 332 160 C 354 114 458 114 480 160 L 466 184 C 446 150 366 150 346 184 Z" fill="#ffffff" ${LINE}/>

      <!-- Sweeping Classic Ballgown Skirt -->
      <path d="M 350 482 C 266 548 202 644 182 752 C 296 780 516 780 630 752 C 610 644 546 548 462 482 Z" fill="#ffffff" ${LINE}/>
      <path d="M 380 492 L 328 764 C 380 772 432 772 484 764 L 432 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Signature Rounded Side Bustle Puffs (Hip Panniers!) -->
      <path d="M 352 480 C 282 484 242 544 268 604 C 290 652 362 638 386 588 L 390 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 460 480 C 530 484 570 544 544 604 C 522 652 450 638 426 588 L 422 486 Z" fill="#ffffff" ${LINE}/>

      <!-- Long Gloved Arms -->
      <path d="M 338 402 C 284 432 252 482 264 516 C 274 534 304 528 312 504 C 322 474 338 448 358 430 Z" fill="#ffffff" ${LINE}/>
      <path d="M 474 402 C 524 398 568 380 604 352 C 622 338 640 358 624 378 C 588 418 532 440 470 438 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Curved Cap Puff Sleeves -->
      <path d="M 356 368 C 314 358 292 406 318 432 C 342 452 368 428 366 394 Z" fill="#ffffff" ${LINE}/>
      <path d="M 456 368 C 498 358 520 406 494 432 C 470 452 444 428 446 394 Z" fill="#ffffff" ${LINE}/>

      <!-- Fitted Sweetheart V-Waist Bodice -->
      <path d="M 356 376 Q 380 356 406 384 Q 432 356 456 376 L 462 484 Q 406 518 350 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 394 L 386 488 M 434 394 L 426 488" fill="none" ${FINE}/>

      <!-- Dainty Neck & Classic Ribbon Choker -->
      <path d="M 388 302 L 386 368 Q 406 382 426 368 L 424 302 Z" fill="#ffffff" ${LINE}/>
      <path d="M 384 332 Q 406 344 428 332 L 428 348 Q 406 360 384 348 Z" fill="#ffffff" ${FINE}/>

      <!-- Classic Graceful Cinderella Face & Pearl Earrings -->
      <circle cx="332" cy="252" r="10" fill="#ffffff" ${FINE}/>
      <circle cx="480" cy="252" r="10" fill="#ffffff" ${FINE}/>
      <path d="M 332 222 C 330 162 364 138 406 138 C 448 138 482 162 480 222 C 478 276 442 316 406 318 C 370 316 334 276 332 222 Z" fill="#ffffff" ${LINE}/>

      <!-- Smooth Swept Side-Parted Bangs -->
      <path d="M 330 226 C 328 158 378 132 426 138 C 408 178 374 208 330 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 482 226 C 484 158 446 132 414 138 C 430 178 454 208 482 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Radiant Storybook Face -->
      ${eye(372, 232, -1, { rx: 16, ry: 18, gx: 2, gy: 0, wing: 13, browDy: -26, browArch: 10, tilt: 2 })}
      ${eye(440, 232, 1, { rx: 16, ry: 18, gx: 2, gy: 0, wing: 13, browDy: -26, browArch: 10, tilt: 2 })}
      <path d="M 404 254 Q 410 264 402 268" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 386 284 Q 406 300 428 282" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Arabian Night Sky: Crescent Moon, Stars & Distant Agrabah Domes -->
      <path d="M 186 92 C 122 92 86 154 114 210 C 138 258 206 270 246 232 C 194 240 154 198 158 148 C 160 124 170 104 186 92 Z" fill="#ffffff" ${LINE}/>
      ${star4(834, 140, 42, 0.34, THIN)}
      ${star5(730, 102, 28, FINE)}
      ${star4(278, 128, 28, 0.34, FINE)}
      ${star4(884, 304, 28, 0.34, FINE)}

      <!-- Distant Agrabah Palace Domes along bottom horizon -->
      <path d="M -10 735 L 90 735 L 90 695 C 90 660 130 638 140 618 C 150 638 190 660 190 695 L 190 735 L 770 735 L 770 690 C 770 652 818 626 830 602 C 842 626 890 652 890 690 L 890 735 L 1010 735 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Billowing Tasseled Flying Magic Carpet -->
      <path d="M 118 592 C 254 522 448 526 604 568 C 724 600 822 574 902 524 C 890 606 836 672 722 688 C 562 710 388 648 214 686 C 166 696 128 656 118 592 Z" fill="#ffffff" ${LINE}/>
      <!-- Ornate inner carpet border -->
      <path d="M 170 604 C 282 554 452 558 596 594 C 696 620 778 606 842 568 C 824 622 778 658 696 664 C 556 676 392 624 234 654 C 198 662 178 638 170 604 Z" fill="#ffffff" ${THIN}/>
      <!-- 4 Flying Carpet Tassels -->
      <path d="M 118 592 C 86 588 66 606 72 624 C 84 632 106 622 122 612 Z" fill="#ffffff" ${THIN}/>
      <path d="M 142 668 C 110 682 102 708 118 718 C 134 720 148 700 156 680 Z" fill="#ffffff" ${THIN}/>
      <path d="M 902 524 C 932 508 956 520 952 540 C 942 552 918 548 900 544 Z" fill="#ffffff" ${THIN}/>
      <path d="M 832 652 C 862 668 874 696 856 708 C 840 712 824 690 818 668 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Long Thick BANDED Ponytail (4 puffy tied segments flowing behind!) -->
      <g>
        <path d="M 412 248 C 362 246 322 292 338 338 C 350 374 402 380 426 344 C 440 318 434 268 412 248 Z" fill="#ffffff" ${LINE}/>
        <path d="M 336 332 C 286 338 256 388 278 432 C 296 468 348 466 368 426 C 378 400 364 352 336 332 Z" fill="#ffffff" ${LINE}/>
        <path d="M 278 426 C 232 438 208 488 232 528 C 254 560 302 552 316 512 C 324 484 306 444 278 426 Z" fill="#ffffff" ${LINE}/>
        <path d="M 232 522 C 194 544 188 588 214 606 C 238 622 268 594 268 560 C 268 540 252 526 232 522 Z" fill="#ffffff" ${LINE}/>
        <!-- Ponytail bands -->
        <rect x="334" y="328" width="46" height="16" rx="8" transform="rotate(36 357 336)" fill="#ffffff" ${FINE}/>
        <rect x="272" y="422" width="44" height="16" rx="8" transform="rotate(34 294 430)" fill="#ffffff" ${FINE}/>
        <rect x="224" y="514" width="40" height="15" rx="7" transform="rotate(28 244 522)" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Perched Seated Jasmine: Billowing Harem Pants & Pointy Slippers -->
      <path d="M 432 450 C 378 486 356 544 388 586 C 424 628 532 630 618 614 C 658 606 672 562 638 532 C 602 500 546 472 526 448 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 534 Q 512 526 604 556" fill="none" ${THIN}/>
      <!-- Curled Pointy Arabian Slippers -->
      <path d="M 624 584 C 658 586 688 576 704 556 C 708 584 686 616 644 618 C 626 618 618 602 624 584 Z" fill="#ffffff" ${LINE}/>
      <path d="M 556 612 C 588 618 618 610 634 594 C 636 620 612 646 574 644 C 556 642 548 628 556 612 Z" fill="#ffffff" ${LINE}/>

      <!-- Waist sash & Slender Bare Midriff -->
      <path d="M 442 396 L 522 396 L 528 456 Q 482 472 436 456 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 444 Q 482 466 532 444 L 534 474 Q 482 496 430 474 Z" fill="#ffffff" ${LINE}/>

      <!-- Graceful Arms (left resting on carpet, right reaching joyfully toward stars!) -->
      <path d="M 434 358 C 396 402 384 468 398 524 C 406 544 432 540 434 516 C 436 472 442 426 452 394 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 358 C 588 354 644 332 686 296 C 704 280 724 300 706 322 C 662 372 594 398 528 394 Z" fill="#ffffff" ${LINE}/>

      <!-- Off-Shoulder Crop Top & Draped Sleeves -->
      <path d="M 426 350 C 402 362 400 398 426 404 C 446 408 452 382 446 360 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 350 C 562 362 564 398 538 404 C 518 408 512 382 518 360 Z" fill="#ffffff" ${LINE}/>
      <path d="M 438 352 Q 460 338 482 360 Q 504 338 526 352 L 524 410 Q 482 424 440 410 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="482" cy="382" rx="14" ry="18" fill="#ffffff" ${FINE}/>

      <!-- Neck & Large Gold-Style Hoop Earrings -->
      <path d="M 464 294 L 462 346 Q 482 358 502 346 L 500 294 Z" fill="#ffffff" ${LINE}/>
      <circle cx="404" cy="256" r="24" fill="none" stroke="#2b2236" stroke-width="8"/>
      <circle cx="560" cy="256" r="24" fill="none" stroke="#2b2236" stroke-width="8"/>

      <!-- Graceful Sculpted Face -->
      <path d="M 412 214 C 410 154 442 128 482 128 C 522 128 554 154 552 214 C 550 266 516 306 482 308 C 448 306 414 266 412 214 Z" fill="#ffffff" ${LINE}/>

      <!-- Voluminous Parted Crown Hair & Iconic Jeweled Center-Gem Headband -->
      <path d="M 404 224 C 384 148 430 92 482 108 C 534 92 580 148 560 224 C 542 184 514 162 482 162 C 450 162 422 184 404 224 Z" fill="#ffffff" ${LINE}/>
      <path d="M 406 168 Q 482 142 558 168 L 556 188 Q 482 164 408 188 Z" fill="#ffffff" ${THIN}/>
      <path d="M 482 122 L 504 158 L 482 192 L 460 158 Z" fill="#ffffff" ${THIN}/>

      <!-- Alluring Expressive Jasmine Face -->
      ${eye(448, 224, -1, { rx: 17, ry: 16, gx: 2, gy: 0, wing: 18, browDy: -25, browArch: 13, tilt: 5 })}
      ${eye(516, 224, 1, { rx: 17, ry: 16, gx: 2, gy: 0, wing: 18, browDy: -25, browArch: 13, tilt: 5 })}
      <path d="M 480 246 Q 486 256 478 260" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 462 276 Q 482 292 504 274" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Bayou pond water & willow branches -->
      <path d="M -10 698 Q 300 676 620 698 Q 820 712 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 22 C 74 36 144 82 184 148 M 36 40 C 32 108 46 168 62 220 M 96 68 C 94 134 110 186 126 232" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Glowing Bayou Fireflies -->
      <g>
        <ellipse cx="752" cy="192" rx="18" ry="12" fill="#ffffff" ${FINE}/>
        <ellipse cx="744" cy="174" rx="10" ry="14" transform="rotate(-24 744 174)" fill="#ffffff" ${FINE}/>
        <ellipse cx="762" cy="174" rx="10" ry="14" transform="rotate(24 762 174)" fill="#ffffff" ${FINE}/>
        ${star4(784, 192, 16, 0.3, FINE)}
      </g>
      <g>
        <ellipse cx="868" cy="296" rx="16" ry="11" fill="#ffffff" ${FINE}/>
        <ellipse cx="860" cy="280" rx="9" ry="12" transform="rotate(-24 860 280)" fill="#ffffff" ${FINE}/>
        <ellipse cx="876" cy="280" rx="9" ry="12" transform="rotate(24 876 280)" fill="#ffffff" ${FINE}/>
        ${star4(896, 296, 15, 0.3, FINE)}
      </g>
      ${star4(178, 356, 30, 0.34, FINE)}
      ${star4(628, 148, 28, 0.34, FINE)}

      <!-- Cute Smiling Frog Prince with Tiny Golden Crown on Big Lily Pad (right) -->
      <g>
        <!-- Big notched floating lily pad -->
        <path d="M 656 688 C 646 648 708 624 794 624 C 884 624 944 654 934 696 C 924 734 862 752 786 750 C 724 748 674 726 664 704 L 722 690 Z" fill="#ffffff" ${LINE}/>
        <!-- Blooming water-lily beside frog -->
        <path d="M 862 668 C 846 638 864 608 886 632 C 896 604 926 616 914 644 C 938 644 938 672 910 676 C 894 684 872 680 862 668 Z" fill="#ffffff" ${THIN}/>
        <!-- Frog Prince legs & plump body -->
        <ellipse cx="732" cy="656" rx="34" ry="22" fill="#ffffff" ${LINE}/>
        <ellipse cx="824" cy="656" rx="34" ry="22" fill="#ffffff" ${LINE}/>
        <ellipse cx="778" cy="614" rx="56" ry="52" fill="#ffffff" ${LINE}/>
        <ellipse cx="778" cy="632" rx="34" ry="28" fill="#ffffff" ${FINE}/>
        <!-- Big cheerful frog eyes on top -->
        <circle cx="748" cy="554" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="746" cy="554" r="10" fill="#2b2236"/>
        <circle cx="742" cy="549" r="3.5" fill="#ffffff"/>
        <circle cx="808" cy="554" r="24" fill="#ffffff" ${LINE}/>
        <circle cx="806" cy="554" r="10" fill="#2b2236"/>
        <circle cx="802" cy="549" r="3.5" fill="#ffffff"/>
        <!-- Wide happy frog smile -->
        <path d="M 744 602 Q 778 628 812 602" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Tiny Golden Crown on Frog Prince! -->
        <path d="M 756 534 L 748 498 L 768 514 L 778 492 L 788 514 L 808 498 L 800 534 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- High Curly Updo & Sparkling Water-Lily Tiara -->
      <path d="M 358 148 C 344 106 376 74 410 86 C 424 62 464 72 466 100 C 496 106 496 146 470 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 172 L 368 122 L 398 148 L 416 104 L 434 148 L 464 122 L 474 172 Q 416 186 358 172 Z" fill="#ffffff" ${THIN}/>
      <circle cx="416" cy="148" r="10" fill="#ffffff" ${FINE}/>

      <!-- Multi-Layered Overlapping LOTUS-PETAL Ballgown -->
      <path d="M 360 480 C 276 544 210 644 188 754 C 304 780 528 780 644 754 C 622 644 556 544 472 480 Z" fill="#ffffff" ${LINE}/>
      <!-- Middle overlapping lotus petal layer -->
      <path d="M 360 482 C 304 532 252 596 238 666 C 296 686 346 654 374 614 C 394 662 438 662 458 614 C 486 654 536 686 594 666 C 580 596 528 532 472 482 Z" fill="#ffffff" ${LINE}/>
      <!-- Upper iconic lotus-petal peplum (5 broad pointed petals!) -->
      <path d="M 360 480 C 318 510 288 552 292 594 C 330 596 364 574 382 544 C 388 584 414 606 416 614 C 418 606 444 584 450 544 C 468 574 502 596 540 594 C 544 552 514 510 472 480 Z" fill="#ffffff" ${LINE}/>
      <!-- Delicate petal veins -->
      <path d="M 416 508 L 416 594 M 368 504 Q 336 544 316 576 M 464 504 Q 496 544 516 576" fill="none" ${FINE}/>

      <!-- Graceful Gloved Arms -->
      <path d="M 362 390 C 310 426 280 476 292 512 C 302 530 330 524 340 500 C 350 470 366 444 382 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 470 390 C 524 418 574 466 604 504 C 618 522 642 504 626 482 C 594 438 538 396 474 378 Z" fill="#ffffff" ${LINE}/>

      <!-- Fitted Leaf-Petal Bodice + Waist Lily Flower -->
      <path d="M 362 380 Q 388 358 416 388 Q 444 358 470 380 L 472 484 Q 416 512 360 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 362 422 Q 416 456 470 422" fill="none" ${THIN}/>
      ${blossom(416, 488, 30, FINE)}

      <!-- Sculpted Neck, Pearl Earrings & Radiant Face -->
      <path d="M 398 302 L 396 368 Q 416 380 436 368 L 434 302 Z" fill="#ffffff" ${LINE}/>
      <circle cx="342" cy="252" r="9" fill="#ffffff" ${FINE}/>
      <circle cx="490" cy="252" r="9" fill="#ffffff" ${FINE}/>
      <path d="M 342 222 C 340 162 374 136 416 136 C 458 136 492 162 490 222 C 488 276 452 316 416 318 C 380 316 344 276 342 222 Z" fill="#ffffff" ${LINE}/>

      <!-- Smooth swept hairline with curly tendril -->
      <path d="M 340 226 C 340 164 382 134 416 138 C 450 134 492 164 492 226 C 472 192 446 174 416 174 C 386 174 360 192 340 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Warm Radiant Tiana Face (gazing warmly toward Frog Prince!) -->
      ${eye(382, 232, -1, { rx: 16, ry: 18, gx: 4, gy: 2, wing: 12, browDy: -26, browArch: 10, tilt: 2 })}
      ${eye(450, 232, 1, { rx: 16, ry: 18, gx: 4, gy: 2, wing: 12, browDy: -26, browArch: 10, tilt: 2 })}
      <path d="M 412 256 Q 416 266 422 262" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 392 280 Q 416 294 440 280 C 436 304 396 304 392 280 Z" fill="#ffffff" ${FINE}/>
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

      <!-- Woodland meadow & leafy forest corners -->
      <path d="M -10 708 Q 260 676 500 704 Q 760 730 1010 694 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 -10 L 210 -10 C 194 56 140 94 78 88 C 56 132 14 148 -10 138 Z" fill="#ffffff" ${LINE}/>
      <path d="M 1010 -10 L 790 -10 C 806 56 860 94 922 88 C 944 132 986 148 1010 138 Z" fill="#ffffff" ${LINE}/>
      ${blossom(144, 718, 42, THIN)}
      ${blossom(856, 718, 42, THIN)}
      ${heart(184, 212, 34, THIN)}

      <!-- Cute Perched Songbird on Snow White's raised right hand! -->
      <g>
        <path d="M 702 332 L 758 310 L 748 344 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="672" cy="340" rx="44" ry="34" fill="#ffffff" ${LINE}/>
        <circle cx="634" cy="316" r="28" fill="#ffffff" ${LINE}/>
        <path d="M 608 316 L 584 324 L 608 332 Z" fill="#ffffff" ${THIN}/>
        <path d="M 662 326 C 684 316 706 330 698 352 C 686 364 662 354 662 326 Z" fill="#ffffff" ${FINE}/>
        <circle cx="626" cy="310" r="6" fill="#2b2236"/>
        <circle cx="624" cy="308" r="2" fill="#ffffff"/>
        <!-- Cute music note above bird -->
        <circle cx="716" cy="242" r="10" fill="#ffffff" ${FINE}/>
        <path d="M 726 242 L 726 196 L 752 204" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>

      <!-- Iconic Chin-Length Fluffy Wavy Bob Hair (back) -->
      <path d="M 358 176 C 322 212 318 282 346 318 C 362 338 394 334 406 316 L 514 316 C 526 334 558 338 574 318 C 602 282 598 212 562 176 C 524 114 396 114 358 176 Z" fill="#ffffff" ${LINE}/>

      <!-- Full Sweeping Classic Ballgown Skirt -->
      <path d="M 404 484 C 318 548 254 644 234 752 C 348 780 572 780 686 752 C 666 644 602 548 516 484 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 642 L 320 762 M 460 648 L 460 770 M 578 642 L 600 762" fill="none" ${FINE}/>

      <!-- Arms (left holding shiny apple, right lifted for songbird!) -->
      <path d="M 384 410 C 330 434 282 446 254 428 C 236 416 226 446 248 462 C 288 486 346 474 394 446 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 410 C 586 414 632 400 666 376 C 684 364 700 386 680 404 C 638 438 580 452 528 446 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Shiny Red-Style Apple in Left Hand -->
      <g>
        <path d="M 192 406 C 174 366 210 332 238 354 C 266 332 302 366 284 406 C 272 436 254 452 238 446 C 222 452 204 436 192 406 Z" fill="#ffffff" ${LINE}/>
        <path d="M 238 352 Q 242 326 252 316" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
        <path d="M 244 332 C 264 314 292 322 284 342 C 272 350 252 346 244 332 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Iconic Puffed Sleeves with Teardrop Slashes! -->
      <circle cx="386" cy="402" r="48" fill="#ffffff" ${LINE}/>
      <ellipse cx="368" cy="400" rx="8" ry="22" transform="rotate(-14 368 400)" fill="#ffffff" ${FINE}/>
      <ellipse cx="394" cy="402" rx="8" ry="24" fill="#ffffff" ${FINE}/>
      <circle cx="534" cy="402" r="48" fill="#ffffff" ${LINE}/>
      <ellipse cx="526" cy="402" rx="8" ry="24" fill="#ffffff" ${FINE}/>
      <ellipse cx="552" cy="400" rx="8" ry="22" transform="rotate(14 552 400)" fill="#ffffff" ${FINE}/>

      <!-- Iconic High Flared Standing White-Style Collar! -->
      <path d="M 418 358 L 382 290 C 414 282 444 296 460 322 C 476 296 506 282 538 290 L 502 358 Z" fill="#ffffff" ${LINE}/>

      <!-- Fitted Sweetheart Bodice -->
      <path d="M 404 372 Q 460 356 516 372 L 516 486 Q 460 518 404 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 430 374 L 434 494 M 490 374 L 486 494" fill="none" ${FINE}/>

      <!-- Neck & Sweet Storybook Face -->
      <path d="M 442 302 L 440 364 Q 460 378 480 364 L 478 302 Z" fill="#ffffff" ${LINE}/>
      <path d="M 386 220 C 384 160 418 134 460 134 C 502 134 536 160 534 220 C 532 274 496 314 460 316 C 424 314 388 274 386 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Wavy Bob Front Waves & Iconic Ribbon Bow Headband! -->
      <path d="M 384 224 C 384 156 426 126 460 132 C 494 126 536 156 536 224 C 516 186 488 166 460 166 C 432 166 404 186 384 224 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 172 Q 460 124 542 172 L 538 190 Q 460 144 382 190 Z" fill="#ffffff" ${THIN}/>
      <!-- Iconic Bow on Headband -->
      <path d="M 452 136 C 424 106 394 114 404 142 C 412 160 436 156 452 146 Z" fill="#ffffff" ${THIN}/>
      <path d="M 468 136 C 496 106 526 114 516 142 C 508 160 484 156 468 146 Z" fill="#ffffff" ${THIN}/>
      <circle cx="460" cy="142" r="14" fill="#ffffff" ${THIN}/>

      <!-- Sweet Classic Snow White Face -->
      ${eye(426, 228, -1, { rx: 17, ry: 19, gx: 3, gy: 0, wing: 12, browDy: -27, browArch: 11, tilt: 1 })}
      ${eye(494, 228, 1, { rx: 17, ry: 19, gx: 3, gy: 0, wing: 12, browDy: -27, browArch: 11, tilt: 1 })}
      <ellipse cx="404" cy="260" rx="13" ry="8" fill="#ffffff" ${FINE}/>
      <ellipse cx="516" cy="260" rx="13" ry="8" fill="#ffffff" ${FINE}/>
      <path d="M 458 250 Q 464 260 456 264" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 440 282 Q 460 298 480 282" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Palace terrace floor & Three Fairy Sparkle Clusters! -->
      <path d="M -10 714 Q 500 684 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      ${star4(220, 140, 38, 0.32, THIN)}
      ${star4(780, 140, 38, 0.32, THIN)}
      ${star4(500, 52, 26, 0.32, FINE)}
      ${star4(288, 224, 22, 0.32, FINE)}
      ${star4(712, 224, 22, 0.32, FINE)}

      <!-- Lush Climbing Blooming Roses Framing Left & Right -->
      <g>
        <path d="M 118 718 C 94 580 144 452 108 322" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
        <path d="M 118 604 C 76 594 68 564 96 560 C 114 558 122 584 118 604 Z" fill="#ffffff" ${THIN}/>
        <path d="M 122 490 C 164 480 172 450 144 446 C 126 444 118 470 122 490 Z" fill="#ffffff" ${THIN}/>
        <!-- Rose 1 -->
        <circle cx="114" cy="316" r="44" fill="#ffffff" ${LINE}/>
        <path d="M 92 314 C 92 290 136 290 136 314 C 136 338 94 340 98 316 C 102 302 126 304 124 318" fill="none" ${FINE}/>
        <!-- Rose 2 -->
        <circle cx="136" cy="542" r="38" fill="#ffffff" ${LINE}/>
        <path d="M 116 540 C 116 520 156 520 156 540 C 156 560 120 562 124 542" fill="none" ${FINE}/>
      </g>
      <g>
        <path d="M 882 718 C 906 580 856 452 892 322" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
        <path d="M 882 604 C 924 594 932 564 904 560 C 886 558 878 584 882 604 Z" fill="#ffffff" ${THIN}/>
        <path d="M 878 490 C 836 480 828 450 856 446 C 874 444 882 470 878 490 Z" fill="#ffffff" ${THIN}/>
        <circle cx="886" cy="316" r="44" fill="#ffffff" ${LINE}/>
        <path d="M 864 314 C 864 290 908 290 908 314 C 908 338 866 340 870 316 C 874 302 898 304 896 318" fill="none" ${FINE}/>
        <circle cx="864" cy="542" r="38" fill="#ffffff" ${LINE}/>
        <path d="M 844 540 C 844 520 884 520 884 540 C 884 560 848 562 852 542" fill="none" ${FINE}/>
      </g>

      <!-- Long Flowing S-Curled Aurora Hair -->
      <path d="M 404 186 C 350 232 326 324 352 402 C 336 444 354 494 398 504 L 602 504 C 646 494 664 444 648 402 C 674 324 650 232 596 186 C 556 126 444 126 404 186 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 316 C 358 358 374 402 364 442 M 622 316 C 642 358 626 402 636 442" fill="none" ${FINE}/>

      <!-- Sweeping Floor-Length Ballgown -->
      <path d="M 442 486 C 356 550 294 644 274 752 C 388 780 612 780 726 752 C 706 644 644 550 558 486 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 496 L 424 764 C 474 772 526 772 576 764 L 528 496 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Angular Pleated Hip-Peplum Overskirt -->
      <path d="M 442 484 C 378 504 334 552 332 606 C 388 616 444 584 476 544 L 500 508 L 524 544 C 556 584 612 616 668 606 C 666 552 622 504 558 484 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Long-Sleeved Arms poised gracefully at waist -->
      <path d="M 420 398 C 370 434 366 488 418 508 C 446 518 476 510 494 494 L 484 472 C 456 484 428 482 418 468 C 408 454 420 434 440 422 Z" fill="#ffffff" ${LINE}/>
      <path d="M 580 398 C 630 434 634 488 582 508 C 554 518 524 510 506 494 L 516 472 C 544 484 572 482 582 468 C 592 454 580 434 560 422 Z" fill="#ffffff" ${LINE}/>

      <!-- Pointed Corset Bodice -->
      <path d="M 442 376 L 558 376 L 558 484 L 500 518 L 442 484 Z" fill="#ffffff" ${LINE}/>

      <!-- Unmistakable Signature Sharp V-Shaped Off-Shoulder Folded Collar! -->
      <path d="M 398 394 C 404 358 446 352 500 412 C 554 352 596 358 602 394 C 574 422 532 432 500 448 C 468 432 426 422 398 394 Z" fill="#ffffff" ${LINE}/>

      <!-- Sculpted Slender Neck & Aristocratic Face -->
      <path d="M 482 302 L 480 370 Q 500 384 520 370 L 518 302 Z" fill="#ffffff" ${LINE}/>
      <path d="M 428 220 C 426 160 460 134 500 134 C 540 134 574 160 572 220 C 570 274 534 314 500 316 C 466 314 430 274 428 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Voluminous Swirled Bangs -->
      <path d="M 426 226 C 422 156 468 122 514 130 C 496 172 464 206 426 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 226 C 578 156 534 122 492 130 C 510 172 540 206 574 226 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Tall Angular Peaked Golden Tiara! -->
      <path d="M 424 166 L 414 114 L 460 134 L 500 72 L 540 134 L 586 114 L 576 166 Q 500 144 424 166 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 104 L 514 128 L 500 148 L 486 128 Z" fill="#ffffff" ${FINE}/>

      <!-- Dreamy Serene Aurora Face -->
      ${eye(466, 228, -1, { rx: 16, ry: 17, gx: 0, gy: 1, wing: 15, browDy: -26, browArch: 11, tilt: 3 })}
      ${eye(534, 228, 1, { rx: 16, ry: 17, gx: 0, gy: 1, wing: 15, browDy: -26, browArch: 11, tilt: 3 })}
      <path d="M 498 252 Q 504 262 496 266" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 480 282 Q 500 296 520 282" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Overhanging Cherry Blossom Branch (top-left) -->
      <path d="M -10 74 C 98 92 204 134 294 202" fill="none" stroke="#2b2236" stroke-width="11" stroke-linecap="round"/>
      <path d="M 118 106 C 148 148 164 186 168 230" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      ${blossom(114, 96, 36, THIN)}
      ${blossom(228, 152, 40, THIN)}
      ${blossom(166, 226, 32, THIN)}
      ${blossom(294, 206, 30, FINE)}

      <!-- Courtyard garden ground -->
      <path d="M -10 712 Q 500 688 1010 712 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Swirling Little Friendly Dragon (right) -->
      <g>
        <!-- Curving serpentine dragon body -->
        <path d="M 806 232 C 874 232 924 274 912 326 C 902 368 844 378 834 416 C 824 452 872 478 906 462 C 924 454 942 436 936 416 C 916 440 874 442 874 414 C 874 388 946 376 954 322 C 964 256 902 192 818 194 Z" fill="#ffffff" ${LINE}/>
        <!-- Cute dragon head & horns -->
        <path d="M 792 152 L 774 112 L 804 140 Z" fill="#ffffff" ${FINE}/>
        <path d="M 820 148 L 838 110 L 834 150 Z" fill="#ffffff" ${FINE}/>
        <path d="M 744 198 C 742 164 780 146 822 154 C 854 160 864 196 844 222 C 824 246 774 244 752 224 C 744 218 744 208 744 198 Z" fill="#ffffff" ${LINE}/>
        <!-- Whiskers -->
        <path d="M 754 206 C 722 204 704 220 698 236 M 758 218 C 726 226 714 242 712 256" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="786" cy="186" r="11" fill="#ffffff" ${FINE}/>
        <circle cx="784" cy="186" r="5.5" fill="#2b2236"/>
        <path d="M 762 216 Q 786 232 810 218" fill="none" stroke="#2b2236" stroke-width="5.5" stroke-linecap="round"/>
      </g>

      <!-- Fluttering Silk Ribbon Looping Behind Mulan -->
      <path d="M 332 396 C 218 354 134 420 148 516 C 158 584 222 608 264 584 C 228 574 196 544 194 504 C 190 452 252 418 336 436 Z" fill="#ffffff" ${LINE}/>
      <path d="M 520 396 C 632 356 718 424 706 516 C 696 584 636 608 594 584 C 630 574 660 544 662 504 C 664 452 604 418 520 436 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Long Straight Flowing Hair (back) -->
      <path d="M 352 178 C 314 238 308 378 336 474 C 378 492 482 492 524 474 C 552 378 546 238 508 178 C 472 114 388 114 352 178 Z" fill="#ffffff" ${LINE}/>

      <!-- Flowing Layered Hanfu Skirt -->
      <path d="M 374 494 C 316 566 274 656 262 752 C 354 776 506 776 598 752 C 586 656 544 566 486 494 Z" fill="#ffffff" ${LINE}/>
      <path d="M 404 504 L 368 762 C 410 770 450 770 492 762 L 456 504 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Draped Hanfu Sleeves & Arms -->
      <path d="M 372 378 C 304 406 272 478 292 534 C 318 544 356 530 374 494 L 386 426 Z" fill="#ffffff" ${LINE}/>
      <path d="M 488 378 C 546 396 588 438 594 492 C 572 522 530 518 502 486 L 478 426 Z" fill="#ffffff" ${LINE}/>

      <!-- Authentic Crossed-Collar Wrap Hanfu/Kimono Bodice -->
      <path d="M 374 366 C 402 356 458 356 486 366 L 488 494 C 452 508 408 508 372 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Crisp Crossed Y-Collar Lapels -->
      <path d="M 402 356 L 466 476 L 486 470 L 424 356 Z" fill="#ffffff" ${THIN}/>
      <path d="M 458 356 L 394 476 L 374 470 L 436 356 Z" fill="#ffffff" ${THIN}/>

      <!-- Wide Belted Obi Sash & Hanging Tie -->
      <path d="M 366 462 Q 430 482 494 462 L 496 516 Q 430 536 364 516 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 518 L 394 640 L 428 632 L 434 522 Z" fill="#ffffff" ${THIN}/>
      <path d="M 448 518 L 468 640 L 434 632 L 428 522 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="430" cy="492" rx="22" ry="18" fill="#ffffff" ${THIN}/>

      <!-- Large Decorated Open Folding Fan in Right Hand! -->
      <g>
        <path d="M 594 492 L 544 356 C 608 320 698 332 744 390 L 594 492 Z" fill="#ffffff" ${LINE}/>
        <path d="M 594 492 L 584 342 M 594 492 L 626 338 M 594 492 L 668 348 M 594 492 L 708 366" fill="none" ${FINE}/>
        <path d="M 564 410 Q 642 384 704 418" fill="none" ${THIN}/>
        ${blossom(642, 384, 24, FINE)}
      </g>

      <!-- Sculpted Neck & Graceful Face -->
      <path d="M 412 298 L 410 362 Q 430 374 450 362 L 448 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 218 C 356 158 390 132 430 132 C 470 132 504 158 502 218 C 500 272 464 312 430 314 C 396 312 360 272 358 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Parted Hair & Magnolia Flower Comb -->
      <path d="M 356 222 C 354 152 396 120 430 126 C 464 120 506 152 504 222 C 484 182 458 162 430 162 C 402 162 376 182 356 222 Z" fill="#ffffff" ${LINE}/>
      <!-- Half-up crown loop & magnolia blossom comb -->
      <ellipse cx="430" cy="116" rx="46" ry="26" fill="#ffffff" ${LINE}/>
      ${blossom(492, 134, 34, THIN)}

      <!-- Graceful Almond-Eyed Warrior Princess Face -->
      ${eye(396, 226, -1, { rx: 17, ry: 15, gx: 1, gy: 0, wing: 15, browDy: -25, browArch: 9, tilt: 4 })}
      ${eye(464, 226, 1, { rx: 17, ry: 15, gx: 1, gy: 0, wing: 15, browDy: -25, browArch: 9, tilt: 4 })}
      <path d="M 428 248 Q 434 258 426 262" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 410 278 Q 430 292 452 278" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Scottish Highland hills & drifting clouds -->
      <path d="M 118 122 C 94 122 86 92 110 82 C 110 54 146 42 172 58 C 194 40 238 50 242 78 C 268 82 276 112 252 122 Z" fill="#ffffff" ${THIN}/>
      <path d="M 692 140 C 668 140 660 110 684 100 C 684 72 720 60 746 76 C 768 58 812 68 816 96 C 842 100 850 130 826 140 Z" fill="#ffffff" ${THIN}/>
      <path d="M -10 690 Q 260 634 540 682 Q 780 718 1010 666 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bulls-Eye Archery Target on Wooden Tripod (right) -->
      <g>
        <path d="M 812 560 L 762 724 L 786 728 L 832 564 Z" fill="#ffffff" ${LINE}/>
        <path d="M 848 560 L 898 724 L 874 728 L 828 564 Z" fill="#ffffff" ${LINE}/>
        <circle cx="830" cy="452" r="118" fill="#ffffff" ${LINE}/>
        <circle cx="830" cy="452" r="88" fill="#ffffff" ${THIN}/>
        <circle cx="830" cy="452" r="56" fill="#ffffff" ${THIN}/>
        <circle cx="830" cy="452" r="24" fill="#ffffff" ${THIN}/>
        <!-- Arrow already stuck near bullseye! -->
        <path d="M 846 436 L 924 384" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
        <path d="M 902 398 L 932 364 L 948 378 L 916 408 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Arrow Quiver Slung Behind Merida's Shoulder -->
      <g>
        <path d="M 228 298 L 284 282 L 326 420 L 270 436 Z" fill="#ffffff" ${LINE}/>
        <path d="M 244 294 L 222 232 L 246 226 L 266 288 Z" fill="#ffffff" ${THIN}/>
        <path d="M 272 288 L 266 220 L 290 220 L 292 284 Z" fill="#ffffff" ${THIN}/>
      </g>

      <!-- ENORMOUS WILD CASCADING CLOUD OF CURLY RINGLETS! -->
      <path d="M 248 164 C 218 124 274 74 328 92 C 364 60 436 74 446 122 C 488 134 494 198 462 232 C 482 276 462 332 420 350 C 424 398 386 440 342 444 C 314 486 252 496 218 462 C 166 474 128 424 148 376 C 110 344 118 274 162 252 C 146 202 192 152 248 164 Z" fill="#ffffff" ${LINE}/>
      <!-- Spiral curl accents inside wild mane -->
      <path d="M 192 286 C 176 304 190 330 212 322 C 224 316 222 298 208 298 M 184 378 C 170 400 188 428 212 418 C 224 410 218 394 204 394 M 242 430 C 234 452 256 470 274 456 M 274 132 C 264 114 290 100 306 116" fill="none" ${FINE}/>

      <!-- Medieval Scottish Gown Skirt -->
      <path d="M 294 482 C 234 552 198 646 186 752 C 284 776 426 776 520 752 C 504 646 464 552 406 482 Z" fill="#ffffff" ${LINE}/>
      <path d="M 326 492 L 288 762 M 384 492 L 422 762" fill="none" ${FINE}/>

      <!-- Fitted Medieval Bodice & Belted Waist -->
      <path d="M 298 368 C 328 354 382 354 410 368 L 410 486 C 374 502 328 502 294 486 Z" fill="#ffffff" ${LINE}/>
      <!-- Gold-trim collar band -->
      <path d="M 308 366 Q 354 398 400 366 L 404 388 Q 354 420 304 388 Z" fill="#ffffff" ${THIN}/>
      <!-- Scottish Celtic Waist Belt -->
      <path d="M 288 468 Q 352 488 416 468 L 418 504 Q 352 524 286 504 Z" fill="#ffffff" ${LINE}/>
      <circle cx="354" cy="492" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="354" cy="492" r="8" fill="#ffffff" ${FINE}/>

      <!-- Extended Left Arm gripping Longbow + Puffed Elbow Cuff -->
      <path d="M 398 380 L 574 374 C 594 374 594 408 574 408 L 398 416 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="470" cy="394" rx="28" ry="24" fill="#ffffff" ${THIN}/>

      <!-- Tall Curved Wooden Longbow & Nocked Feathered Arrow! -->
      <g>
        <!-- Drawn bowstring -->
        <path d="M 526 218 L 404 394 L 526 574" fill="none" stroke="#2b2236" stroke-width="6" stroke-linejoin="round"/>
        <!-- Tall curved wooden bow -->
        <path d="M 516 214 C 588 264 614 334 614 396 C 614 458 588 528 516 578 L 534 584 C 610 534 638 462 638 396 C 638 330 610 258 534 208 Z" fill="#ffffff" ${LINE}/>
        <!-- Nocked Arrow aimed at target -->
        <path d="M 404 394 L 672 394" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
        <path d="M 656 376 L 696 394 L 656 412 Z" fill="#ffffff" ${THIN}/>
        <path d="M 404 394 L 378 378 L 414 378 L 430 394 L 414 410 L 378 410 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Right Arm Pulled Back Drawing Bowstring + Puffed Elbow Cuff -->
      <path d="M 304 388 C 264 414 272 456 314 452 L 404 422 C 424 414 420 382 396 388 L 326 410 C 318 400 314 392 304 388 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="322" cy="426" rx="26" ry="24" fill="#ffffff" ${THIN}/>

      <!-- Neck & Spirited Face (angled 3/4 right toward target!) -->
      <path d="M 336 298 L 334 358 Q 354 372 374 358 L 372 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 218 C 282 158 316 132 358 132 C 400 132 432 160 430 220 C 428 274 394 312 358 314 C 322 312 286 272 284 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Bouncy curly bangs framing forehead -->
      <path d="M 282 224 C 276 164 316 120 370 124 C 414 128 438 164 432 204 C 412 174 384 162 356 172 C 334 166 306 192 282 224 Z" fill="#ffffff" ${LINE}/>

      <!-- Spirited Determined Merida Face -->
      ${eye(332, 228, -1, { rx: 16, ry: 18, gx: 4, gy: 0, wing: 10, browDy: -26, browArch: 7, tilt: -2 })}
      ${eye(396, 228, 1, { rx: 16, ry: 18, gx: 4, gy: 0, wing: 10, browDy: -26, browArch: 7, tilt: -2 })}
      <path d="M 366 250 Q 374 258 366 264" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 344 280 Q 368 294 392 276" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Swirling forest wind ribbons & Autumn Maple Leaves -->
      <path d="M 78 214 C 194 142 332 132 478 168 C 632 206 774 172 912 108" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 556 364 C 668 388 796 360 924 294" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Crisp 5-lobed autumn maple leaves -->
      <path d="M 164 176 L 178 134 L 194 152 L 222 124 L 214 162 L 244 168 L 212 192 L 218 212 L 192 204 L 174 226 L 166 196 L 136 198 Z" fill="#ffffff" ${THIN}/>
      <path d="M 796 154 L 810 112 L 826 130 L 854 102 L 846 140 L 876 146 L 844 170 L 850 190 L 824 182 L 806 204 L 798 174 L 768 176 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 384 L 866 346 L 880 362 L 906 338 L 898 372 L 924 378 L 896 398 L 902 416 L 878 408 L 862 428 L 854 402 L 828 404 Z" fill="#ffffff" ${THIN}/>
      <path d="M 134 456 L 146 420 L 160 434 L 184 412 L 176 444 L 202 450 L 174 470 L 180 486 L 158 478 L 142 496 L 136 472 L 112 474 Z" fill="#ffffff" ${THIN}/>
      <path d="M 656 544 L 668 508 L 682 522 L 706 500 L 698 532 L 724 538 L 696 558 L 702 574 L 680 566 L 664 584 L 658 560 L 634 562 Z" fill="#ffffff" ${THIN}/>

      <!-- Rocky forest cliff & river bluff -->
      <path d="M -10 704 Q 260 666 530 698 Q 770 726 1010 684 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Hovering Hummingbird near her outstretched hand! -->
      <g>
        <!-- Sweeping wings -->
        <path d="M 736 332 C 742 268 784 226 814 244 C 836 258 806 312 758 340 Z" fill="#ffffff" ${THIN}/>
        <path d="M 722 332 C 708 282 732 246 756 264 C 770 276 756 316 734 338 Z" fill="#ffffff" ${THIN}/>
        <!-- Sleek body & fanned tail -->
        <path d="M 762 356 L 814 396 L 780 412 L 748 372 Z" fill="#ffffff" ${THIN}/>
        <path d="M 678 336 C 686 312 722 308 746 328 C 768 346 772 374 750 382 C 724 390 688 370 678 336 Z" fill="#ffffff" ${LINE}/>
        <!-- Long slender hummingbird beak -->
        <path d="M 680 332 L 622 326 L 680 342 Z" fill="#ffffff" ${FINE}/>
        <circle cx="702" cy="330" r="6" fill="#2b2236"/>
        <circle cx="700" cy="328" r="2" fill="#ffffff"/>
      </g>

      <!-- DRAMATIC WIND-SWEPT LONG FLOWING HAIR streaming boldly to the right! -->
      <path d="M 332 162 C 378 102 478 106 558 148 C 662 202 764 218 892 178 C 846 254 762 296 664 294 C 736 314 786 308 824 288 C 764 362 664 392 558 372 C 478 358 386 382 326 426 C 284 358 282 224 332 162 Z" fill="#ffffff" ${LINE}/>
      <path d="M 484 184 C 584 218 688 238 806 218 M 498 258 C 594 288 686 302 772 282 M 462 322 C 542 344 624 348 704 332" fill="none" ${FINE}/>

      <!-- Bare lower legs & moccasin boots -->
      <path d="M 342 634 L 336 732 C 336 746 376 750 380 732 L 384 634 Z" fill="#ffffff" ${LINE}/>
      <path d="M 412 634 L 414 732 C 414 746 454 750 458 732 L 454 634 Z" fill="#ffffff" ${LINE}/>

      <!-- Graceful Arms (left relaxed, right outstretched gently toward hummingbird!) -->
      <path d="M 332 378 C 282 414 256 468 268 504 C 276 524 304 518 312 494 C 322 464 336 436 354 416 Z" fill="#ffffff" ${LINE}/>
      <path d="M 454 378 C 514 396 574 402 624 388 C 646 382 652 412 626 420 C 568 438 506 434 446 414 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic One-Shoulder Fringed Buckskin Dress! -->
      <path d="M 334 368 L 372 356 L 452 406 L 464 516 L 520 658 Q 400 688 280 658 L 334 516 Z" fill="#ffffff" ${LINE}/>
      <!-- Diagonal fringed neckline trim -->
      <path d="M 334 396 L 454 432 L 452 406 L 348 364 Z" fill="#ffffff" ${THIN}/>
      <!-- Geometric waist belt -->
      <path d="M 332 486 Q 398 506 464 486 L 468 518 Q 398 538 328 518 Z" fill="#ffffff" ${LINE}/>
      <!-- Fringed & geometric skirt hem -->
      <path d="M 294 618 Q 400 644 506 618 L 520 658 Q 400 688 280 658 Z" fill="#ffffff" ${THIN}/>
      <path d="M 328 634 L 324 666 M 364 640 L 362 674 M 400 644 L 400 676 M 436 640 L 438 674 M 472 634 L 476 666" fill="none" ${FINE}/>

      <!-- Sculpted Neck & Bold Oval Turquoise-Style Pendant Necklace! -->
      <path d="M 380 298 L 378 364 Q 398 378 418 364 L 416 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 356 Q 398 386 430 356" fill="none" stroke="#2b2236" stroke-width="7.5" stroke-linecap="round"/>
      <ellipse cx="398" cy="382" rx="22" ry="16" fill="#ffffff" ${THIN}/>
      <ellipse cx="398" cy="382" rx="10" ry="7" fill="#ffffff" ${FINE}/>

      <!-- Noble Sculpted Pocahontas Face -->
      <path d="M 326 216 C 324 156 358 130 398 130 C 438 130 472 156 470 216 C 468 270 434 310 398 312 C 362 310 328 270 326 216 Z" fill="#ffffff" ${LINE}/>

      <!-- Smoothly swept windblown hairline -->
      <path d="M 324 222 C 322 152 368 122 414 128 C 392 162 362 194 324 222 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 204 C 470 150 436 124 402 128 C 424 156 448 182 472 204 Z" fill="#ffffff" ${LINE}/>

      <!-- Serene Noble Face (looking gently toward hummingbird!) -->
      ${eye(366, 224, -1, { rx: 16, ry: 15, gx: 4, gy: 0, wing: 15, browDy: -25, browArch: 8, tilt: 4 })}
      ${eye(432, 224, 1, { rx: 16, ry: 15, gx: 4, gy: 0, wing: 15, browDy: -25, browArch: 8, tilt: 4 })}
      <path d="M 398 248 Q 406 258 398 262" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 378 278 Q 400 292 422 276" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Casita courtyard floor & 5 Fluttering Butterflies! -->
      <path d="M -10 714 Q 500 688 1010 714 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Butterfly 1 (top left) -->
      <g>
        <path d="M 162 178 C 122 126 76 142 96 184 C 76 218 118 246 162 206 Z" fill="#ffffff" ${THIN}/>
        <path d="M 178 178 C 218 126 264 142 244 184 C 264 218 222 246 178 206 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="170" cy="192" rx="9" ry="26" fill="#ffffff" ${FINE}/>
      </g>
      <!-- Butterfly 2 (mid left) -->
      <g>
        <path d="M 122 418 C 92 382 60 394 74 424 C 60 448 92 468 122 440 Z" fill="#ffffff" ${THIN}/>
        <path d="M 134 418 C 164 382 196 394 182 424 C 196 448 164 468 134 440 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="128" cy="428" rx="7" ry="18" fill="#ffffff" ${FINE}/>
      </g>
      <!-- Butterfly 3 (top right) -->
      <g>
        <path d="M 832 162 C 794 114 752 128 770 168 C 752 200 792 226 832 188 Z" fill="#ffffff" ${THIN}/>
        <path d="M 848 162 C 886 114 928 128 910 168 C 928 200 888 226 848 188 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="840" cy="176" rx="8" ry="24" fill="#ffffff" ${FINE}/>
      </g>
      <!-- Butterfly 4 (lower right) -->
      <g>
        <path d="M 852 504 C 818 464 782 478 798 510 C 782 536 818 558 852 528 Z" fill="#ffffff" ${THIN}/>
        <path d="M 866 504 C 900 464 936 478 920 510 C 936 536 900 558 866 528 Z" fill="#ffffff" ${THIN}/>
        <ellipse cx="859" cy="516" rx="8" ry="20" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Glowing Carved Butterfly Miracle Candle Held Aloft! -->
      <g>
        <!-- Sunburst glow lines around flame -->
        <path d="M 712 214 L 712 184 M 674 232 L 652 212 M 750 232 L 772 212 M 664 268 L 636 266 M 760 268 L 788 266" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Candle flame -->
        <path d="M 712 222 C 734 248 732 284 712 288 C 692 284 690 248 712 222 Z" fill="#ffffff" ${THIN}/>
        <!-- Chunky miracle candle pillar -->
        <path d="M 678 294 Q 712 282 746 294 L 742 426 Q 712 438 682 426 Z" fill="#ffffff" ${LINE}/>
        <!-- Carved butterfly emblem on candle -->
        <path d="M 712 356 C 694 334 676 346 690 364 C 680 378 696 388 712 372 C 728 388 744 378 734 364 C 748 346 730 334 712 356 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Bouncy Short Curly Bob Hair Silhouette (back) -->
      <path d="M 358 174 C 334 140 374 102 414 114 C 446 92 496 98 518 122 C 556 116 588 156 568 194 C 594 226 586 276 556 296 C 562 326 534 350 502 336 L 418 336 C 386 350 358 326 364 296 C 334 276 326 226 352 194 C 344 186 350 180 358 174 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Patterned A-Line Folk Skirt with Scalloped Hem! -->
      <path d="M 396 472 C 316 544 252 634 228 738 C 266 760 302 742 330 756 C 366 774 402 752 432 764 C 460 774 494 774 522 764 C 552 752 588 774 624 756 C 652 742 688 760 726 738 C 702 634 638 544 558 472 Z" fill="#ffffff" ${LINE}/>
      <!-- Embroidered decorative hem band & motifs -->
      <path d="M 244 686 Q 476 724 710 686" fill="none" ${THIN}/>
      <!-- Big embroidered flowers & butterfly on skirt -->
      ${blossom(346, 614, 42, THIN)}
      ${blossom(606, 614, 42, THIN)}
      <path d="M 476 588 C 448 550 416 566 434 596 C 420 622 448 640 476 614 C 504 640 532 622 518 596 C 536 566 504 550 476 588 Z" fill="#ffffff" ${THIN}/>

      <!-- Joyful Energetic Arms -->
      <path d="M 382 406 C 324 438 286 488 298 524 C 308 542 338 536 346 512 C 356 480 374 452 396 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 550 406 C 608 424 662 432 696 412 C 718 400 732 426 708 444 C 664 474 598 468 540 442 Z" fill="#ffffff" ${LINE}/>

      <!-- Blouse Torso & Iconic Ruffled Off-Shoulder Embroidered Butterfly Collar! -->
      <path d="M 404 378 L 528 378 L 538 478 Q 466 496 394 478 Z" fill="#ffffff" ${LINE}/>
      <!-- Big Scalloped Ruffled Off-Shoulder Blouse Collar -->
      <path d="M 346 408 C 344 368 386 354 424 374 C 448 394 484 394 508 374 C 546 354 588 368 586 408 C 574 440 540 446 516 432 C 492 454 440 454 416 432 C 392 446 358 440 346 408 Z" fill="#ffffff" ${LINE}/>
      <!-- Embroidered butterfly right on front ruffle -->
      <path d="M 466 408 C 450 390 434 400 446 414 C 438 426 452 434 466 420 C 480 434 494 426 486 414 C 498 400 482 390 466 408 Z" fill="#ffffff" ${FINE}/>
      <circle cx="386" cy="408" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="546" cy="408" r="12" fill="#ffffff" ${FINE}/>

      <!-- Neck, Pom-Pom Earrings & Cheerful Face -->
      <path d="M 448 302 L 446 368 Q 466 382 486 368 L 484 302 Z" fill="#ffffff" ${LINE}/>
      <circle cx="386" cy="264" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="546" cy="264" r="14" fill="#ffffff" ${THIN}/>
      <path d="M 392 220 C 390 160 424 134 466 134 C 508 134 542 160 540 220 C 538 274 502 314 466 316 C 430 314 394 274 392 220 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy curly bob bangs -->
      <path d="M 390 206 C 388 156 422 126 458 134 C 486 120 538 144 542 204 C 516 172 486 164 460 174 C 436 164 410 182 390 206 Z" fill="#ffffff" ${LINE}/>

      <!-- Cheerful Eyes Behind Mirabel's Iconic LARGE ROUND EYEGLASSES! -->
      ${eye(430, 228, -1, { rx: 14, ry: 16, gx: 1, gy: 0, wing: 8, browDy: -34, browArch: 9, tilt: 0 })}
      ${eye(502, 228, 1, { rx: 14, ry: 16, gx: 1, gy: 0, wing: 8, browDy: -34, browArch: 9, tilt: 0 })}
      <!-- Big Round Glasses Frames -->
      <circle cx="430" cy="228" r="32" fill="none" stroke="#2b2236" stroke-width="9"/>
      <circle cx="502" cy="228" r="32" fill="none" stroke="#2b2236" stroke-width="9"/>
      <path d="M 462 228 Q 466 220 470 228" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 392 222 L 398 226 M 540 222 L 534 226" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>

      <!-- Cute Nose & Big Joyful Beaming Smile -->
      <path d="M 464 252 Q 470 262 462 266" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 440 278 Q 466 294 492 278 C 488 304 444 304 440 278 Z" fill="#ffffff" ${FINE}/>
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

      <!-- Lush Trailing Flowering Vines & Huge Tropical Blossoms Framing Sides! -->
      <path d="M 74 -10 C 48 164 132 326 84 522 C 66 594 84 662 118 712" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <path d="M 926 -10 C 952 164 868 326 916 522 C 934 594 916 662 882 712" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round"/>
      <!-- Big Hibiscus & Roses on Vines -->
      ${blossom(104, 154, 66, LINE)}
      ${blossom(896, 154, 66, LINE)}
      ${blossom(114, 412, 54, THIN)}
      ${blossom(886, 412, 54, THIN)}
      <circle cx="102" cy="608" r="42" fill="#ffffff" ${LINE}/>
      <path d="M 82 606 C 82 586 122 586 122 606 C 122 626 86 628 90 608" fill="none" ${FINE}/>
      <circle cx="898" cy="608" r="42" fill="#ffffff" ${LINE}/>
      <path d="M 878 606 C 878 586 918 586 918 606 C 918 626 882 628 886 608" fill="none" ${FINE}/>
      <!-- Garden floor -->
      <path d="M -10 718 Q 500 690 1010 718 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Long Silky Twirling Hair Streaming Outward -->
      <path d="M 404 176 C 334 224 294 334 328 432 C 368 468 632 468 672 432 C 706 334 666 224 596 176 C 556 112 444 112 404 176 Z" fill="#ffffff" ${LINE}/>
      <path d="M 358 304 C 338 348 352 396 344 426 M 642 304 C 662 348 648 396 656 426" fill="none" ${FINE}/>

      <!-- Graceful MULTI-TIERED RUFFLED FLORAL GOWN (3 lush twirling tiers!) -->
      <!-- Bottom Tier 3 -->
      <path d="M 326 604 C 266 648 220 704 202 746 C 244 772 292 752 332 766 C 378 780 426 756 468 770 C 512 782 558 756 604 770 C 646 752 694 772 798 746 C 780 704 734 648 674 604 Z" fill="#ffffff" ${LINE}/>
      <!-- Middle Tier 2 -->
      <path d="M 382 522 C 316 566 266 620 250 664 C 296 688 342 666 382 678 C 424 692 466 668 500 680 C 534 668 576 692 618 678 C 658 666 704 688 750 664 C 734 620 684 566 618 522 Z" fill="#ffffff" ${LINE}/>
      <!-- Top Tier 1 -->
      <path d="M 442 476 C 386 508 336 550 322 588 C 366 606 410 584 446 594 C 478 604 522 604 554 594 C 590 584 634 606 678 588 C 664 550 614 508 558 476 Z" fill="#ffffff" ${LINE}/>
      <!-- Floral blossoms scattered across ruffled gown -->
      ${blossom(406, 554, 28, FINE)}
      ${blossom(594, 554, 28, FINE)}
      ${blossom(500, 640, 34, FINE)}
      ${blossom(328, 722, 32, FINE)}
      ${blossom(672, 722, 32, FINE)}

      <!-- Graceful Arms Spread Outward Mid-Twirl! -->
      <path d="M 426 388 C 362 390 302 364 260 324 C 242 308 224 332 246 352 C 294 398 362 426 430 422 Z" fill="#ffffff" ${LINE}/>
      <path d="M 574 388 C 638 390 698 364 740 324 C 758 308 776 332 754 352 C 706 398 638 426 570 422 Z" fill="#ffffff" ${LINE}/>

      <!-- Delicate Lacy Neckline, Ruffled Cap Sleeves & Floral Bodice -->
      <path d="M 436 376 C 464 362 536 362 564 376 L 560 482 Q 500 502 440 482 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped lacy ruffle neckline -->
      <path d="M 402 384 C 414 356 446 360 468 380 C 484 396 516 396 532 380 C 554 360 586 356 598 384 C 584 416 550 422 528 408 C 510 428 490 428 472 408 C 450 422 416 416 402 384 Z" fill="#ffffff" ${LINE}/>
      ${blossom(500, 444, 26, FINE)}

      <!-- Sculpted Neck & Dreamy Isabela Face -->
      <path d="M 482 300 L 480 364 Q 500 378 520 364 L 518 300 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 218 C 424 158 458 132 500 132 C 542 132 576 158 574 218 C 572 272 536 312 500 314 C 464 312 428 272 426 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Silky Center-Parted Hair with Blossoms Tucked In! -->
      <path d="M 424 224 C 422 152 464 122 500 128 C 536 122 578 152 576 224 C 556 184 528 164 500 164 C 472 164 444 184 424 224 Z" fill="#ffffff" ${LINE}/>
      ${blossom(426, 152, 34, THIN)}
      ${blossom(576, 168, 30, THIN)}
      ${blossom(368, 286, 28, FINE)}

      <!-- Dreamy Radiant Face -->
      ${eye(466, 226, -1, { rx: 16, ry: 18, gx: 0, gy: 0, wing: 14, browDy: -26, browArch: 11, tilt: 2 })}
      ${eye(534, 226, 1, { rx: 16, ry: 18, gx: 0, gy: 0, wing: 14, browDy: -26, browArch: 11, tilt: 2 })}
      <path d="M 498 250 Q 504 260 496 264" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 478 280 Q 500 296 522 280" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Drifting Stylized Southeast Asian Clouds & Misty Mountain Peaks -->
      <path d="M 78 168 C 54 168 48 138 74 128 C 74 96 116 82 146 100 C 172 78 224 90 228 122 C 258 126 266 160 238 168 Z" fill="#ffffff" ${THIN}/>
      <path d="M 744 152 C 720 152 714 122 740 112 C 740 80 782 66 812 84 C 838 62 890 74 894 106 C 924 110 932 144 904 152 Z" fill="#ffffff" ${THIN}/>
      <path d="M -10 684 L 135 580 L 265 676 L 745 676 L 865 568 L 1010 684 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 724 Q 500 698 1010 724 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Radiant Glowing Faceted Dragon Gem Held Aloft (right) -->
      <g>
        <!-- Sunburst light rays -->
        <path d="M 746 210 L 746 174 M 746 408 L 746 436 M 646 310 L 614 310 M 846 310 L 878 310 M 674 238 L 650 214 M 818 238 L 842 214 M 674 382 L 650 406 M 818 382 L 842 406" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
        <!-- Faceted Dragon Gem -->
        <circle cx="746" cy="310" r="76" fill="#ffffff" ${LINE}/>
        <polygon points="746,244 804,310 746,376 688,310" fill="#ffffff" ${THIN}/>
        <polygon points="746,272 778,310 746,348 714,310" fill="#ffffff" ${FINE}/>
        <path d="M 746 234 L 746 272 M 746 348 L 746 386 M 670 310 L 714 310 M 778 310 L 822 310" fill="none" ${FINE}/>
      </g>

      <!-- Flowing Asymmetrical Warrior Cape Billowing Behind to Left -->
      <path d="M 382 368 C 282 396 196 492 158 666 C 234 696 316 686 388 648 L 434 452 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Long Back Hair -->
      <path d="M 382 214 C 354 268 354 364 382 414 L 528 414 C 556 364 556 268 528 214 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Warrior Boots & Pleated Trousers -->
      <path d="M 378 510 L 352 642 L 444 642 L 454 532 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 510 L 558 642 L 466 642 L 456 532 Z" fill="#ffffff" ${LINE}/>
      <!-- Tall High Warrior Boots -->
      <path d="M 358 628 L 434 628 L 430 748 C 430 762 342 762 342 742 L 350 718 Z" fill="#ffffff" ${LINE}/>
      <path d="M 476 628 L 552 628 L 560 718 L 568 742 C 568 762 480 762 480 748 Z" fill="#ffffff" ${LINE}/>
      <!-- Boot cuff trim -->
      <path d="M 354 656 L 434 656 M 476 656 L 556 656" fill="none" ${THIN}/>

      <!-- Heroic Arms (left poised on belt, right lifting Dragon Gem!) -->
      <path d="M 382 384 C 326 414 298 468 318 506 C 334 528 368 522 394 498 L 388 474 C 362 484 350 478 354 462 C 358 442 374 426 398 416 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 384 C 584 394 644 384 686 356 C 708 342 722 368 698 388 C 648 424 584 434 518 422 Z" fill="#ffffff" ${LINE}/>

      <!-- High-Collared Belted Warrior Tunic & Shoulder Guard -->
      <path d="M 392 366 C 424 354 486 354 518 366 L 534 522 C 484 540 426 540 376 522 Z" fill="#ffffff" ${LINE}/>
      <!-- Diagonal wrap sash across chest -->
      <path d="M 402 366 L 516 492 L 526 462 L 428 360 Z" fill="#ffffff" ${THIN}/>
      <!-- Sculpted shoulder armor guard -->
      <path d="M 374 366 C 354 382 354 416 384 422 C 406 424 414 400 404 374 Z" fill="#ffffff" ${LINE}/>
      <!-- Thick Warrior Belt with Round Medallion Buckle -->
      <path d="M 380 482 Q 455 504 530 482 L 534 522 Q 455 544 376 522 Z" fill="#ffffff" ${LINE}/>
      <circle cx="455" cy="508" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="455" cy="508" r="10" fill="#ffffff" ${FINE}/>

      <!-- Neck & Focused Bold Face -->
      <path d="M 436 312 L 434 366 Q 455 378 476 366 L 474 312 Z" fill="#ffffff" ${LINE}/>
      <path d="M 384 234 C 382 178 416 154 455 154 C 494 154 528 178 526 234 C 524 286 488 324 455 326 C 422 324 386 286 384 234 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek hair strands framing face under hat -->
      <path d="M 382 214 L 368 296 C 386 294 398 274 402 238 Z" fill="#ffffff" ${LINE}/>
      <path d="M 528 214 L 542 296 C 524 294 512 274 508 238 Z" fill="#ffffff" ${LINE}/>

      <!-- ICONIC WIDE POINTED WOVEN CONICAL HAT! -->
      <g>
        <!-- Wide sweeping brim underside -->
        <path d="M 228 202 Q 455 244 682 202 Q 455 170 228 202 Z" fill="#ffffff" ${LINE}/>
        <!-- Pointed tiered conical crown -->
        <path d="M 228 202 L 368 124 L 408 112 L 455 46 L 502 112 L 542 124 L 682 202 Q 455 170 228 202 Z" fill="#ffffff" ${LINE}/>
        <!-- Woven horizontal tier lines -->
        <path d="M 368 124 Q 455 144 542 124 M 302 162 Q 455 184 608 162" fill="none" ${THIN}/>
        <path d="M 455 46 L 455 180 M 408 112 L 352 190 M 502 112 L 558 190" fill="none" ${FINE}/>
      </g>

      <!-- Bold Determined Raya Face -->
      ${eye(422, 244, -1, { rx: 16, ry: 15, gx: 3, gy: 0, wing: 13, browDy: -22, browArch: 7, tilt: 3 })}
      ${eye(488, 244, 1, { rx: 16, ry: 15, gx: 3, gy: 0, wing: 13, browDy: -22, browArch: 7, tilt: 3 })}
      <path d="M 454 266 Q 460 274 452 278" fill="none" stroke="#2b2236" stroke-width="5" stroke-linecap="round"/>
      <path d="M 434 294 Q 456 306 478 292" fill="none" stroke="#2b2236" stroke-width="6.5" stroke-linecap="round"/>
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

      <!-- Sweeping Aurora Sky Ribbon Bands -->
      <path d="M -10 112 C 190 54 340 162 540 112 C 720 68 850 138 1010 92 L 1010 156 C 850 202 720 132 540 176 C 340 226 190 118 -10 176 Z" fill="#ffffff" ${THIN}/>

      <!-- Giant Ornate Snowflakes & Aurora Stars -->
      ${snowflake(154, 178, 86, LINE)}
      ${snowflake(852, 168, 82, LINE)}
      ${star4(294, 96, 30, 0.32, FINE)}
      ${star4(716, 98, 30, 0.32, FINE)}
      ${star4(878, 368, 36, 0.32, THIN)}
      ${star4(116, 384, 34, 0.32, THIN)}

      <!-- Jagged Snowy Mountain Peak Under the Palace -->
      <path d="M -10 735 L 154 574 L 256 632 L 380 510 L 620 510 L 758 624 L 866 556 L 1010 720 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Faceted mountain ridge crease lines -->
      <path d="M 154 574 L 188 790 M 866 556 L 822 790 M 256 632 L 310 790 M 758 624 L 704 790" fill="none" ${THIN}/>

      <!-- Far Left & Right Sharp Faceted Ice Crystal Needles -->
      <path d="M 226 556 L 266 254 L 308 336 L 314 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 266 254 L 268 556" fill="none" ${FINE}/>
      <path d="M 774 556 L 734 254 L 692 336 L 686 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 734 254 L 732 556" fill="none" ${FINE}/>

      <!-- Mid Left & Right Tall Crystal Spires -->
      <path d="M 310 556 L 310 342 L 366 158 L 422 342 L 422 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 366 158 L 366 556" fill="none" ${FINE}/>
      <path d="M 578 556 L 578 342 L 634 158 L 690 342 L 690 556 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 158 L 634 556" fill="none" ${FINE}/>

      <!-- SOARING CENTRAL FACETED CRYSTAL SPIRE! -->
      <path d="M 418 396 L 444 218 L 500 44 L 556 218 L 582 396 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 44 L 500 396 M 444 218 L 500 264 L 556 218" fill="none" ${THIN}/>
      <!-- Center spire crystal diamond crown -->
      <path d="M 500 132 L 522 174 L 500 214 L 478 174 Z" fill="#ffffff" ${THIN}/>

      <!-- Grand Arched Palace Main Hall -->
      <path d="M 330 356 L 500 278 L 670 356 L 670 598 L 330 598 Z" fill="#ffffff" ${LINE}/>
      <!-- Flanking pointed ice windows -->
      <path d="M 362 478 L 362 418 Q 384 384 406 418 L 406 478 Z" fill="#ffffff" ${THIN}/>
      <path d="M 594 478 L 594 418 Q 616 384 638 418 L 638 478 Z" fill="#ffffff" ${THIN}/>

      <!-- Grand Arched Snowflake Rose-Window & Balcony! -->
      <circle cx="500" cy="392" r="64" fill="#ffffff" ${LINE}/>
      ${snowflake(500, 392, 48, FINE)}
      <!-- Scalloped Crystal Balcony Railing -->
      <path d="M 338 486 L 662 486 L 646 534 L 354 534 Z" fill="#ffffff" ${LINE}/>
      <path d="M 388 486 L 388 534 M 444 486 L 444 534 M 500 486 L 500 534 M 556 486 L 556 534 M 612 486 L 612 534" fill="none" ${FINE}/>

      <!-- Tall Pointed Gothic Crystal Double Doors -->
      <path d="M 448 600 L 448 552 Q 500 502 552 552 L 552 600 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 526 L 500 600" fill="none" ${THIN}/>

      <!-- Sweeping Curved Crystal Ice Staircase spiraling up the mountain! -->
      <path d="M 448 598 C 362 612 246 648 164 736 L 284 756 C 344 686 436 654 552 632 L 552 598 Z" fill="#ffffff" ${LINE}/>
      <!-- Stepped ice stair treads -->
      <path d="M 442 608 L 506 634 M 384 624 L 442 652 M 326 646 L 386 676 M 268 674 L 332 706 M 212 708 L 282 742" fill="none" ${THIN}/>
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

      <!-- Star-Tipped Fairy Magic Wand Arcing Behind Left -->
      <path d="M 106 544 L 222 252" fill="none" stroke="#2b2236" stroke-width="14" stroke-linecap="round"/>
      ${star5(234, 212, 66, LINE)}
      <!-- Floating Royal Hearts & Magic Sparkles -->
      ${heart(824, 194, 52, LINE)}
      ${star4(142, 344, 34, 0.34, THIN)}
      ${star4(878, 356, 40, 0.34, THIN)}
      ${star4(752, 108, 28, 0.34, FINE)}
      ${heart(166, 654, 34, THIN)}
      ${heart(856, 654, 34, THIN)}

      <!-- Sparkling Jeweled Princess Tiara Crowned Above! -->
      <g>
        <!-- Tiara 5 graceful scrolled peaks -->
        <path d="M 328 242 L 298 152 L 386 196 L 424 116 L 500 176 L 576 116 L 614 196 L 702 152 L 672 242 Z" fill="#ffffff" ${LINE}/>
        <path d="M 436 176 L 500 78 L 564 176 L 500 198 Z" fill="#ffffff" ${LINE}/>
        <!-- Pearls atop every peak -->
        <circle cx="294" cy="136" r="20" fill="#ffffff" ${LINE}/>
        <circle cx="422" cy="100" r="22" fill="#ffffff" ${LINE}/>
        <circle cx="500" cy="62" r="26" fill="#ffffff" ${LINE}/>
        <circle cx="578" cy="100" r="22" fill="#ffffff" ${LINE}/>
        <circle cx="706" cy="136" r="20" fill="#ffffff" ${LINE}/>
        <!-- Curved Tiara Band -->
        <path d="M 318 238 Q 500 266 682 238 L 692 284 Q 500 314 308 284 Z" fill="#ffffff" ${LINE}/>
        <!-- Center Heart Jewel & Side Diamonds -->
        ${heart(500, 194, 32, THIN)}
        <polygon points="392,196 414,224 392,250 370,224" fill="#ffffff" ${FINE}/>
        <polygon points="608,196 630,224 608,250 586,224" fill="#ffffff" ${FINE}/>
        <circle cx="386" cy="272" r="14" fill="#ffffff" ${FINE}/>
        <circle cx="500" cy="278" r="16" fill="#ffffff" ${FINE}/>
        <circle cx="614" cy="272" r="14" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Plush Tasseled Royal Velvet Cushion -->
      <g>
        <!-- Left & Right big bouncy corner tassels -->
        <path d="M 164 624 C 118 634 86 672 96 716 C 122 728 158 712 174 680 Z" fill="#ffffff" ${LINE}/>
        <circle cx="154" cy="638" r="18" fill="#ffffff" ${THIN}/>
        <path d="M 836 624 C 882 634 914 672 904 716 C 878 728 842 712 826 680 Z" fill="#ffffff" ${LINE}/>
        <circle cx="846" cy="638" r="18" fill="#ffffff" ${THIN}/>

        <!-- Main plush pillow body -->
        <path d="M 176 568 Q 500 518 824 568 C 864 606 860 688 806 720 Q 500 772 194 720 C 140 688 136 606 176 568 Z" fill="#ffffff" ${LINE}/>
        <!-- Braided trim seam curving around pillow -->
        <path d="M 174 646 Q 500 704 826 646" fill="none" ${THIN}/>
        <path d="M 224 584 Q 254 612 246 638 M 776 584 Q 746 612 754 638" fill="none" ${FINE}/>
      </g>

      <!-- Elegant High-Heeled Crystal Glass Slipper Resting Proudly on Cushion! -->
      <g>
        <!-- Graceful slipper outer silhouette with slender stiletto heel -->
        <path d="M 262 558 C 254 510 306 474 378 492 C 446 508 518 468 584 376 C 618 328 672 324 696 368 C 718 408 712 486 714 598 L 672 598 L 656 476 C 602 528 534 592 436 602 C 354 610 272 596 262 558 Z" fill="#ffffff" ${LINE}/>
        <!-- Inner crystal opening & footbed curve -->
        <path d="M 358 498 C 434 522 522 480 592 384 C 616 352 652 356 660 392 C 666 420 622 484 552 528 C 482 570 394 570 338 542 Z" fill="#ffffff" ${THIN}/>
        <!-- Crystal facet shine lines on glass slipper -->
        <path d="M 306 544 L 348 516 M 472 574 L 518 544 M 622 444 L 664 414" fill="none" ${FINE}/>
        <!-- Cute Faceted Heart Topper at Toe! -->
        ${heart(354, 466, 38, LINE)}
        ${heart(354, 468, 16, FINE)}
      </g>
    </svg>`
  }
];
