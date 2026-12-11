// Hand-crafted authentic PAW Patrol SVG coloring pages (1000x800)
// Crisp closed paths, natural cartoon puppy anatomy, varied lively poses, and clean painter-order occlusion

const LINE = 'stroke="#2b2236" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"';
const THIN = 'stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"';
const FINE = 'stroke="#2b2236" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';

function f(n) {
  return Math.round(n * 10) / 10;
}

// Expressive big PAW Patrol cartoon eye (sclera + colorable iris + pupil + highlights + optional lashes)
function pupEye(cx, cy, { rx = 24, ry = 29, lx = 3, ly = 1, lashes = 0 } = {}) {
  const irx = f(rx * 0.72);
  const iry = f(ry * 0.74);
  const prx = f(rx * 0.44);
  const pry = f(ry * 0.48);
  const ix = f(cx + lx);
  const iy = f(cy + ly);
  const px = f(cx + lx * 1.15);
  const py = f(cy + ly * 1.15);
  const h1x = f(px - rx * 0.24);
  const h1y = f(py - ry * 0.26);
  const h1r = f(Math.max(4.5, rx * 0.25));
  const h2x = f(px + rx * 0.24);
  const h2y = f(py + ry * 0.22);
  const h2r = f(Math.max(2.2, rx * 0.11));
  let lashSvg = '';
  if (lashes === -1) {
    lashSvg = `
      <path d="M ${f(cx - rx * 0.85)} ${f(cy - ry * 0.42)} Q ${f(cx - rx * 1.25)} ${f(cy - ry * 0.65)} ${f(cx - rx * 1.38)} ${f(cy - ry * 0.92)}" fill="none" ${FINE}/>
      <path d="M ${f(cx - rx * 0.55)} ${f(cy - ry * 0.78)} Q ${f(cx - rx * 0.86)} ${f(cy - ry * 1.1)} ${f(cx - rx * 0.96)} ${f(cy - ry * 1.34)}" fill="none" ${FINE}/>`;
  } else if (lashes === 1) {
    lashSvg = `
      <path d="M ${f(cx + rx * 0.85)} ${f(cy - ry * 0.42)} Q ${f(cx + rx * 1.25)} ${f(cy - ry * 0.65)} ${f(cx + rx * 1.38)} ${f(cy - ry * 0.92)}" fill="none" ${FINE}/>
      <path d="M ${f(cx + rx * 0.55)} ${f(cy - ry * 0.78)} Q ${f(cx + rx * 0.86)} ${f(cy - ry * 1.1)} ${f(cx + rx * 0.96)} ${f(cy - ry * 1.34)}" fill="none" ${FINE}/>`;
  }
  return `<g>
      <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="#ffffff" stroke="#2b2236" stroke-width="7"/>
      <ellipse cx="${ix}" cy="${iy}" rx="${irx}" ry="${iry}" fill="#ffffff" stroke="#2b2236" stroke-width="6"/>
      <ellipse cx="${px}" cy="${py}" rx="${prx}" ry="${pry}" fill="#2b2236"/>
      <circle cx="${h1x}" cy="${h1y}" r="${h1r}" fill="#ffffff"/>
      <circle cx="${h2x}" cy="${h2y}" r="${h2r}" fill="#ffffff"/>${lashSvg}
    </g>`;
}

// Crisp closed 5-pointed star
function star(cx, cy, r, ir, strokeAttr = THIN, rotDeg = -90) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = ((rotDeg + i * 36) * Math.PI) / 180;
    const rad = i % 2 === 0 ? r : ir;
    pts.push(`${f(cx + Math.cos(a) * rad)} ${f(cy + Math.sin(a) * rad)}`);
  }
  return `<path d="M ${pts[0]} L ${pts.slice(1).join(' L ')} Z" fill="#ffffff" ${strokeAttr}/>`;
}

// Authentic PAW Patrol crest shield outline (closed path)
function shieldD(cx, cy, w, h) {
  const hw = w / 2;
  const top = cy - h * 0.48;
  const shoulderY = cy - h * 0.34;
  const midY = cy + h * 0.08;
  const bot = cy + h * 0.52;
  return `M ${f(cx - hw)} ${f(shoulderY)} Q ${f(cx - hw * 0.52)} ${f(top - h * 0.06)} ${f(cx)} ${f(top + h * 0.04)} Q ${f(cx + hw * 0.52)} ${f(top - h * 0.06)} ${f(cx + hw)} ${f(shoulderY)} L ${f(cx + hw * 0.94)} ${f(midY)} C ${f(cx + hw * 0.88)} ${f(cy + h * 0.34)} ${f(cx + hw * 0.42)} ${f(bot - h * 0.06)} ${f(cx)} ${f(bot)} C ${f(cx - hw * 0.42)} ${f(bot - h * 0.06)} ${f(cx - hw * 0.88)} ${f(cy + h * 0.34)} ${f(cx - hw * 0.94)} ${f(midY)} Z`;
}

// Authentic 4-toe + 3-lobed paw print centered at (cx, cy) with radius scale s
function pawPrint(cx, cy, s = 1, strokeAttr = THIN) {
  const px = (x) => f(cx + x * s);
  const py = (y) => f(cy + y * s);
  return `<g>
      <ellipse cx="${px(-26)}" cy="${py(-10)}" rx="${f(7.5 * s)}" ry="${f(11 * s)}" transform="rotate(-24 ${px(-26)} ${py(-10)})" fill="#ffffff" ${strokeAttr}/>
      <ellipse cx="${px(-9)}" cy="${py(-22)}" rx="${f(8 * s)}" ry="${f(11.5 * s)}" transform="rotate(-8 ${px(-9)} ${py(-22)})" fill="#ffffff" ${strokeAttr}/>
      <ellipse cx="${px(9)}" cy="${py(-22)}" rx="${f(8 * s)}" ry="${f(11.5 * s)}" transform="rotate(8 ${px(9)} ${py(-22)})" fill="#ffffff" ${strokeAttr}/>
      <ellipse cx="${px(26)}" cy="${py(-10)}" rx="${f(7.5 * s)}" ry="${f(11 * s)}" transform="rotate(24 ${px(26)} ${py(-10)})" fill="#ffffff" ${strokeAttr}/>
      <path d="M ${px(-22)} ${py(17)} C ${px(-25)} ${py(3)} ${px(-15)} ${py(-6)} ${px(0)} ${py(-6)} C ${px(15)} ${py(-6)} ${px(25)} ${py(3)} ${px(22)} ${py(17)} C ${px(19)} ${py(28)} ${px(9)} ${py(30)} ${px(0)} ${py(25)} C ${px(-9)} ${py(30)} ${px(-19)} ${py(28)} ${px(-22)} ${py(17)} Z" fill="#ffffff" ${strokeAttr}/>
    </g>`;
}

// Fluffy cartoon cloud centered around (cx, cy) with scale s
function cloud(cx, cy, s = 1, strokeAttr = LINE) {
  const x = (dx) => f(cx + dx * s);
  const y = (dy) => f(cy + dy * s);
  return `<path d="M ${x(-68)} ${y(26)} C ${x(-94)} ${y(26)} ${x(-98)} ${y(-10)} ${x(-68)} ${y(-18)} C ${x(-66)} ${y(-52)} ${x(-22)} ${y(-64)} ${x(6)} ${y(-44)} C ${x(28)} ${y(-68)} ${x(78)} ${y(-54)} ${x(80)} ${y(-18)} C ${x(106)} ${y(-12)} ${x(108)} ${y(26)} ${x(74)} ${y(26)} Z" fill="#ffffff" ${strokeAttr}/>`;
}

// Cute cartoon triangle-rounded puppy nose
function pupNose(cx, cy, w = 44, h = 28) {
  const hw = w / 2;
  const hh = h / 2;
  return `<g>
      <path d="M ${f(cx - hw)} ${f(cy - hh * 0.45)} C ${f(cx - hw)} ${f(cy - hh * 1.15)} ${f(cx + hw)} ${f(cy - hh * 1.15)} ${f(cx + hw)} ${f(cy - hh * 0.45)} C ${f(cx + hw)} ${f(cy + hh * 0.45)} ${f(cx + hw * 0.32)} ${f(cy + hh * 1.05)} ${f(cx)} ${f(cy + hh * 1.05)} C ${f(cx - hw * 0.32)} ${f(cy + hh * 1.05)} ${f(cx - hw)} ${f(cy + hh * 0.45)} ${f(cx - hw)} ${f(cy - hh * 0.45)} Z" fill="#2b2236"/>
      <ellipse cx="${f(cx - hw * 0.28)}" cy="${f(cy - hh * 0.42)}" rx="${f(hw * 0.26)}" ry="${f(hh * 0.22)}" fill="#ffffff"/>
    </g>`;
}

export const PAW_PATROL_PAGES = [
  // 1. RESCUE LOOKOUT TOWER
  {
    id: 'paw-lookout',
    theme: 'paw-patrol',
    title: 'Rescue Lookout Tower',
    emoji: '🗼',
    accent: '#cce6ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sunny Adventure Bay Sky -->
      <circle cx="132" cy="126" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 132 50 L 143 72 L 121 72 Z" fill="#ffffff" ${THIN}/>
      <path d="M 132 202 L 143 180 L 121 180 Z" fill="#ffffff" ${THIN}/>
      <path d="M 56 126 L 78 115 L 78 137 Z" fill="#ffffff" ${THIN}/>
      <path d="M 208 126 L 186 115 L 186 137 Z" fill="#ffffff" ${THIN}/>
      <path d="M 78 72 L 100 83 L 88 97 Z" fill="#ffffff" ${THIN}/>
      <path d="M 186 72 L 176 97 L 164 83 Z" fill="#ffffff" ${THIN}/>
      <path d="M 78 180 L 88 155 L 100 169 Z" fill="#ffffff" ${THIN}/>
      <path d="M 186 180 L 164 169 L 176 155 Z" fill="#ffffff" ${THIN}/>

      ${cloud(148, 312, 0.85)}
      ${cloud(822, 168, 0.92)}

      <!-- Distant Bay Horizon Hills -->
      <path d="M -10 618 Q 220 554 460 598 Q 740 638 1010 578 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Slide Back Wrap (smoothly exits deck collar and goes behind shaft on the left!) -->
      <path d="M 378 320 C 258 342 242 422 322 466 L 352 428 C 304 404 314 374 384 358 Z" fill="#ffffff" ${LINE}/>

      <!-- Tall Slender Tapered Cylindrical Lookout Shaft -->
      <path d="M 358 666 L 386 300 L 504 300 L 532 666 Q 445 696 358 666 Z" fill="#ffffff" ${LINE}/>
      <!-- Shaft Base Collar Ring -->
      <path d="M 342 652 Q 445 680 548 652 L 558 686 Q 445 718 332 686 Z" fill="#ffffff" ${LINE}/>

      <!-- Front Curved Glass Elevator Tube -->
      <rect x="422" y="308" width="46" height="254" rx="18" fill="#ffffff" ${THIN}/>
      <!-- Elevator Car Window inside Tube -->
      <rect x="429" y="458" width="32" height="54" rx="10" fill="#ffffff" ${FINE}/>
      <path d="M 434 478 L 456 478" fill="none" ${FINE}/>

      <!-- Arched Lookout Entry Door at Base -->
      <path d="M 402 674 L 402 602 C 402 568 488 568 488 602 L 488 674 Q 445 686 402 674 Z" fill="#ffffff" ${LINE}/>
      <path d="M 445 576 L 445 678" fill="none" ${FINE}/>
      <circle cx="430" cy="634" r="6" fill="#2b2236"/>
      <circle cx="460" cy="634" r="6" fill="#2b2236"/>

      <!-- Slide Support Legs (behind front slide chute) -->
      <path d="M 624 552 L 644 656 L 668 656 L 648 548 Z" fill="#ffffff" ${THIN}/>
      <path d="M 738 614 L 748 668 L 770 668 L 760 612 Z" fill="#ffffff" ${THIN}/>

      <!-- Clean Sweeping Spiral Slide (curving gracefully across front and down to the right!) -->
      <path d="M 322 466 C 412 518 552 514 646 566 C 712 602 754 636 818 634 C 844 634 854 668 824 676 C 742 692 676 644 606 604 C 518 554 388 558 308 504 C 282 486 292 452 322 466 Z" fill="#ffffff" ${LINE}/>
      <!-- Slide Inner Chute Rim Line (for clean 3D depth) -->
      <path d="M 330 486 C 416 534 548 532 634 580 C 696 614 744 654 814 654" fill="none" ${FINE}/>

      <!-- Wide Saucer-Shaped Observation Deck Underside Funnel -->
      <path d="M 244 268 L 646 268 C 618 310 562 324 504 326 L 386 326 C 328 324 272 310 244 268 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Saucer Panoramic Window Band -->
      <path d="M 246 184 L 644 184 C 660 208 660 244 644 266 L 246 266 C 230 244 230 208 246 184 Z" fill="#ffffff" ${LINE}/>
      <!-- Panoramic Curved Windows (3 wide bays) -->
      <path d="M 268 198 L 366 198 L 366 250 L 268 250 C 256 234 256 214 268 198 Z" fill="#ffffff" ${THIN}/>
      <rect x="386" y="198" width="118" height="52" rx="10" fill="#ffffff" ${THIN}/>
      <path d="M 524 198 L 622 198 C 634 214 634 234 622 250 L 524 250 Z" fill="#ffffff" ${THIN}/>

      <!-- Iconic Red Saucer Deck Rim Belt -->
      <path d="M 218 252 Q 445 276 672 252 C 680 266 674 282 656 286 Q 445 312 234 286 C 216 282 210 266 218 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Domed Saucer Roof -->
      <path d="M 224 186 Q 445 96 666 186 Q 445 204 224 186 Z" fill="#ffffff" ${LINE}/>
      <!-- Roof Trim Band -->
      <path d="M 294 156 Q 445 128 596 156" fill="none" ${THIN}/>

      <!-- Oversized Iconic Periscope on Roof -->
      <path d="M 418 144 L 424 72 C 424 44 468 42 508 50 L 522 96 L 468 94 L 472 144 Q 445 138 418 144 Z" fill="#ffffff" ${LINE}/>
      <!-- Periscope Big Front Lens -->
      <ellipse cx="520" cy="73" rx="22" ry="26" fill="#ffffff" ${LINE}/>
      <ellipse cx="522" cy="73" rx="11" ry="14" fill="#ffffff" ${FINE}/>

      <!-- Bold PAW Patrol Shield Badge Centered on Front Deck Rim! -->
      <path d="${shieldD(445, 314, 126, 134)}" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(445, 314, 98, 106)}" fill="#ffffff" ${THIN}/>
      ${pawPrint(445, 318, 1.05, FINE)}

      <!-- Winding Front Path -->
      <path d="M 402 678 C 382 724 316 762 272 810 L 522 810 C 504 756 492 716 488 678 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Adventure Bay Bushes (tucked neatly beside tower & slide exit) -->
      <path d="M 78 688 C 58 688 54 652 82 638 C 84 606 130 598 152 622 C 178 602 222 618 220 652 C 242 658 242 688 216 688 Z" fill="#ffffff" ${LINE}/>
      <path d="M 852 722 C 834 722 830 688 856 676 C 858 648 898 640 918 662 C 942 644 980 660 978 690 C 994 696 994 722 970 722 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 2. CHASE (POLICE PUP) — Heroic 3/4 German Shepherd with Megaphone & Pup-Pack
  {
    id: 'paw-chase',
    theme: 'paw-patrol',
    title: 'Chase (Police Pup)',
    emoji: '🚔',
    accent: '#b8d8ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ground Hill -->
      <path d="M -10 666 Q 480 626 1010 668 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Hero Stars & Sound Waves -->
      ${star(142, 168, 46, 20, LINE)}
      ${star(864, 178, 46, 20, LINE)}
      <path d="M 106 392 Q 86 420 106 448 M 80 374 Q 52 420 80 466" fill="none" ${THIN}/>

      <!-- Decorative Paw Print on Ground Right -->
      ${pawPrint(834, 560, 1.35, THIN)}

      <!-- Bushy German Shepherd Tail Sweeping Up Left -->
      <path d="M 326 576 C 242 582 184 534 182 472 C 180 436 220 432 238 462 C 258 494 286 520 338 524 Z" fill="#ffffff" ${LINE}/>

      <!-- Deployed Police Megaphone & Pup-Pack on Back -->
      <path d="M 272 440 L 146 378 L 138 468 L 270 486 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="142" cy="423" rx="16" ry="45" fill="#ffffff" ${THIN}/>
      <path d="M 276 436 C 274 398 324 388 372 414 L 386 520 L 296 526 C 276 502 276 468 276 436 Z" fill="#ffffff" ${LINE}/>
      <rect x="294" y="454" width="54" height="36" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Curved Hind Thigh & Back Paw (natural puppy sitting/ready haunch!) -->
      <path d="M 330 532 C 282 558 276 644 334 676 L 404 676 C 414 634 402 568 370 538 Z" fill="#ffffff" ${LINE}/>
      <path d="M 308 666 C 302 642 346 632 396 646 C 416 656 416 692 384 696 L 328 696 C 308 696 304 680 308 666 Z" fill="#ffffff" ${LINE}/>

      <!-- Compact Athletic Police Vest Body (3/4 turned slightly right!) -->
      <path d="M 366 436 C 344 504 358 594 422 628 L 578 622 C 626 588 634 494 596 426 Z" fill="#ffffff" ${LINE}/>
      <!-- Vest Zipper, Pockets & Trim -->
      <path d="M 498 460 L 508 622 L 542 620 L 532 458 Z" fill="#ffffff" ${THIN}/>
      <rect x="386" y="514" width="76" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="554" y="510" width="52" height="54" rx="12" fill="#ffffff" ${THIN}/>

      <!-- Far Front Leg (Natural curved stride forward-right!) -->
      <path d="M 552 552 C 578 588 596 632 598 676 L 656 672 C 652 616 634 562 602 526 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 666 C 594 646 654 642 686 664 C 698 674 692 702 662 704 L 604 704 C 584 704 582 682 588 666 Z" fill="#ffffff" ${LINE}/>
      <path d="M 638 676 L 642 700 M 664 676 L 668 698" fill="none" ${FINE}/>

      <!-- Near Front Leg (Organic curved shoulder -> tapered forearm -> plump paw!) -->
      <path d="M 412 542 C 396 588 416 640 416 688 L 484 688 C 488 638 490 584 474 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 408 682 C 412 658 476 656 508 678 C 520 690 512 716 482 718 L 424 718 C 402 718 402 698 408 682 Z" fill="#ffffff" ${LINE}/>
      <path d="M 456 690 L 458 714 M 484 690 L 486 712" fill="none" ${FINE}/>

      <!-- Curved Police Collar & Star Shield Pup-Tag -->
      <path d="M 382 418 Q 504 464 606 416 L 600 456 Q 504 500 390 456 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(520, 496, 76, 86)}" fill="#ffffff" ${LINE}/>
      ${star(520, 496, 22, 9, FINE)}

      <!-- Tall Alert Pointed German Shepherd Ears -->
      <!-- Back Right Ear -->
      <path d="M 594 252 C 626 178 676 112 704 106 C 708 158 684 238 644 294 Z" fill="#ffffff" ${LINE}/>
      <path d="M 612 246 C 636 192 668 148 684 140 C 684 178 666 232 636 272 Z" fill="#ffffff" ${THIN}/>
      <!-- Near Left Ear -->
      <path d="M 378 274 C 334 198 302 122 292 98 C 344 108 406 168 438 228 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 256 C 350 202 326 154 318 134 C 354 144 394 186 418 228 Z" fill="#ffffff" ${THIN}/>

      <!-- Expressive 3/4 German Shepherd Head -->
      <path d="M 366 306 C 362 222 426 180 512 182 C 594 184 646 226 648 298 C 668 320 676 356 654 388 C 632 422 574 446 502 444 C 414 442 368 388 366 306 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic German Shepherd Mask & Tan Cheek/Muzzle Fur Marking -->
      <path d="M 412 374 C 402 336 446 318 498 326 C 534 302 608 302 648 332 C 674 352 664 402 618 422 C 566 444 452 444 418 404 C 412 394 414 384 412 374 Z" fill="#ffffff" ${THIN}/>
      <!-- Cute Shepherd Tan Eyebrow Dots -->
      <ellipse cx="478" cy="248" rx="19" ry="11" transform="rotate(-10 478 248)" fill="#ffffff" ${FINE}/>
      <ellipse cx="590" cy="248" rx="17" ry="10" transform="rotate(10 590 248)" fill="#ffffff" ${FINE}/>

      <!-- Peaked Police Officer Cap with Gold Star Crest -->
      <path d="M 392 192 L 372 108 Q 508 62 634 106 L 618 190 Z" fill="#ffffff" ${LINE}/>
      <path d="M 388 182 Q 508 158 622 182 L 626 212 Q 508 188 384 212 Z" fill="#ffffff" ${LINE}/>
      <!-- Curved Police Cap Visor -->
      <path d="M 384 208 Q 518 182 652 212 C 638 248 566 254 494 246 C 436 240 398 228 384 208 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Badge Emblem -->
      <circle cx="512" cy="138" r="30" fill="#ffffff" ${THIN}/>
      ${star(512, 138, 19, 8, FINE)}

      <!-- Big Expressive PAW Patrol Eyes (looking heroically right) -->
      ${pupEye(478, 298, { rx: 24, ry: 29, lx: 5, ly: 1 })}
      ${pupEye(588, 296, { rx: 21, ry: 27, lx: 4, ly: 1 })}

      <!-- Sculpted Snout Nose & Confident Smile -->
      ${pupNose(570, 346, 48, 30)}
      <path d="M 508 386 Q 558 416 616 382" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 544 396 C 546 426 582 426 586 394 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 3. MARSHALL (FIRE PUP) — Joyful Waving Dalmatian with Authentic Fire Helmet & Hydrant
  {
    id: 'paw-marshall',
    theme: 'paw-patrol',
    title: 'Marshall (Fire Pup)',
    emoji: '🚒',
    accent: '#ffd0d0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Ground Hill -->
      <path d="M -10 668 Q 500 634 1010 668 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Cheerful Fire Hydrant on Right -->
      <rect x="752" y="640" width="124" height="32" rx="12" fill="#ffffff" ${LINE}/>
      <rect x="770" y="502" width="88" height="140" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="734" y="544" width="38" height="34" rx="10" fill="#ffffff" ${LINE}/>
      <rect x="856" y="544" width="38" height="34" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 760 504 Q 814 440 868 504 Z" fill="#ffffff" ${LINE}/>
      <circle cx="814" cy="458" r="14" fill="#ffffff" ${THIN}/>

      <!-- Playful Water Splashes & Star -->
      <path d="M 814 358 C 814 358 842 396 842 414 C 842 430 830 442 814 442 C 798 442 786 430 786 414 C 786 396 814 358 814 358 Z" fill="#ffffff" ${THIN}/>
      <path d="M 876 292 C 876 292 898 322 898 336 C 898 348 888 358 876 358 C 864 358 854 348 854 336 C 854 322 876 292 876 292 Z" fill="#ffffff" ${THIN}/>
      <path d="M 744 294 C 744 294 766 322 766 336 C 766 348 756 358 744 358 C 732 358 722 348 722 336 C 722 322 744 294 744 294 Z" fill="#ffffff" ${THIN}/>
      ${star(142, 186, 44, 19, LINE)}

      <!-- Spotted Wagging Tail on Right -->
      <path d="M 604 592 C 674 584 720 532 722 478 C 724 444 686 442 674 472 C 660 506 636 534 596 544 Z" fill="#ffffff" ${LINE}/>
      <circle cx="688" cy="508" r="13" fill="#ffffff" ${FINE}/>

      <!-- Water-Cannon Pup-Pack Angled Up-Right Clearly Above Hydrant -->
      <path d="M 556 436 C 608 422 656 440 652 490 L 636 538 L 564 528 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 436 L 682 362 L 708 386 L 642 462 Z" fill="#ffffff" ${LINE}/>
      <circle cx="696" cy="374" r="16" fill="#ffffff" ${THIN}/>

      <!-- Seated Curved Hind Leg & Paw -->
      <path d="M 548 544 C 608 558 638 632 598 674 L 528 674 C 522 624 528 574 548 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 554 668 C 558 646 624 644 656 668 C 668 678 662 706 634 708 L 574 708 C 554 708 550 686 554 668 Z" fill="#ffffff" ${LINE}/>
      <circle cx="584" cy="614" r="14" fill="#ffffff" ${FINE}/>

      <!-- Firefighter Rescue Vest Torso (3/4 leaning joyfully left-front) -->
      <path d="M 374 444 C 344 510 356 606 408 648 L 574 648 C 618 606 624 510 592 444 Z" fill="#ffffff" ${LINE}/>
      <!-- Reflective Safety Stripes -->
      <path d="M 362 536 Q 486 554 612 536 L 608 566 Q 486 584 366 566 Z" fill="#ffffff" ${THIN}/>
      <path d="M 372 588 Q 486 606 602 588 L 594 618 Q 486 634 380 618 Z" fill="#ffffff" ${THIN}/>

      <!-- Joyfully Raised Waving Left Front Paw! -->
      <path d="M 382 474 C 324 468 274 434 248 392 C 232 366 266 334 298 358 C 324 378 354 412 404 428 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Spotted Paw Pad Waving -->
      <ellipse cx="262" cy="368" rx="34" ry="26" transform="rotate(-32 262 368)" fill="#ffffff" ${LINE}/>
      <circle cx="246" cy="354" r="7" fill="#ffffff" ${FINE}/>
      <circle cx="264" cy="346" r="7" fill="#ffffff" ${FINE}/>
      <circle cx="280" cy="354" r="7" fill="#ffffff" ${FINE}/>
      <circle cx="326" cy="430" r="12" fill="#ffffff" ${FINE}/>

      <!-- Planted Curved Right Front Leg with Dalmatian Spots -->
      <path d="M 436 548 C 430 600 416 646 418 688 L 486 688 C 492 640 502 592 496 546 Z" fill="#ffffff" ${LINE}/>
      <circle cx="462" cy="616" r="14" fill="#ffffff" ${FINE}/>
      <path d="M 392 682 C 400 656 466 656 496 678 C 506 690 498 716 470 718 L 414 718 C 390 718 386 698 392 682 Z" fill="#ffffff" ${LINE}/>
      <path d="M 420 690 L 418 714 M 448 690 L 446 714" fill="none" ${FINE}/>

      <!-- Curved Collar & Flame Shield Pup-Tag -->
      <path d="M 384 432 Q 486 476 588 432 L 580 472 Q 486 512 392 472 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(472, 506, 74, 84)}" fill="#ffffff" ${LINE}/>
      <path d="M 472 478 C 490 498 494 522 472 534 C 450 522 454 498 472 478 Z" fill="#ffffff" ${FINE}/>

      <!-- Big Bouncing Floppy Spotted Dalmatian Ears -->
      <!-- Left Ear Bouncing Out -->
      <path d="M 358 264 C 288 262 246 334 268 392 C 284 434 342 426 364 374 Z" fill="#ffffff" ${LINE}/>
      <circle cx="304" cy="336" r="16" fill="#ffffff" ${FINE}/>
      <circle cx="322" cy="386" r="13" fill="#ffffff" ${FINE}/>
      <!-- Right Ear Flopping Down -->
      <path d="M 608 268 C 668 286 686 374 656 428 C 636 464 584 446 582 392 Z" fill="#ffffff" ${LINE}/>
      <circle cx="634" cy="356" r="16" fill="#ffffff" ${FINE}/>
      <circle cx="618" cy="408" r="13" fill="#ffffff" ${FINE}/>

      <!-- Lovable Sculpted Dalmatian Head (3/4 slightly left) -->
      <path d="M 342 308 C 344 228 402 188 486 188 C 572 188 624 232 624 312 C 624 396 568 448 482 448 C 402 448 344 410 330 374 C 316 342 328 320 342 308 Z" fill="#ffffff" ${LINE}/>
      <!-- Dalmatian Cheek & Brow Spots -->
      <circle cx="576" cy="364" r="17" fill="#ffffff" ${FINE}/>
      <circle cx="554" cy="242" r="12" fill="#ffffff" ${FINE}/>
      <circle cx="378" cy="396" r="13" fill="#ffffff" ${FINE}/>

      <!-- Authentic Curved Firefighter Helmet with Rear Neck Guard & Shield Crest -->
      <!-- Sweeping Wide Rear Neck-Guard Brim -->
      <path d="M 308 242 C 304 196 392 174 494 176 C 606 178 696 208 694 258 C 692 288 646 298 616 282 C 584 242 406 236 368 268 C 340 278 310 266 308 242 Z" fill="#ffffff" ${LINE}/>
      <!-- High Curved Helmet Dome -->
      <path d="M 352 224 C 350 116 414 78 492 80 C 574 82 634 122 634 228 Q 492 200 352 224 Z" fill="#ffffff" ${LINE}/>
      <!-- Helmet Center Ridge Comb -->
      <path d="M 468 80 C 482 64 510 66 520 84 L 524 148 L 464 148 Z" fill="#ffffff" ${THIN}/>
      <!-- Front Firefighter Shield Crest -->
      <path d="${shieldD(472, 168, 86, 94)}" fill="#ffffff" ${LINE}/>
      ${pawPrint(472, 170, 0.72, FINE)}

      <!-- Big Joyful Cartoon Eyes -->
      ${pupEye(416, 306, { rx: 22, ry: 28, lx: -4, ly: 1 })}
      ${pupEye(528, 308, { rx: 24, ry: 29, lx: -5, ly: 1 })}

      <!-- Sculpted Muzzle, Cute Nose & Wide Open Laughing Tongue-Out Smile! -->
      ${pupNose(448, 354, 46, 28)}
      <path d="M 392 384 Q 454 416 516 386 C 508 432 414 434 392 384 Z" fill="#2b2236"/>
      <path d="M 426 404 C 424 446 476 448 480 404 Q 454 396 426 404 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 4. SKYE (FLYING PUP) — Soaring Cockapoo with Sleek Mechanical Aviator Jetpack Wings!
  {
    id: 'paw-skye',
    theme: 'paw-patrol',
    title: 'Skye (Flying Pup)',
    emoji: '🚁',
    accent: '#ffcce8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Clouds & Twinkling Stars -->
      ${cloud(146, 176, 0.85)}
      ${cloud(828, 172, 0.9)}
      ${cloud(182, 682, 1.05)}
      ${cloud(796, 686, 1.0)}
      ${star(868, 342, 34, 15, THIN)}
      ${star(142, 464, 30, 13, THIN)}

      <!-- Far Sleek Mechanical Aviator Jetpack Wing-Fin (bold swept aircraft airfoil, NOT fairy!) -->
      <path d="M 422 414 L 184 226 C 160 212 132 232 146 258 L 284 446 L 410 456 Z" fill="#ffffff" ${LINE}/>
      <!-- Far Wing Racing Stripe & Aileron Flap -->
      <path d="M 382 414 L 186 258 L 166 276 L 334 434 Z" fill="#ffffff" ${THIN}/>
      <!-- Wingtip Navigation Pod -->
      <ellipse cx="164" cy="242" rx="22" ry="13" transform="rotate(-38 164 242)" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Cockapoo Tail & Trailing Hind Paws in Soaring Flight -->
      <path d="M 278 524 C 232 518 202 474 226 444 C 246 420 288 446 304 494 Z" fill="#ffffff" ${LINE}/>
      <!-- Trailing Back Legs (graceful flying tuck!) -->
      <path d="M 326 558 C 266 592 216 608 188 584 C 166 566 184 532 232 524 L 336 510 Z" fill="#ffffff" ${LINE}/>
      <path d="M 368 576 C 316 624 276 654 244 636 C 218 622 234 584 276 564 L 372 528 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Fitted Flight Vest Torso (angled dynamically in flight!) -->
      <path d="M 322 496 C 358 438 456 398 548 418 C 574 468 552 544 486 574 C 408 608 326 572 322 496 Z" fill="#ffffff" ${LINE}/>
      <!-- Vest Zipper & Trim Band -->
      <path d="M 382 558 Q 478 532 552 466" fill="none" ${THIN}/>

      <!-- Aviator Jetpack Backpack Housing with Twin Jet Thrusters -->
      <path d="M 332 454 C 356 404 426 382 478 408 L 444 492 C 392 508 342 494 332 454 Z" fill="#ffffff" ${LINE}/>
      <!-- Jet Engine Exhaust Nozzle & Speed Puffs -->
      <path d="M 338 468 L 288 486 L 298 518 L 352 496 Z" fill="#ffffff" ${THIN}/>
      <path d="M 268 498 L 218 518 M 276 524 L 236 540" fill="none" ${THIN}/>

      <!-- Near Sleek Mechanical Aviator Jetpack Wing-Fin (wide tapered aircraft wing with flap!) -->
      <path d="M 418 446 L 194 556 C 174 568 182 602 210 604 L 354 584 L 486 488 Z" fill="#ffffff" ${LINE}/>
      <!-- Wing Stripe & Flap Line -->
      <path d="M 424 470 L 222 568 L 240 590 L 446 490 Z" fill="#ffffff" ${THIN}/>
      <!-- Wingtip Pod -->
      <ellipse cx="204" cy="580" rx="22" ry="13" transform="rotate(-24 204 580)" fill="#ffffff" ${THIN}/>

      <!-- Joyful Outstretched Front Paws Gliding Forward! -->
      <!-- Far Front Paw -->
      <path d="M 552 440 C 614 420 676 416 704 446 C 722 466 694 498 646 492 L 548 484 Z" fill="#ffffff" ${LINE}/>
      <!-- Near Front Paw -->
      <path d="M 508 492 C 566 512 628 538 644 574 C 656 600 618 624 576 600 C 542 580 508 552 480 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 574 L 636 588 M 604 592 L 622 606" fill="none" ${FINE}/>

      <!-- Collar & Propeller-Wing Shield Badge -->
      <path d="M 484 412 Q 558 456 592 406 L 598 446 Q 556 494 484 452 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(588, 474, 70, 78)}" fill="#ffffff" ${LINE}/>
      <ellipse cx="588" cy="474" rx="22" ry="7" fill="#ffffff" ${FINE}/>
      <circle cx="588" cy="474" r="7" fill="#ffffff" ${FINE}/>

      <!-- Back Fluffy Wavy Feathered Cockapoo Ear (sweeping back in the breeze) -->
      <path d="M 664 256 C 718 232 764 268 746 312 C 774 334 756 382 714 388 C 724 420 682 436 654 404 Z" fill="#ffffff" ${LINE}/>

      <!-- Sweet Round Cockapoo Head (3/4 right) -->
      <path d="M 470 296 C 470 218 526 174 606 178 C 684 182 728 228 726 298 C 742 322 744 358 722 384 C 696 414 646 432 588 428 C 514 424 470 374 470 296 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Forehead Hair Tuft -->
      <path d="M 594 236 C 608 212 642 212 652 238 C 636 254 608 254 594 236 Z" fill="#ffffff" ${FINE}/>

      <!-- Near Fluffy Wavy Feathered Cockapoo Ear (framing her cheek & flowing back!) -->
      <path d="M 498 258 C 440 248 402 288 422 328 C 392 356 406 404 448 410 C 440 444 486 456 516 426 C 534 406 534 342 518 282 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 314 Q 444 346 462 386" fill="none" ${FINE}/>

      <!-- Iconic Fitted Aviator Helmet Cap with Big Round Flight Goggles Perched on Forehead -->
      <path d="M 476 248 C 478 142 544 102 618 108 C 686 114 728 158 724 246 C 696 218 652 208 602 208 C 546 208 504 220 476 248 Z" fill="#ffffff" ${LINE}/>
      <!-- Goggle Strap -->
      <path d="M 476 196 Q 608 172 726 198 L 724 224 Q 608 198 476 224 Z" fill="#ffffff" ${THIN}/>
      <!-- Big Round Aviator Flight Goggles -->
      <circle cx="574" cy="196" r="44" fill="#ffffff" ${LINE}/>
      <circle cx="574" cy="196" r="26" fill="#ffffff" ${THIN}/>
      <path d="M 560 184 Q 574 176 588 186" fill="none" ${FINE}/>
      <circle cx="672" cy="198" r="42" fill="#ffffff" ${LINE}/>
      <circle cx="672" cy="198" r="24" fill="#ffffff" ${THIN}/>
      <path d="M 658 186 Q 672 178 684 188" fill="none" ${FINE}/>

      <!-- Big Sparkling Eyes with Cute Eyelashes! -->
      ${pupEye(582, 304, { rx: 23, ry: 28, lx: 5, ly: 1, lashes: -1 })}
      ${pupEye(678, 304, { rx: 20, ry: 26, lx: 4, ly: 1, lashes: 1 })}

      <!-- Cute Rosy Cheek, Nose & Sweet Smile -->
      <ellipse cx="546" cy="356" rx="18" ry="11" fill="#ffffff" ${FINE}/>
      ${pupNose(654, 344, 38, 24)}
      <path d="M 608 378 Q 646 404 686 376" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 5. RUBBLE (BUILDER PUP) — Sturdy Stocky English Bulldog with Mini Bulldozer Scoop Behind Him
  {
    id: 'paw-rubble',
    theme: 'paw-patrol',
    title: 'Rubble (Builder Pup)',
    emoji: '🚜',
    accent: '#fff0a8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Construction Dirt Ground -->
      <path d="M -10 662 Q 320 626 650 652 Q 850 668 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Stars -->
      ${star(144, 158, 42, 18, LINE)}
      ${star(864, 166, 42, 18, LINE)}

      <!-- Chunky Mini Bulldozer Parked Cleanly Behind Rubble on Right! -->
      <!-- Bulldozer Body & Exhaust -->
      <rect x="646" y="424" width="24" height="62" rx="8" fill="#ffffff" ${THIN}/>
      <path d="M 594 484 L 748 484 C 774 484 788 504 788 534 L 788 618 L 594 618 Z" fill="#ffffff" ${LINE}/>
      <!-- Bulldozer Caterpillar Tread Track -->
      <rect x="614" y="600" width="182" height="72" rx="36" fill="#ffffff" ${LINE}/>
      <circle cx="652" cy="636" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="705" cy="636" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="758" cy="636" r="20" fill="#ffffff" ${THIN}/>
      <!-- Hydraulic Arm & Chunky Bulldozer Scoop Blade -->
      <path d="M 738 544 L 824 558 L 820 590 L 734 576 Z" fill="#ffffff" ${LINE}/>
      <path d="M 816 516 C 858 518 892 558 906 628 C 912 658 884 676 844 674 L 792 670 C 818 624 824 568 816 516 Z" fill="#ffffff" ${LINE}/>
      <!-- Scoop Teeth -->
      <path d="M 896 638 L 934 656 L 892 670 Z" fill="#ffffff" ${THIN}/>

      <!-- Construction Rocks Mound on Left -->
      <path d="M 76 686 C 68 644 112 620 146 642 C 170 622 214 636 216 672 C 234 676 232 698 208 698 L 94 698 Z" fill="#ffffff" ${LINE}/>

      <!-- Stubby Curled Bulldog Tail -->
      <path d="M 578 584 C 618 578 628 538 598 526 C 580 520 562 540 562 564 Z" fill="#ffffff" ${LINE}/>

      <!-- Sturdy Curved Hind Leg & Paw -->
      <path d="M 522 554 C 578 574 592 648 548 680 L 486 680 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 674 C 512 652 572 650 600 672 C 610 684 602 708 574 710 L 520 710 C 504 710 502 690 508 674 Z" fill="#ffffff" ${LINE}/>

      <!-- Stocky Barrel-Chested Bulldog Builder Vest Body -->
      <path d="M 306 446 C 276 516 288 616 346 654 L 542 654 C 594 616 604 516 572 446 Z" fill="#ffffff" ${LINE}/>
      <!-- Utility Vest Pockets & Center Zip -->
      <rect x="314" y="534" width="76" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="488" y="534" width="74" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="412" y="486" width="44" height="164" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Natural Short Chunky Curved Bulldog Front Legs (sturdy bowed English Bulldog stance!) -->
      <!-- Left Front Leg -->
      <path d="M 326 542 C 282 582 288 640 318 688 L 388 688 C 384 640 394 592 396 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 294 682 C 300 656 372 656 402 680 C 412 692 402 720 372 722 L 316 722 C 290 722 286 700 294 682 Z" fill="#ffffff" ${LINE}/>
      <path d="M 324 694 L 322 718 M 354 694 L 352 718" fill="none" ${FINE}/>

      <!-- Right Front Leg -->
      <path d="M 470 552 C 472 592 482 640 478 688 L 548 688 C 578 640 584 582 540 542 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 680 C 494 656 566 656 572 682 C 580 700 576 722 550 722 L 494 722 C 464 720 454 692 464 680 Z" fill="#ffffff" ${LINE}/>
      <path d="M 508 694 L 510 718 M 538 694 L 540 718" fill="none" ${FINE}/>

      <!-- Collar & Wrench Shield Pup-Tag -->
      <path d="M 326 432 Q 436 476 546 432 L 538 474 Q 436 514 334 474 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(434, 508, 76, 86)}" fill="#ffffff" ${LINE}/>
      <!-- Chunky Wrench Icon inside Tag -->
      <path d="M 426 494 L 442 494 L 442 534 L 426 534 Z" fill="#ffffff" ${FINE}/>
      <path d="M 418 484 C 418 474 450 474 450 484 C 450 496 442 500 434 500 C 426 500 418 496 418 484 Z" fill="#ffffff" ${FINE}/>

      <!-- Small Folded Rose-Shaped Bulldog Ears -->
      <path d="M 304 268 C 254 274 248 334 282 356 C 304 368 322 344 322 312 Z" fill="#ffffff" ${LINE}/>
      <path d="M 564 268 C 614 274 620 334 586 356 C 564 368 546 344 546 312 Z" fill="#ffffff" ${LINE}/>

      <!-- Wide Chubby English Bulldog Head with Broad Cheeks -->
      <path d="M 294 334 C 292 246 352 198 434 198 C 516 198 576 246 574 334 C 588 370 572 418 534 438 C 498 456 370 456 334 438 C 296 418 280 370 294 334 Z" fill="#ffffff" ${LINE}/>

      <!-- Cute Bulldog Fur Eye Patch & Short Broad Muzzle/Jowls -->
      <ellipse cx="372" cy="306" rx="46" ry="38" fill="#ffffff" ${THIN}/>
      <path d="M 326 382 C 324 344 374 334 434 336 C 494 334 544 344 542 382 C 540 430 492 452 434 452 C 376 452 328 430 326 382 Z" fill="#ffffff" ${THIN}/>

      <!-- Ribbed Construction Hard Hat with Paw Emblem -->
      <path d="M 294 232 C 294 128 356 88 434 88 C 512 88 574 128 574 232 Z" fill="#ffffff" ${LINE}/>
      <!-- Hard Hat Center Rib -->
      <path d="M 408 90 L 460 90 L 466 218 L 402 218 Z" fill="#ffffff" ${THIN}/>
      <!-- Hard Hat Front Brim -->
      <path d="M 268 232 Q 434 204 600 232 C 594 266 516 258 434 256 C 352 258 274 266 268 232 Z" fill="#ffffff" ${LINE}/>
      <!-- Paw Emblem Circle on Hard Hat -->
      <circle cx="434" cy="160" r="34" fill="#ffffff" ${LINE}/>
      ${pawPrint(434, 162, 0.62, FINE)}

      <!-- Big Expressive Bulldog Eyes -->
      ${pupEye(374, 306, { rx: 22, ry: 27, lx: -2, ly: 1 })}
      ${pupEye(492, 306, { rx: 22, ry: 27, lx: -2, ly: 1 })}

      <!-- Broad Short Bulldog Nose, Big Happy Grin & Adorable Underbite Tooth! -->
      ${pupNose(432, 356, 54, 30)}
      <path d="M 380 396 Q 434 432 488 396" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <!-- Cute Bulldog Underbite Tooth -->
      <path d="M 396 406 L 412 388 L 420 412 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 6. ROCKY (ECO PUP) — Scruffy Mixed-Breed Pup with Eye Patch, Baseball Cap & Tool!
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

      <!-- Eco Leaves & Sprouts -->
      <path d="M 142 674 L 142 606" fill="none" ${LINE}/>
      <path d="M 142 628 C 102 612 96 574 132 578 C 148 580 148 608 142 628 Z" fill="#ffffff" ${THIN}/>
      <path d="M 142 616 C 182 600 188 562 152 566 C 136 568 136 596 142 616 Z" fill="#ffffff" ${THIN}/>

      <path d="M 852 674 L 852 606" fill="none" ${LINE}/>
      <path d="M 852 628 C 812 612 806 574 842 578 C 858 580 858 608 852 628 Z" fill="#ffffff" ${THIN}/>
      <path d="M 852 616 C 892 600 898 562 862 566 C 846 568 846 596 852 616 Z" fill="#ffffff" ${THIN}/>

      <!-- Floating Eco Leaf-Hearts -->
      <path d="M 134 226 C 118 176 168 144 214 166 C 218 214 176 254 134 226 Z" fill="#ffffff" ${LINE}/>
      <path d="M 138 222 Q 174 196 206 172" fill="none" ${FINE}/>
      <path d="M 862 214 C 878 164 828 132 782 154 C 778 202 820 242 862 214 Z" fill="#ffffff" ${LINE}/>
      <path d="M 858 210 Q 822 184 790 160" fill="none" ${FINE}/>

      <!-- Fluffy Scruffy Tail on Left -->
      <path d="M 358 586 C 282 590 226 540 226 476 C 226 442 266 436 278 466 C 292 496 320 526 364 536 Z" fill="#ffffff" ${LINE}/>

      <!-- Eco Pup-Pack on Back with Mechanical Claw Tool Peeking Out -->
      <path d="M 304 440 C 304 402 354 396 392 422 L 404 524 L 318 526 Z" fill="#ffffff" ${LINE}/>
      <path d="M 318 424 L 258 368 L 280 348 L 338 402 Z" fill="#ffffff" ${THIN}/>
      <path d="M 262 372 C 232 374 218 346 238 326 L 260 346 L 248 318 C 268 302 296 318 286 348 Z" fill="#ffffff" ${THIN}/>

      <!-- Seated Curved Hind Haunch & Paw -->
      <path d="M 358 544 C 306 566 298 648 352 678 L 420 678 Z" fill="#ffffff" ${LINE}/>
      <path d="M 326 668 C 324 644 378 638 416 658 C 432 670 426 698 398 700 L 344 700 C 324 700 322 684 326 668 Z" fill="#ffffff" ${LINE}/>

      <!-- Eco Tool Vest Body (3/4 turned right) -->
      <path d="M 380 444 C 356 508 368 602 422 642 L 584 642 C 626 602 632 508 604 444 Z" fill="#ffffff" ${LINE}/>
      <rect x="400" y="528" width="70" height="58" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="498" y="476" width="40" height="162" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Raised Front Right Paw Holding a Friendly Cartoon Wrench! -->
      <path d="M 578 516 C 626 506 672 480 704 452 L 736 488 C 696 534 636 562 574 562 Z" fill="#ffffff" ${LINE}/>
      <!-- Chunky Classic C-Head Cartoon Wrench Held in Paw -->
      <path d="M 678 442 L 754 372 L 776 396 L 700 466 Z" fill="#ffffff" ${LINE}/>
      <path d="M 744 358 C 756 328 796 322 814 344 L 784 372 L 798 386 L 828 360 C 836 390 806 420 772 412 C 748 406 734 382 744 358 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="716" cy="468" rx="30" ry="26" transform="rotate(-24 716 468)" fill="#ffffff" ${LINE}/>

      <!-- Planted Curved Front Left Leg & Paw -->
      <path d="M 434 552 C 436 602 440 648 434 690 L 498 690 C 502 644 504 596 498 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 684 C 432 660 494 658 524 680 C 534 692 526 718 498 720 L 442 720 C 420 720 420 700 426 684 Z" fill="#ffffff" ${LINE}/>
      <path d="M 472 692 L 474 716 M 500 692 L 502 714" fill="none" ${FINE}/>

      <!-- Collar & Recycling Symbol Shield Tag -->
      <path d="M 396 430 Q 508 474 606 430 L 598 470 Q 508 510 404 470 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(520, 504, 76, 86)}" fill="#ffffff" ${LINE}/>
      <path d="M 520 478 L 544 518 L 496 518 Z" fill="#ffffff" ${FINE}/>

      <!-- Asymmetric Scruffy Mixed-Breed Ears -->
      <!-- Tall Perky Left Ear -->
      <path d="M 390 278 L 310 144 L 444 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 390 258 L 340 176 L 424 216 Z" fill="#ffffff" ${THIN}/>
      <!-- Slightly Tilted Scruffy Right Ear -->
      <path d="M 610 264 L 716 176 L 634 316 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 266 L 682 210 L 634 294 Z" fill="#ffffff" ${THIN}/>

      <!-- Scruffy Mixed-Breed Head with Asymmetric Fluffy Cheek Fur Tufts! -->
      <path d="M 374 308 C 374 228 432 188 512 188 C 594 188 644 232 644 304 L 680 326 L 648 352 L 668 378 L 626 396 C 600 430 556 446 504 446 C 452 446 408 430 384 396 L 340 382 L 362 356 L 328 332 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Cute Eye Patch Marking Around Left Eye -->
      <path d="M 412 310 C 410 268 446 250 482 262 C 512 272 518 318 498 344 C 474 372 414 358 412 310 Z" fill="#ffffff" ${THIN}/>

      <!-- Sporty Baseball Cap with Curved Bill & Recycling Emblem -->
      <path d="M 382 222 C 382 126 438 92 508 92 C 578 92 632 126 632 222 Z" fill="#ffffff" ${LINE}/>
      <path d="M 442 214 C 446 146 472 104 508 94 C 544 104 570 146 574 214 Z" fill="#ffffff" ${THIN}/>
      <!-- Curved Sporty Baseball Cap Brim (tilted slightly right!) -->
      <path d="M 380 218 Q 522 186 678 214 C 696 244 646 260 564 250 C 482 240 412 238 380 218 Z" fill="#ffffff" ${LINE}/>
      <!-- Cap Recycle Patch -->
      <circle cx="514" cy="154" r="26" fill="#ffffff" ${THIN}/>
      <path d="M 514 138 L 528 164 L 500 164 Z" fill="#ffffff" ${FINE}/>

      <!-- Big Expressive Eyes -->
      ${pupEye(464, 306, { rx: 22, ry: 27, lx: 4, ly: 1 })}
      ${pupEye(576, 304, { rx: 21, ry: 26, lx: 4, ly: 1 })}

      <!-- Sculpted Muzzle, Nose & Clever Smile -->
      ${pupNose(544, 352, 44, 28)}
      <path d="M 490 388 Q 538 418 592 384" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 526 398 C 528 424 560 424 564 396 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 7. ZUMA (WATER PUP) — Chill Chocolate Lab Surfing Ocean Waves!
  {
    id: 'paw-zuma',
    theme: 'paw-patrol',
    title: 'Zuma (Water Pup)',
    emoji: '🚤',
    accent: '#ffd8b0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sun -->
      <circle cx="136" cy="132" r="48" fill="#ffffff" ${LINE}/>
      <path d="M 136 54 L 147 76 L 125 76 Z" fill="#ffffff" ${THIN}/>
      <path d="M 136 210 L 147 188 L 125 188 Z" fill="#ffffff" ${THIN}/>
      <path d="M 58 132 L 80 121 L 80 143 Z" fill="#ffffff" ${THIN}/>
      <path d="M 214 132 L 192 121 L 192 143 Z" fill="#ffffff" ${THIN}/>

      <!-- Ocean Bubbles -->
      <circle cx="176" cy="364" r="32" fill="#ffffff" ${LINE}/>
      <circle cx="228" cy="296" r="20" fill="#ffffff" ${THIN}/>
      <circle cx="842" cy="224" r="36" fill="#ffffff" ${LINE}/>
      <circle cx="788" cy="306" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="888" cy="348" r="26" fill="#ffffff" ${THIN}/>

      <!-- Back Ocean Wave Crest -->
      <path d="M -10 564 Q 130 502 270 564 Q 410 626 550 564 Q 690 502 830 564 Q 920 602 1010 564 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Water-Rescue Surfboard Riding the Waves! -->
      <path d="M 186 644 C 242 598 442 586 672 592 C 774 596 846 618 852 642 C 846 676 742 702 536 704 C 338 706 214 680 186 644 Z" fill="#ffffff" ${LINE}/>
      <path d="M 232 646 Q 536 626 814 644" fill="none" ${THIN}/>

      <!-- Wagging Chocolate Lab Tail -->
      <path d="M 346 534 C 276 526 232 474 236 422 C 238 392 276 392 288 420 C 302 454 326 482 362 492 Z" fill="#ffffff" ${LINE}/>

      <!-- Underwater Scuba Pup-Pack on Back -->
      <path d="M 314 434 C 322 396 376 392 414 422 L 420 510 L 332 510 Z" fill="#ffffff" ${LINE}/>
      <circle cx="332" cy="466" r="22" fill="#ffffff" ${THIN}/>

      <!-- Curved Balanced Back Lab Leg Leaned Back on Surfboard Tail -->
      <path d="M 358 532 C 304 562 296 614 316 648 L 382 648 C 386 606 398 566 402 534 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="348" cy="650" rx="44" ry="22" fill="#ffffff" ${LINE}/>

      <!-- Buoyant Life-Vest Torso (energetic forward surfing lean!) -->
      <path d="M 378 432 C 358 494 374 576 432 606 L 584 604 C 626 568 634 484 598 424 Z" fill="#ffffff" ${LINE}/>
      <!-- Horizontal Life Vest Float Panels -->
      <path d="M 376 486 Q 496 504 614 484 L 610 518 Q 496 538 378 518 Z" fill="#ffffff" ${THIN}/>
      <path d="M 386 538 Q 496 556 604 536 L 598 568 Q 496 586 394 568 Z" fill="#ffffff" ${THIN}/>
      <rect x="498" y="458" width="38" height="142" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Natural Curved Surfing Front Legs Planted Wide on Board! -->
      <!-- Far Front Leg Reaching Forward Toward Board Nose -->
      <path d="M 556 520 C 600 554 636 598 652 640 L 706 634 C 686 582 652 534 604 504 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="684" cy="638" rx="44" ry="22" fill="#ffffff" ${LINE}/>
      <!-- Near Front Leg Planted Confidently Mid-Board -->
      <path d="M 442 534 C 464 580 478 618 482 656 L 544 656 C 540 612 528 568 506 528 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="518" cy="658" rx="44" ry="22" fill="#ffffff" ${LINE}/>

      <!-- Collar & Anchor Shield Pup-Tag -->
      <path d="M 398 418 Q 512 462 610 416 L 602 456 Q 512 496 406 456 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(534, 492, 74, 84)}" fill="#ffffff" ${LINE}/>
      <!-- Anchor Icon -->
      <circle cx="534" cy="472" r="8" fill="#ffffff" ${FINE}/>
      <path d="M 534 480 L 534 516 M 520 492 L 548 492 M 516 504 Q 534 524 552 504" fill="none" ${FINE}/>

      <!-- Smooth Rounded Floppy Labrador Ears -->
      <path d="M 630 256 C 684 268 704 348 676 398 C 656 432 612 414 612 368 Z" fill="#ffffff" ${LINE}/>

      <!-- Chill Chocolate Lab Head (3/4 right) -->
      <path d="M 386 300 C 386 222 444 182 528 184 C 608 186 658 228 656 300 C 674 322 676 358 652 388 C 626 420 568 440 502 438 C 424 436 386 382 386 300 Z" fill="#ffffff" ${LINE}/>

      <!-- Near Smooth Floppy Lab Ear (emerging cleanly from helmet ear cutout!) -->
      <path d="M 426 256 C 362 272 344 358 374 410 C 396 446 446 426 452 374 Z" fill="#ffffff" ${LINE}/>

      <!-- Sporty Open-Ear Water-Rescue Helmet with Visor Rim -->
      <path d="M 384 258 C 380 136 446 96 528 98 C 608 100 662 142 660 252 C 632 218 586 208 524 208 C 464 208 424 222 384 258 Z" fill="#ffffff" ${LINE}/>
      <path d="M 502 100 L 548 100 L 556 210 L 496 210 Z" fill="#ffffff" ${THIN}/>
      <!-- Helmet Visor Rim -->
      <path d="M 422 214 Q 546 188 672 216 C 658 248 594 250 530 244 C 474 238 438 232 422 214 Z" fill="#ffffff" ${LINE}/>
      <circle cx="526" cy="154" r="22" fill="#ffffff" ${THIN}/>

      <!-- Big Chill Happy Eyes -->
      ${pupEye(498, 298, { rx: 23, ry: 28, lx: 5, ly: 1 })}
      ${pupEye(602, 296, { rx: 20, ry: 26, lx: 4, ly: 1 })}

      <!-- Sculpted Lab Muzzle, Nose & Laid-Back Grin -->
      ${pupNose(582, 344, 46, 28)}
      <path d="M 520 382 Q 568 412 624 380" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 556 392 C 558 422 592 422 596 392 Z" fill="#ffffff" ${FINE}/>

      <!-- Front Splashing Cartoon Ocean Wave Framing Bottom! -->
      <path d="M -10 688 Q 126 626 260 688 Q 396 750 532 688 Q 668 626 804 688 Q 912 738 1010 688 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <!-- Wave Splash Droplets -->
      <path d="M 858 588 C 878 564 908 574 902 602 C 896 620 864 614 858 588 Z" fill="#ffffff" ${THIN}/>
      <path d="M 142 604 C 122 578 92 590 98 616 C 104 634 136 628 142 604 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  // 8. EVEREST (SNOW PUP) — Fluffy Siberian Husky with Snow Beanie, Curled Tail & Snowflakes
  {
    id: 'paw-everest',
    theme: 'paw-patrol',
    title: 'Everest (Snow Pup)',
    emoji: '❄️',
    accent: '#c4f2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Snowy Mountain Hills -->
      <path d="M -10 656 Q 260 584 510 634 Q 760 684 1010 612 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Crystalline Geometric Snowflakes -->
      <g>
        <path d="M 152 126 L 168 166 L 210 156 L 186 192 L 218 222 L 174 218 L 162 260 L 142 222 L 98 230 L 124 196 L 96 162 L 138 168 Z" fill="#ffffff" ${THIN}/>
        <circle cx="156" cy="194" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 852 132 L 868 172 L 910 162 L 886 198 L 918 228 L 874 224 L 862 266 L 842 228 L 798 236 L 824 202 L 796 168 L 838 174 Z" fill="#ffffff" ${THIN}/>
        <circle cx="856" cy="200" r="18" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <path d="M 218 358 L 228 380 L 252 384 L 234 400 L 240 424 L 218 410 L 196 424 L 202 400 L 184 384 L 208 380 Z" fill="#ffffff" ${FINE}/>
      </g>

      <!-- Big Fluffy Curled Husky Tail Sweeping Up Right -->
      <path d="M 604 596 C 708 600 784 526 768 442 C 754 374 684 370 676 426 C 672 462 710 466 704 504 C 698 538 652 552 602 548 Z" fill="#ffffff" ${LINE}/>

      <!-- Snow Pup-Pack Peeking Behind Back -->
      <path d="M 564 446 C 618 434 656 460 652 516 L 614 554 L 568 524 Z" fill="#ffffff" ${LINE}/>

      <!-- Curved Seated Hind Haunch & Paw (clearly separated on right) -->
      <path d="M 556 548 C 622 566 648 642 606 680 L 538 680 Z" fill="#ffffff" ${LINE}/>
      <path d="M 562 672 C 568 650 630 648 660 672 C 670 684 662 710 634 712 L 580 712 C 560 712 558 690 562 672 Z" fill="#ffffff" ${LINE}/>

      <!-- Cozy Teal Snow Rescue Vest Body (3/4 turned slightly left) -->
      <path d="M 380 448 C 352 512 362 608 412 652 L 578 652 C 622 608 628 512 596 448 Z" fill="#ffffff" ${LINE}/>
      <rect x="466" y="482" width="42" height="168" rx="10" fill="#ffffff" ${THIN}/>
      <!-- Fluffy Fur Trim Along Vest Hem -->
      <path d="M 392 632 Q 442 614 494 632 Q 546 614 596 632 L 588 664 Q 542 648 494 664 Q 446 648 400 664 Z" fill="#ffffff" ${THIN}/>

      <!-- Playfully Raised Left Paw Catching a Snowflake! -->
      <path d="M 388 492 C 332 486 286 456 266 420 C 254 396 286 368 318 390 C 344 408 368 436 410 450 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="278" cy="400" rx="30" ry="24" transform="rotate(-28 278 400)" fill="#ffffff" ${LINE}/>

      <!-- Planted Curved Right Front Leg & Fluffy Snow Paw -->
      <path d="M 432 554 C 414 602 406 648 412 692 L 478 692 C 482 646 492 598 490 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 386 686 C 394 660 460 660 490 684 C 500 696 492 722 464 724 L 408 724 C 384 724 380 702 386 686 Z" fill="#ffffff" ${LINE}/>
      <path d="M 414 696 L 412 720 M 442 696 L 440 720" fill="none" ${FINE}/>

      <!-- Fluffy Collar & Pine-Tree Shield Pup-Tag -->
      <path d="M 386 434 Q 488 476 592 434 L 584 474 Q 488 514 394 474 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(474, 508, 76, 86)}" fill="#ffffff" ${LINE}/>
      <!-- Pine Tree Icon inside Tag -->
      <path d="M 474 478 L 496 506 L 484 506 L 498 524 L 450 524 L 464 506 L 452 506 Z" fill="#ffffff" ${FINE}/>
      <rect x="469" y="524" width="10" height="12" fill="#ffffff" ${FINE}/>

      <!-- Pointy Fluffy Siberian Husky Ears -->
      <path d="M 366 276 L 304 142 L 424 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 370 258 L 328 176 L 404 216 Z" fill="#ffffff" ${THIN}/>
      <path d="M 616 276 L 682 142 L 560 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 612 258 L 656 176 L 580 216 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Husky Head with Cheek Fur Tufts -->
      <path d="M 354 310 C 354 232 412 192 492 192 C 574 192 630 232 630 310 L 664 334 L 634 360 L 648 386 L 606 402 C 580 436 538 450 490 450 C 442 450 400 436 376 402 L 334 386 L 350 360 L 320 334 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Heart-Shaped Siberian Husky Facial Mask -->
      <path d="M 374 352 C 372 280 430 250 488 292 C 546 250 606 280 606 352 C 606 410 554 444 488 444 C 424 444 374 410 374 352 Z" fill="#ffffff" ${THIN}/>

      <!-- Cozy Winter Snow Beanie with Fluffy Pom-Pom & Knit Cuff -->
      <circle cx="492" cy="80" r="34" fill="#ffffff" ${LINE}/>
      <path d="M 380 212 C 380 120 428 88 492 88 C 556 88 604 120 604 212 Z" fill="#ffffff" ${LINE}/>
      <!-- Beanie Folded Ear-Trim Cuff -->
      <path d="M 366 198 Q 492 178 618 198 L 616 240 Q 492 220 368 240 Z" fill="#ffffff" ${LINE}/>
      <path d="M 418 194 L 418 232 M 466 190 L 466 228 M 518 190 L 518 228 M 566 194 L 566 232" fill="none" ${FINE}/>

      <!-- Big Sparkling Husky Eyes with Cute Eyelashes -->
      ${pupEye(432, 316, { rx: 22, ry: 27, lx: -3, ly: 1, lashes: -1 })}
      ${pupEye(542, 316, { rx: 23, ry: 28, lx: -3, ly: 1, lashes: 1 })}

      <!-- Sculpted Husky Nose & Sweet Smile -->
      ${pupNose(480, 358, 42, 26)}
      <path d="M 442 396 Q 482 424 524 396" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 468 406 C 470 430 496 430 498 406 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 9. TRACKER (JUNGLE PUP) — Cute Chihuahua with HUGE Oversized Pointed Ears & Safari Hat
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

      <!-- Hanging Jungle Vines & Tropical Leaves (tucked cleanly in top corners away from Tracker's giant ears!) -->
      <path d="M 62 -10 C 78 96 48 188 86 292" fill="none" ${LINE}/>
      <path d="M 68 88 C 114 70 138 100 108 128 C 90 144 68 118 68 88 Z" fill="#ffffff" ${THIN}/>
      <path d="M 66 196 C 22 184 8 214 42 240 C 60 254 70 228 66 196 Z" fill="#ffffff" ${THIN}/>

      <path d="M 938 -10 C 922 96 952 188 914 292" fill="none" ${LINE}/>
      <path d="M 932 88 C 886 70 862 100 892 128 C 910 144 932 118 932 88 Z" fill="#ffffff" ${THIN}/>
      <path d="M 934 196 C 978 184 992 214 958 240 C 940 254 930 228 934 196 Z" fill="#ffffff" ${THIN}/>

      <!-- Lush Tropical Palm Leaves Framing Bottom -->
      <path d="M 46 692 C 72 586 154 518 242 524 C 214 576 168 634 112 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 56 706 C 128 636 210 604 278 628 C 238 666 174 698 108 716 Z" fill="#ffffff" ${LINE}/>
      <path d="M 954 692 C 928 586 846 518 758 524 C 786 576 832 634 888 692 Z" fill="#ffffff" ${LINE}/>
      <path d="M 944 706 C 872 636 790 604 722 628 C 762 666 826 698 892 716 Z" fill="#ffffff" ${LINE}/>

      <!-- Perky Chihuahua Tail -->
      <path d="M 368 582 C 306 578 266 530 266 476 C 266 444 300 442 312 470 C 324 498 344 522 374 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Jungle Cable Pup-Pack on Back -->
      <path d="M 326 452 C 330 416 374 412 408 438 L 414 526 L 338 526 Z" fill="#ffffff" ${LINE}/>

      <!-- Curved Hind Leg & Paw -->
      <path d="M 366 544 C 322 568 318 646 368 678 L 428 678 Z" fill="#ffffff" ${LINE}/>
      <path d="M 342 670 C 344 648 394 644 426 664 C 438 676 432 702 406 704 L 358 704 C 340 704 338 688 342 670 Z" fill="#ffffff" ${LINE}/>

      <!-- Compact Agile Jungle Explorer Vest Body (3/4 eager stance right!) -->
      <path d="M 392 448 C 370 512 380 604 428 642 L 574 642 C 614 604 620 512 594 448 Z" fill="#ffffff" ${LINE}/>
      <rect x="406" y="528" width="64" height="56" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="498" y="476" width="38" height="162" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Eagerly Lifted Front Right Paw (ready to explore!) -->
      <path d="M 564 534 C 606 546 648 566 672 604 C 686 626 656 656 624 636 C 594 618 570 594 544 580 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 612 L 660 626 M 628 624 L 644 638" fill="none" ${FINE}/>

      <!-- Slender Natural Curved Planted Front Left Leg & Paw -->
      <path d="M 434 552 C 436 602 440 648 436 692 L 494 692 C 498 644 500 596 494 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 686 C 432 662 490 660 518 682 C 528 694 520 718 494 720 L 442 720 C 422 720 422 702 426 686 Z" fill="#ffffff" ${LINE}/>
      <path d="M 468 694 L 470 716 M 494 694 L 496 714" fill="none" ${FINE}/>

      <!-- Collar & Compass Shield Pup-Tag -->
      <path d="M 404 434 Q 508 474 600 434 L 592 472 Q 508 508 412 472 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(522, 506, 74, 84)}" fill="#ffffff" ${LINE}/>
      <!-- Compass Rose Star inside Tag -->
      <path d="M 522 476 L 530 498 L 548 506 L 530 514 L 522 534 L 514 514 L 496 506 L 514 498 Z" fill="#ffffff" ${FINE}/>

      <!-- HUGE Oversized Iconic Pointed Chihuahua Ears! -->
      <!-- Giant Left Ear -->
      <path d="M 386 336 C 234 328 158 220 182 134 C 254 114 374 176 420 262 Z" fill="#ffffff" ${LINE}/>
      <path d="M 378 312 C 272 300 214 224 226 168 C 280 158 356 208 396 270 Z" fill="#ffffff" ${THIN}/>
      <!-- Giant Right Ear -->
      <path d="M 626 334 C 772 326 846 218 820 134 C 748 114 634 176 590 262 Z" fill="#ffffff" ${LINE}/>
      <path d="M 634 310 C 736 298 792 222 780 168 C 728 158 652 208 614 270 Z" fill="#ffffff" ${THIN}/>

      <!-- Cute Chihuahua Head (3/4 right) with Sculpted Muzzle -->
      <path d="M 378 312 C 378 232 434 192 512 194 C 588 196 638 236 638 308 C 654 330 656 364 634 392 C 608 424 556 444 498 442 C 424 440 378 390 378 312 Z" fill="#ffffff" ${LINE}/>
      <!-- Cute Chihuahua Cheek Fur Marking -->
      <path d="M 418 372 C 414 336 456 322 504 328 C 540 308 604 310 636 338 C 656 356 646 400 604 420 C 556 442 454 440 424 402 Z" fill="#ffffff" ${THIN}/>

      <!-- Safari Explorer Brimmed Hat with Paw Emblem -->
      <path d="M 400 202 C 406 116 446 90 508 90 C 570 90 610 116 616 202 Z" fill="#ffffff" ${LINE}/>
      <path d="M 402 170 Q 508 154 614 170 L 616 202 Q 508 186 400 202 Z" fill="#ffffff" ${THIN}/>
      <!-- Wide Curved Safari Brim -->
      <path d="M 332 214 Q 510 172 688 214 C 676 250 584 242 510 236 C 436 242 344 250 332 214 Z" fill="#ffffff" ${LINE}/>
      <circle cx="512" cy="140" r="24" fill="#ffffff" ${THIN}/>
      ${pawPrint(512, 142, 0.42, FINE)}

      <!-- Huge Cheerful Chihuahua Eyes -->
      ${pupEye(474, 304, { rx: 24, ry: 29, lx: 5, ly: 1 })}
      ${pupEye(582, 302, { rx: 21, ry: 27, lx: 4, ly: 1 })}

      <!-- Cute Nose & Eager Happy Smile -->
      ${pupNose(560, 348, 42, 26)}
      <path d="M 504 386 Q 550 416 600 384" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 538 396 C 540 422 570 422 574 394 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 10. LIBERTY (CITY PUP) — Energetic Long-Haired Dachshund Trotting in Adventure City!
  {
    id: 'paw-liberty',
    theme: 'paw-patrol',
    title: 'Liberty (City Pup)',
    emoji: '🛵',
    accent: '#ffd4e6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Adventure City Skyline Background -->
      <rect x="46" y="344" width="114" height="320" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="70" y="378" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="110" y="378" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="70" y="432" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="110" y="432" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>

      <rect x="160" y="432" width="98" height="232" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="182" y="464" width="22" height="26" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="218" y="464" width="22" height="26" rx="4" fill="#ffffff" ${THIN}/>

      <rect x="742" y="416" width="100" height="248" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="764" y="448" width="22" height="26" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="800" y="448" width="22" height="26" rx="4" fill="#ffffff" ${THIN}/>

      <rect x="842" y="314" width="112" height="350" rx="8" fill="#ffffff" ${LINE}/>
      <rect x="866" y="348" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="906" y="348" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="866" y="402" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>
      <rect x="906" y="402" width="24" height="30" rx="4" fill="#ffffff" ${THIN}/>

      <!-- City Stars -->
      ${star(178, 174, 38, 16, THIN)}
      ${star(832, 164, 38, 16, THIN)}

      <!-- City Sidewalk -->
      <path d="M -10 662 L 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Bouncy Wagging Dachshund Tail on Left -->
      <path d="M 278 526 C 216 514 176 462 184 412 C 188 384 224 386 232 414 C 242 448 264 476 298 486 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Hind Leg & Far Front Leg (Prancing Mid-Stride!) -->
      <path d="M 332 580 C 314 624 316 664 338 688 L 386 684 C 380 652 380 618 388 584 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="366" cy="688" rx="38" ry="20" fill="#ffffff" ${LINE}/>

      <path d="M 624 536 C 674 534 720 554 736 588 C 746 610 714 636 684 614 C 656 594 634 578 606 574 Z" fill="#ffffff" ${LINE}/>

      <!-- Authentic Longer Dachshund Body in Coral City-Rescue Vest! -->
      <path d="M 272 522 C 276 462 356 446 472 446 C 562 446 632 456 648 518 C 660 568 622 616 544 620 L 368 620 C 296 618 268 576 272 522 Z" fill="#ffffff" ${LINE}/>
      <!-- Coral City Vest Panel & Racing Stripe -->
      <path d="M 326 452 C 424 442 544 446 626 468 L 622 574 C 542 592 416 592 332 574 Z" fill="#ffffff" ${LINE}/>
      <path d="M 330 508 L 624 508 L 622 542 L 330 542 Z" fill="#ffffff" ${THIN}/>
      <!-- City Scooter Pup-Pack on Back -->
      <path d="M 366 448 C 378 408 456 402 496 444 Z" fill="#ffffff" ${LINE}/>

      <!-- Near Short Cute Curved Dachshund Hind Leg & Front Leg -->
      <path d="M 284 558 C 258 602 254 648 268 692 L 324 692 C 324 654 334 614 342 574 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="300" cy="694" rx="40" ry="22" fill="#ffffff" ${LINE}/>

      <path d="M 526 566 C 524 612 528 652 528 692 L 584 692 C 588 648 594 606 588 564 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="562" cy="694" rx="40" ry="22" fill="#ffffff" ${LINE}/>
      <path d="M 556 678 L 558 712 M 580 680 L 582 710" fill="none" ${FINE}/>

      <!-- Curved Collar & City-Star Shield Pup-Tag -->
      <path d="M 520 426 Q 598 468 658 430 L 652 468 Q 596 504 522 464 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(626, 502, 70, 78)}" fill="#ffffff" ${LINE}/>
      ${star(626, 502, 18, 8, FINE)}

      <!-- Extra-Long Flowing Wavy Dachshund Back Ear -->
      <path d="M 654 248 C 722 258 764 358 746 460 C 736 516 682 518 670 460 C 660 412 666 332 652 284 Z" fill="#ffffff" ${LINE}/>

      <!-- Energetic Long-Haired Dachshund Head (3/4 right with sculpted protruding dachshund snout!) -->
      <path d="M 456 298 C 456 218 514 176 596 180 C 674 184 716 226 716 294 C 756 312 768 354 740 386 C 712 418 648 438 578 434 C 502 430 456 378 456 298 Z" fill="#ffffff" ${LINE}/>

      <!-- Bouncy Fluffy Hair Tuft on Forehead -->
      <path d="M 548 188 C 554 136 594 120 616 148 C 642 122 678 148 662 194 C 632 184 578 184 548 188 Z" fill="#ffffff" ${LINE}/>

      <!-- Extra-Long Flowing Wavy Dachshund Front Ear! -->
      <path d="M 488 236 C 414 252 364 368 386 482 C 398 544 456 544 476 482 C 492 430 492 332 504 276 Z" fill="#ffffff" ${LINE}/>
      <path d="M 432 336 C 414 388 438 432 426 486" fill="none" ${FINE}/>

      <!-- Expressive Lashed Eyes, Sculpted Dachshund Muzzle & Joyful Smile -->
      ${pupEye(562, 294, { rx: 23, ry: 28, lx: 5, ly: 1, lashes: -1 })}
      ${pupEye(660, 292, { rx: 20, ry: 26, lx: 4, ly: 1, lashes: 1 })}

      <ellipse cx="534" cy="350" rx="18" ry="11" fill="#ffffff" ${FINE}/>
      ${pupNose(688, 340, 44, 26)}
      <path d="M 608 378 Q 662 410 714 374" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 644 390 C 646 418 680 418 684 388 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 11. REX (DINO PUP) — Happy Bernese Mountain Pup in Iconic Rear-Wheel Mobility Cart!
  {
    id: 'paw-rex',
    theme: 'paw-patrol',
    title: 'Rex (Dino Pup)',
    emoji: '🦕',
    accent: '#d2f5c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Prehistoric Meadow Ground -->
      <path d="M -10 662 Q 480 622 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Dino Footprints in Upper Sky Corners -->
      <g>
        <ellipse cx="136" cy="204" rx="30" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="106" cy="162" rx="12" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="136" cy="148" rx="12" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="166" cy="162" rx="12" ry="20" fill="#ffffff" ${THIN}/>
      </g>
      <g>
        <ellipse cx="864" cy="204" rx="30" ry="26" fill="#ffffff" ${LINE}/>
        <ellipse cx="834" cy="162" rx="12" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="864" cy="148" rx="12" ry="20" fill="#ffffff" ${THIN}/>
        <ellipse cx="894" cy="162" rx="12" ry="20" fill="#ffffff" ${THIN}/>
      </g>

      <!-- Prehistoric Fern Leaves Framing Bottom -->
      <path d="M 64 676 C 76 588 126 534 188 542 C 170 594 140 644 102 682 Z" fill="#ffffff" ${LINE}/>
      <path d="M 936 676 C 924 588 874 534 812 542 C 830 594 860 644 898 682 Z" fill="#ffffff" ${LINE}/>

      <!-- Fluffy Wagging Bernese Tail -->
      <path d="M 664 532 C 742 520 792 464 790 408 C 788 372 748 372 738 404 C 726 440 700 474 656 488 Z" fill="#ffffff" ${LINE}/>

      <!-- Far Rear Mobility Cart Wheel (clean 3D depth perspective!) -->
      <circle cx="562" cy="618" r="70" fill="#ffffff" ${LINE}/>
      <circle cx="562" cy="618" r="40" fill="#ffffff" ${THIN}/>
      <circle cx="562" cy="618" r="15" fill="#ffffff" ${FINE}/>

      <!-- Rex's Bernese Puppy Body Seated Happily in Cart -->
      <path d="M 358 438 C 352 508 386 582 474 592 L 624 592 C 670 582 688 518 664 468 C 640 422 558 424 480 428 Z" fill="#ffffff" ${LINE}/>

      <!-- Dino-Rescue Vest -->
      <path d="M 364 436 C 436 424 526 432 568 468 L 548 584 C 474 592 402 584 366 534 Z" fill="#ffffff" ${LINE}/>
      <rect x="444" y="484" width="66" height="56" rx="14" fill="#ffffff" ${THIN}/>

      <!-- Iconic Rear-Wheel Mobility Cart Harness & Frame -->
      <path d="M 556 468 L 668 476 L 682 510 L 548 502 Z" fill="#ffffff" ${LINE}/>
      <path d="M 592 502 L 650 634 L 680 622 L 622 496 Z" fill="#ffffff" ${LINE}/>
      <path d="M 538 560 L 652 618 L 640 644 L 526 586 Z" fill="#ffffff" ${LINE}/>

      <!-- Near Big Chunky Off-Road Treaded Mobility Wheel -->
      <circle cx="688" cy="634" r="90" fill="#ffffff" ${LINE}/>
      <!-- Wheel Tread Notches -->
      <path d="M 688 544 L 688 564 M 688 704 L 688 724 M 598 634 L 618 634 M 758 634 L 778 634 M 624 570 L 638 584 M 738 684 L 752 698 M 752 570 L 738 584 M 638 684 L 624 698" fill="none" ${THIN}/>
      <circle cx="688" cy="634" r="54" fill="#ffffff" ${LINE}/>
      <circle cx="688" cy="634" r="22" fill="#ffffff" ${THIN}/>

      <!-- Strong Natural Curved Front Puppy Legs Striding Forward! -->
      <!-- Far Front Leg Stepping Forward-Left -->
      <path d="M 358 538 C 326 584 304 632 296 680 L 354 684 C 364 638 386 592 408 552 Z" fill="#ffffff" ${LINE}/>
      <path d="M 264 674 C 276 650 338 652 362 676 C 370 688 360 712 334 714 L 284 714 C 260 714 256 692 264 674 Z" fill="#ffffff" ${LINE}/>

      <!-- Near Front Leg Planted Confidently -->
      <path d="M 418 548 C 424 598 428 644 422 690 L 486 690 C 490 642 494 594 484 546 Z" fill="#ffffff" ${LINE}/>
      <path d="M 398 684 C 406 660 470 660 498 684 C 508 696 500 720 472 722 L 420 722 C 396 722 392 702 398 684 Z" fill="#ffffff" ${LINE}/>
      <path d="M 426 694 L 424 718 M 454 694 L 452 718" fill="none" ${FINE}/>

      <!-- Collar & Dino-Claw Shield Pup-Tag -->
      <path d="M 332 418 Q 414 458 504 424 L 496 462 Q 412 494 338 456 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(404, 496, 72, 82)}" fill="#ffffff" ${LINE}/>
      <!-- Dino Claw Icon inside Tag -->
      <path d="M 388 514 C 384 488 400 476 404 476 C 408 476 424 488 420 514 Z" fill="#ffffff" ${FINE}/>
      <path d="M 398 480 L 398 514 M 410 480 L 410 514" fill="none" ${FINE}/>

      <!-- Floppy Bernese Mountain Dog Ears -->
      <path d="M 294 260 C 236 276 220 356 246 408 C 264 442 314 426 320 374 Z" fill="#ffffff" ${LINE}/>
      <path d="M 526 262 C 584 278 598 358 572 410 C 554 444 504 428 502 376 Z" fill="#ffffff" ${LINE}/>

      <!-- Cheerful 3/4 Bernese Mountain Pup Head -->
      <path d="M 278 308 C 280 230 338 190 416 190 C 494 190 546 232 546 310 C 546 390 492 440 412 440 C 334 440 282 400 272 366 C 262 336 270 318 278 308 Z" fill="#ffffff" ${LINE}/>

      <!-- Distinctive Bernese Forehead Blaze, Eyebrow Dots & White Muzzle Marking -->
      <path d="M 382 226 L 416 226 L 424 320 C 458 322 490 336 490 374 C 490 416 448 436 402 436 C 354 436 314 416 314 374 C 314 336 346 322 374 320 Z" fill="#ffffff" ${THIN}/>
      <ellipse cx="348" cy="264" rx="18" ry="11" fill="#ffffff" ${FINE}/>
      <ellipse cx="458" cy="264" rx="18" ry="11" fill="#ffffff" ${FINE}/>

      <!-- Rugged Dino-Whisperer Rescue Helmet -->
      <path d="M 284 238 C 284 132 342 92 416 92 C 490 92 546 132 546 238 Q 416 208 284 238 Z" fill="#ffffff" ${LINE}/>
      <path d="M 392 94 L 436 94 L 442 212 L 386 212 Z" fill="#ffffff" ${THIN}/>
      <!-- Curved Front Visor -->
      <path d="M 268 226 Q 408 194 550 226 C 534 258 468 250 408 248 C 348 250 286 258 268 226 Z" fill="#ffffff" ${LINE}/>
      <circle cx="412" cy="154" r="24" fill="#ffffff" ${THIN}/>

      <!-- Big Happy Eyes -->
      ${pupEye(354, 308, { rx: 21, ry: 27, lx: -4, ly: 1 })}
      ${pupEye(458, 308, { rx: 23, ry: 28, lx: -5, ly: 1 })}

      <!-- Bernese Nose & Happy Open Smile -->
      ${pupNose(388, 352, 44, 28)}
      <path d="M 342 388 Q 394 420 448 388" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 378 398 C 380 426 414 426 418 398 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 12. RYDER & RESCUE ATV — Iconic 10-Year-Old Boy Leader with High Spiky Hair, Pup-Pad & ATV!
  {
    id: 'paw-ryder',
    theme: 'paw-patrol',
    title: 'Ryder & Rescue ATV',
    emoji: '🏍️',
    accent: '#ffd2cc',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Adventure Bay Road Ground -->
      <path d="M -10 662 Q 500 626 1010 662 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Sky Cloud & Star -->
      ${cloud(142, 162, 0.78)}
      ${star(864, 152, 44, 19, LINE)}

      <!-- Chunky Rescue ATV on Right (3/4 View!) -->
      <!-- ATV Handlebars & Grips -->
      <path d="M 624 358 Q 732 342 840 364" fill="none" stroke="#2b2236" stroke-width="14" stroke-linecap="round"/>
      <rect x="602" y="344" width="44" height="28" rx="12" fill="#ffffff" ${LINE}/>
      <rect x="816" y="350" width="44" height="28" rx="12" fill="#ffffff" ${LINE}/>
      <!-- ATV Dashboard & Sleek Front Shield Cowling -->
      <path d="M 652 380 Q 740 350 828 380 L 866 544 L 614 544 Z" fill="#ffffff" ${LINE}/>
      <path d="M 684 388 Q 740 370 796 388 L 788 438 Q 740 428 692 438 Z" fill="#ffffff" ${THIN}/>
      <!-- PAW Emblem on ATV Nose -->
      <path d="${shieldD(740, 490, 68, 74)}" fill="#ffffff" ${THIN}/>
      ${pawPrint(740, 492, 0.56, FINE)}
      <!-- Twin ATV Headlights -->
      <circle cx="654" cy="496" r="22" fill="#ffffff" ${THIN}/>
      <circle cx="826" cy="496" r="22" fill="#ffffff" ${THIN}/>
      <!-- ATV Front Bull-Bar Bumper -->
      <rect x="598" y="544" width="284" height="42" rx="18" fill="#ffffff" ${LINE}/>
      <!-- Big Chunky Knobby ATV Tires -->
      <rect x="572" y="556" width="88" height="148" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 578 592 L 654 592 M 578 630 L 654 630 M 578 668 L 654 668" fill="none" ${THIN}/>
      <rect x="820" y="556" width="88" height="148" rx="28" fill="#ffffff" ${LINE}/>
      <path d="M 826 592 L 902 592 M 826 630 L 902 630 M 826 668 L 902 668" fill="none" ${THIN}/>
      <!-- ATV Under-chassis -->
      <rect x="660" y="586" width="160" height="58" rx="14" fill="#ffffff" ${LINE}/>

      <!-- RYDER (10-Year-Old Hero Boy Leader on Left-Center) -->
      <!-- Jeans & Legs -->
      <path d="M 258 534 L 244 666 L 314 666 L 332 572 L 350 666 L 420 666 L 406 534 Z" fill="#ffffff" ${LINE}/>
      <!-- Chunky Rescue Sneakers / Boots -->
      <path d="M 226 662 L 318 662 L 318 712 C 318 726 216 726 216 702 C 216 684 226 674 226 662 Z" fill="#ffffff" ${LINE}/>
      <path d="M 346 662 L 438 662 C 438 674 448 684 448 702 C 448 726 346 726 346 712 Z" fill="#ffffff" ${LINE}/>

      <!-- Left Arm Confidently on Hip with Rounded Hand -->
      <path d="M 252 384 C 194 402 174 456 202 504 L 252 518 L 260 482 L 236 474 C 228 450 244 434 272 426 Z" fill="#ffffff" ${LINE}/>
      <circle cx="256" cy="500" r="20" fill="#ffffff" ${LINE}/>

      <!-- Right Arm Extending Forward Holding Pup-Pad -->
      <path d="M 412 386 C 454 398 486 418 514 402 L 534 440 C 488 468 446 458 400 432 Z" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Red/White/Blue Zip-Up Rescue Vest -->
      <path d="M 250 368 L 414 368 L 422 544 L 242 544 Z" fill="#ffffff" ${LINE}/>
      <!-- Standing Vest Collar -->
      <path d="M 278 346 L 386 346 L 398 390 L 266 390 Z" fill="#ffffff" ${LINE}/>
      <!-- Vest Horizontal Stripes & Center Zipper -->
      <path d="M 248 454 L 416 454 L 418 492 L 246 492 Z" fill="#ffffff" ${THIN}/>
      <rect x="318" y="388" width="28" height="154" rx="6" fill="#ffffff" ${THIN}/>
      <!-- PAW Shield Emblem on Chest -->
      <path d="${shieldD(332, 424, 52, 56)}" fill="#ffffff" ${THIN}/>
      ${pawPrint(332, 426, 0.38, FINE)}

      <!-- Pup-Pad Tablet Held in Right Hand -->
      <rect x="486" y="308" width="114" height="150" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="504" y="330" width="78" height="96" rx="10" fill="#ffffff" ${THIN}/>
      ${pawPrint(543, 380, 0.72, FINE)}
      <circle cx="508" cy="418" r="22" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Neck & Ears -->
      <rect x="308" y="324" width="48" height="36" rx="10" fill="#ffffff" ${LINE}/>
      <circle cx="236" cy="264" r="22" fill="#ffffff" ${LINE}/>
      <circle cx="428" cy="264" r="22" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Expressive Sculpted Cartoon Boy Face -->
      <path d="M 242 252 C 242 182 282 148 332 148 C 382 148 422 182 422 252 C 422 314 384 354 332 356 C 280 354 242 314 242 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Signature HIGH Swept-Up Spiky Brown Hair (sweeping dramatically up-right!) -->
      <path d="M 234 252 C 218 196 242 138 292 124 L 278 86 L 334 108 L 378 52 L 392 104 L 448 80 L 430 144 C 460 166 456 218 426 254 C 414 202 384 180 332 182 C 282 184 254 202 234 252 Z" fill="#ffffff" ${LINE}/>

      <!-- Ryder's Big Expressive Cartoon Eyes, Brows, Nose & Confident Grin -->
      ${pupEye(292, 256, { rx: 19, ry: 23, lx: 3, ly: 0 })}
      ${pupEye(374, 256, { rx: 19, ry: 23, lx: 3, ly: 0 })}
      <path d="M 268 222 Q 292 210 314 222 M 352 222 Q 374 210 398 222" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 326 286 Q 334 296 342 286" fill="none" stroke="#2b2236" stroke-width="6" stroke-linecap="round"/>
      <path d="M 294 310 Q 332 344 372 310 Z" fill="#ffffff" ${THIN}/>
    </svg>`
  },

  // 13. BIG PAW SHIELD — Authentic Layered Double-Bordered PAW Patrol Crest Shield!
  {
    id: 'paw-badge',
    theme: 'paw-patrol',
    title: 'Big Paw Shield',
    emoji: '🐾',
    accent: '#ffe29e',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Heroic Stars & Sparkles Framing Crest -->
      ${star(138, 178, 56, 24, LINE)}
      ${star(862, 178, 56, 24, LINE)}
      ${star(120, 444, 34, 15, THIN)}
      ${star(880, 444, 34, 15, THIN)}
      <path d="M 152 634 L 164 660 L 190 666 L 164 676 L 152 702 L 140 676 L 114 666 L 140 660 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 634 L 860 660 L 886 666 L 860 676 L 848 702 L 836 676 L 810 666 L 836 660 Z" fill="#ffffff" ${THIN}/>

      <!-- Ribbon Swallowtail Ends (behind shield) -->
      <path d="M 154 574 L 278 584 L 278 666 L 154 672 L 196 624 Z" fill="#ffffff" ${LINE}/>
      <path d="M 846 574 L 722 584 L 722 666 L 846 672 L 804 624 Z" fill="#ffffff" ${LINE}/>

      <!-- Authentic Bold Layered Double-Bordered PAW Patrol Crest Shield -->
      <path d="${shieldD(500, 392, 524, 624)}" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(500, 392, 442, 534)}" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(500, 392, 396, 482)}" fill="#ffffff" ${THIN}/>

      <!-- Giant Iconic Puppy Paw Print (4 plump angled toes + 3-lobed central pad!) -->
      <ellipse cx="372" cy="312" rx="34" ry="48" transform="rotate(-24 372 312)" fill="#ffffff" ${LINE}/>
      <ellipse cx="452" cy="252" rx="36" ry="52" transform="rotate(-8 452 252)" fill="#ffffff" ${LINE}/>
      <ellipse cx="548" cy="252" rx="36" ry="52" transform="rotate(8 548 252)" fill="#ffffff" ${LINE}/>
      <ellipse cx="628" cy="312" rx="34" ry="48" transform="rotate(24 628 312)" fill="#ffffff" ${LINE}/>
      <path d="M 388 468 C 374 406 422 342 500 342 C 578 342 626 406 612 468 C 598 520 546 534 500 512 C 454 534 402 520 388 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Curved Heroic Ribbon Banner Across Bottom -->
      <path d="M 224 570 Q 500 632 776 570 L 766 664 Q 500 726 234 664 Z" fill="#ffffff" ${LINE}/>
      <!-- Ribbon Banner Decorative Stars -->
      ${star(500, 646, 30, 13, THIN)}
      ${star(336, 636, 20, 9, FINE)}
      ${star(664, 636, 20, 9, FINE)}
    </svg>`
  },

  // 14. PAW PATROLLER BUS — Sleek Aerodynamic Big-Rig Rescue Mobile HQ Truck!
  {
    id: 'paw-patroller',
    theme: 'paw-patrol',
    title: 'PAW Patroller Bus',
    emoji: '🚌',
    accent: '#d4e2ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Sky Clouds -->
      ${cloud(158, 152, 0.85)}
      ${cloud(804, 152, 0.88)}

      <!-- Adventure Bay Highway Road -->
      <path d="M -10 644 L 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <rect x="64" y="718" width="110" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="284" y="718" width="110" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="504" y="718" width="110" height="24" rx="10" fill="#ffffff" ${THIN}/>
      <rect x="724" y="718" width="110" height="24" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Roof Rescue Lightbar & Vertical Exhaust Stack -->
      <rect x="196" y="218" width="106" height="42" rx="18" fill="#ffffff" ${LINE}/>
      <rect x="234" y="220" width="30" height="38" fill="#ffffff" ${THIN}/>
      <path d="M 898 256 C 878 256 872 230 894 222 C 896 200 924 194 942 208 C 962 202 980 224 966 244 C 958 256 932 256 898 256 Z" fill="#ffffff" ${THIN}/>
      <rect x="868" y="264" width="28" height="88" rx="8" fill="#ffffff" ${LINE}/>

      <!-- Sleek Aerodynamic Big-Rig PAW Patroller Body -->
      <!-- Main Trailer & Forward-Sloping Cab Silhouette -->
      <path d="M 98 468 C 102 362 154 256 264 256 L 868 256 C 902 256 918 278 918 312 L 918 590 C 918 614 900 626 874 626 L 122 626 C 88 626 74 602 78 566 Z" fill="#ffffff" ${LINE}/>

      <!-- Cab / Trailer Separation Seam -->
      <path d="M 412 258 L 412 624" fill="none" ${LINE}/>

      <!-- Sleek Sweeping Rescue Racing Stripe on Trailer -->
      <path d="M 412 456 L 918 386 L 918 474 L 412 534 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Curved Aerodynamic Panoramic Cab Windshield -->
      <path d="M 128 438 C 138 354 182 288 266 288 L 318 288 L 318 438 Z" fill="#ffffff" ${LINE}/>
      <!-- Cab Side Door Window -->
      <path d="M 336 290 L 394 290 L 394 434 L 336 434 Z" fill="#ffffff" ${THIN}/>
      <!-- Upper Trailer Side Observation Windows -->
      <rect x="444" y="294" width="126" height="72" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="598" y="294" width="126" height="72" rx="14" fill="#ffffff" ${THIN}/>
      <rect x="752" y="294" width="126" height="72" rx="14" fill="#ffffff" ${THIN}/>

      <!-- GIANT Bold PAW Patrol Shield Emblem Centered on Side Trailer Panel! -->
      <path d="${shieldD(644, 466, 152, 166)}" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(644, 466, 120, 134)}" fill="#ffffff" ${THIN}/>
      ${pawPrint(644, 470, 1.32, FINE)}

      <!-- Headlight, Grille & Chunky Front Bumper -->
      <ellipse cx="122" cy="512" rx="22" ry="28" fill="#ffffff" ${LINE}/>
      <rect x="64" y="558" width="90" height="44" rx="16" fill="#ffffff" ${LINE}/>
      <path d="M 176 518 L 284 518 M 176 544 L 274 544" fill="none" ${THIN}/>

      <!-- Three Big Chunky Wheels with Paw-Print Hubcaps! -->
      <g>
        <circle cx="238" cy="624" r="78" fill="#ffffff" ${LINE}/>
        <circle cx="238" cy="624" r="46" fill="#ffffff" ${LINE}/>
        ${pawPrint(238, 626, 0.72, FINE)}
      </g>
      <g>
        <circle cx="654" cy="624" r="78" fill="#ffffff" ${LINE}/>
        <circle cx="654" cy="624" r="46" fill="#ffffff" ${LINE}/>
        ${pawPrint(654, 626, 0.72, FINE)}
      </g>
      <g>
        <circle cx="826" cy="624" r="78" fill="#ffffff" ${LINE}/>
        <circle cx="826" cy="624" r="46" fill="#ffffff" ${LINE}/>
        ${pawPrint(826, 626, 0.72, FINE)}
      </g>
    </svg>`
  },

  // 15. AIR PATROLLER JET — Sleek Chunky Tilt-Rotor VTOL Rescue Jet!
  {
    id: 'paw-air-patroller',
    theme: 'paw-patrol',
    title: 'Air Patroller Jet',
    emoji: '✈️',
    accent: '#d0ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Fluffy Sky Clouds & Stars -->
      ${cloud(144, 174, 0.85)}
      ${cloud(836, 170, 0.88)}
      ${cloud(182, 686, 1.05)}
      ${cloud(792, 688, 1.0)}
      ${star(500, 96, 36, 16, THIN)}
      ${star(142, 566, 26, 12, FINE)}
      ${star(862, 566, 26, 12, FINE)}

      <!-- Twin Angled VTOL Tail Stabilizer Fins with PAW Emblem -->
      <path d="M 412 318 L 336 160 L 434 186 L 474 308 Z" fill="#ffffff" ${LINE}/>
      <path d="M 588 318 L 664 160 L 566 186 L 526 308 Z" fill="#ffffff" ${LINE}/>
      <!-- Tail Fin PAW Shield -->
      <path d="${shieldD(398, 224, 46, 52)}" fill="#ffffff" ${FINE}/>
      <path d="${shieldD(602, 224, 46, 52)}" fill="#ffffff" ${FINE}/>

      <!-- High-Mounted Swept Rescue Wings -->
      <path d="M 384 406 L 154 358 L 140 448 L 386 502 Z" fill="#ffffff" ${LINE}/>
      <path d="M 616 406 L 846 358 L 860 448 L 614 502 Z" fill="#ffffff" ${LINE}/>
      <!-- Wing Stripe Bands -->
      <path d="M 352 422 L 198 392 L 192 430 L 354 462 Z" fill="#ffffff" ${THIN}/>
      <path d="M 648 422 L 802 392 L 808 430 L 646 462 Z" fill="#ffffff" ${THIN}/>

      <!-- Twin Wing-Tip Tilting Turbine Rotor Pods & Dynamic Tilted Spinning Blades -->
      <!-- Left Tilt-Rotor -->
      <g transform="rotate(-18 144 404)">
        <ellipse cx="144" cy="316" rx="17" ry="66" fill="#ffffff" ${LINE}/>
        <ellipse cx="144" cy="492" rx="17" ry="66" fill="#ffffff" ${LINE}/>
        <ellipse cx="72" cy="404" rx="58" ry="17" fill="#ffffff" ${LINE}/>
        <ellipse cx="216" cy="404" rx="58" ry="17" fill="#ffffff" ${LINE}/>
      </g>
      <circle cx="144" cy="404" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="144" cy="404" r="24" fill="#ffffff" ${THIN}/>
      <!-- Right Tilt-Rotor -->
      <g transform="rotate(18 856 404)">
        <ellipse cx="856" cy="316" rx="17" ry="66" fill="#ffffff" ${LINE}/>
        <ellipse cx="856" cy="492" rx="17" ry="66" fill="#ffffff" ${LINE}/>
        <ellipse cx="784" cy="404" rx="58" ry="17" fill="#ffffff" ${LINE}/>
        <ellipse cx="928" cy="404" rx="58" ry="17" fill="#ffffff" ${LINE}/>
      </g>
      <circle cx="856" cy="404" r="52" fill="#ffffff" ${LINE}/>
      <circle cx="856" cy="404" r="24" fill="#ffffff" ${THIN}/>

      <!-- Chunky Aerodynamic Jet Fuselage -->
      <path d="M 356 468 C 356 322 420 250 500 250 C 580 250 644 322 644 468 C 644 592 586 648 500 648 C 414 648 356 592 356 468 Z" fill="#ffffff" ${LINE}/>

      <!-- Rounded Panoramic Cockpit Glass -->
      <path d="M 390 434 C 398 342 442 300 500 300 C 558 300 602 342 610 434 Q 500 404 390 434 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 302 L 500 416" fill="none" ${THIN}/>
      <path d="M 416 368 Q 452 332 480 326" fill="none" ${FINE}/>

      <!-- Nose Rescue Stripe & Bold PAW Shield Emblem -->
      <path d="M 372 522 Q 500 556 628 522 L 614 572 Q 500 604 386 572 Z" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(500, 514, 102, 112)}" fill="#ffffff" ${LINE}/>
      ${pawPrint(500, 518, 0.86, FINE)}

      <!-- Landing Thruster Skids -->
      <rect x="410" y="626" width="44" height="44" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="546" y="626" width="44" height="44" rx="14" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 16. CHICKALETTA & PURSE — Silly Wide-Eyed Cartoon Hen Peeking Out of Quilted Handbag!
  {
    id: 'paw-chickaletta',
    theme: 'paw-patrol',
    title: 'Chickaletta & Purse',
    emoji: '🐔',
    accent: '#fff2c4',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Hearts & Drifting Feathers -->
      <path d="M 136 196 C 136 164 178 160 186 188 C 194 160 236 164 236 196 C 236 228 186 262 186 262 C 186 262 136 228 136 196 Z" fill="#ffffff" ${LINE}/>
      <path d="M 764 188 C 764 156 806 152 814 180 C 822 152 864 156 864 188 C 864 220 814 254 814 254 C 814 254 764 220 764 188 Z" fill="#ffffff" ${LINE}/>
      <path d="M 118 450 C 118 400 170 374 194 398 C 214 420 192 472 140 476 Z" fill="#ffffff" ${THIN}/>
      <path d="M 882 450 C 882 400 830 374 806 398 C 786 420 808 472 860 476 Z" fill="#ffffff" ${THIN}/>

      <!-- Fancy Handbag Arched Handle -->
      <path d="M 326 432 C 326 276 674 276 674 432 L 632 432 C 632 330 368 330 368 432 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Puffed Tail Feathers -->
      <path d="M 594 386 C 660 338 718 346 712 390 C 740 398 732 444 688 454 C 698 482 652 504 606 472 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Plump Feathered Neck & Body Peeking Out -->
      <path d="M 372 456 C 358 352 408 278 498 278 C 588 278 634 352 622 456 Z" fill="#ffffff" ${LINE}/>

      <!-- Big Bouncy Scalloped Hen Comb -->
      <path d="M 424 198 C 408 142 456 122 478 158 C 494 108 552 114 548 166 C 582 146 614 182 580 218 Z" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Silly Expressive Head -->
      <ellipse cx="498" cy="272" rx="108" ry="94" fill="#ffffff" ${LINE}/>

      <!-- Silly Wide-Eyed Goofy Cartoon Hen Eyes -->
      <circle cx="448" cy="258" r="34" fill="#ffffff" ${THIN}/>
      <circle cx="456" cy="256" r="15" fill="#2b2236"/>
      <circle cx="450" cy="250" r="5.5" fill="#ffffff"/>
      <circle cx="548" cy="258" r="34" fill="#ffffff" ${THIN}/>
      <circle cx="540" cy="260" r="15" fill="#2b2236"/>
      <circle cx="534" cy="254" r="5.5" fill="#ffffff"/>

      <!-- Cheerful Beak & Dangly Wattle -->
      <path d="M 468 298 L 498 338 L 528 298 Q 498 286 468 298 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 332 C 466 364 494 378 498 356 C 502 378 530 364 516 332 Z" fill="#ffffff" ${THIN}/>

      <!-- Mayor Goodway's Fancy Quilted Handbag Body -->
      <path d="M 240 434 L 760 434 L 792 674 C 798 718 764 744 716 744 L 284 744 C 236 744 202 718 208 674 Z" fill="#ffffff" ${LINE}/>
      <!-- Crisp Quilted Diamond Pattern Lines Meeting Bag Borders Cleanly -->
      <path d="M 226 538 L 414 744 M 346 520 L 556 744 M 498 520 L 704 744 M 646 520 L 784 670" fill="none" ${FINE}/>
      <path d="M 774 538 L 586 744 M 654 520 L 444 744 M 502 520 L 296 744 M 354 520 L 216 670" fill="none" ${FINE}/>

      <!-- Fancy Top Purse Flap & Gold Clasp -->
      <path d="M 272 434 L 728 434 L 694 524 Q 500 570 306 524 Z" fill="#ffffff" ${LINE}/>
      <rect x="466" y="496" width="68" height="62" rx="16" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="527" r="14" fill="#ffffff" ${THIN}/>

      <!-- Big Lush Ribbon Bow on Purse Corner -->
      <path d="M 326 464 C 272 418 242 462 274 494 C 246 522 284 552 328 506 Z" fill="#ffffff" ${LINE}/>
      <path d="M 356 464 C 410 418 440 462 408 494 C 436 522 398 552 354 506 Z" fill="#ffffff" ${LINE}/>
      <circle cx="341" cy="486" r="22" fill="#ffffff" ${LINE}/>

      <!-- Chickaletta Fluffy Feathered Wings Resting Playfully on Purse Rim -->
      <path d="M 386 382 C 322 388 302 448 344 470 C 382 488 422 460 416 422 Z" fill="#ffffff" ${LINE}/>
      <path d="M 610 382 C 674 388 694 448 652 470 C 614 488 574 460 580 422 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  },

  // 17. WILD CAT — Cool Cat Pack Rescue Kitten in Motorcycle Helmet & Racing Goggles!
  {
    id: 'paw-wildcat',
    theme: 'paw-patrol',
    title: 'Wild Cat',
    emoji: '🐱',
    accent: '#ffe0b8',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Race Track Ground -->
      <path d="M -10 664 Q 500 634 1010 664 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Speed Lightning Bolts & Stars -->
      <path d="M 184 124 L 112 242 L 166 242 L 130 356 L 236 216 L 178 216 Z" fill="#ffffff" ${LINE}/>
      <path d="M 848 124 L 776 242 L 830 242 L 794 356 L 900 216 L 842 216 Z" fill="#ffffff" ${LINE}/>
      ${star(158, 506, 40, 17, THIN)}
      ${star(844, 506, 40, 17, THIN)}

      <!-- Long Curled Striped Cat Tail -->
      <path d="M 358 582 C 266 582 210 518 224 444 C 234 388 288 386 292 426 C 296 452 266 456 268 488 C 270 520 310 536 364 536 Z" fill="#ffffff" ${LINE}/>
      <path d="M 284 522 L 254 552 M 262 482 L 228 490" fill="none" ${THIN}/>

      <!-- Curved Agile Hind Leg & Paw (cleanly separated from front paw!) -->
      <path d="M 358 544 C 296 570 288 648 336 678 L 404 678 Z" fill="#ffffff" ${LINE}/>
      <path d="M 304 670 C 306 648 360 644 394 664 C 406 676 400 702 372 704 L 322 704 C 302 704 300 686 304 670 Z" fill="#ffffff" ${LINE}/>

      <!-- Sleek Racing Jacket Body (3/4 agile crouched stance right!) -->
      <path d="M 378 446 C 354 510 368 604 422 642 L 586 642 C 628 602 634 508 604 446 Z" fill="#ffffff" ${LINE}/>
      <!-- Jacket Racing Stripes & Zipper -->
      <path d="M 376 520 L 494 520 L 494 556 L 372 556 Z" fill="#ffffff" ${THIN}/>
      <path d="M 534 520 L 620 520 L 622 556 L 534 556 Z" fill="#ffffff" ${THIN}/>
      <rect x="494" y="472" width="40" height="166" rx="10" fill="#ffffff" ${THIN}/>

      <!-- Agile Natural Curved Kitten Front Legs & Paws -->
      <!-- Far Front Leg Stepping Forward-Right -->
      <path d="M 556 544 C 584 584 602 630 606 678 L 664 674 C 658 618 638 564 604 526 Z" fill="#ffffff" ${LINE}/>
      <path d="M 596 670 C 602 648 662 646 692 668 C 702 680 694 704 666 706 L 610 706 C 592 706 590 686 596 670 Z" fill="#ffffff" ${LINE}/>

      <!-- Near Front Leg Planted Forward -->
      <path d="M 426 552 C 428 602 432 648 426 692 L 490 692 C 492 644 496 596 488 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 418 686 C 424 662 486 660 516 682 C 526 694 518 720 490 722 L 434 722 C 412 722 412 702 418 686 Z" fill="#ffffff" ${LINE}/>
      <path d="M 464 694 L 466 718 M 492 694 L 494 716" fill="none" ${FINE}/>

      <!-- Collar & Lightning-Cat Badge -->
      <path d="M 392 432 Q 506 474 606 432 L 598 472 Q 506 510 400 472 Z" fill="#ffffff" ${LINE}/>
      <circle cx="514" cy="506" r="36" fill="#ffffff" ${LINE}/>
      <path d="M 520 480 L 494 510 L 514 510 L 504 534 L 536 502 L 516 502 Z" fill="#ffffff" ${FINE}/>

      <!-- Sleek Open-Face Motorcycle Helmet with Molded Cat-Ear Vents! -->
      <path d="M 366 242 L 332 108 L 452 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 374 220 L 356 146 L 424 182 Z" fill="#ffffff" ${THIN}/>
      <path d="M 636 242 L 670 108 L 550 174 Z" fill="#ffffff" ${LINE}/>
      <path d="M 628 220 L 646 146 L 578 182 Z" fill="#ffffff" ${THIN}/>

      <!-- Outer Helmet Shell -->
      <path d="M 336 306 C 336 190 406 138 504 138 C 602 138 668 190 668 306 C 668 396 608 446 504 446 C 396 446 336 396 336 306 Z" fill="#ffffff" ${LINE}/>
      <path d="M 480 140 L 528 140 L 532 242 L 476 242 Z" fill="#ffffff" ${THIN}/>

      <!-- Open Helmet Face Cutout & Cute Kitten Cheeks -->
      <path d="M 380 332 C 380 266 430 240 508 240 C 584 240 634 266 634 332 C 634 402 582 440 508 440 C 434 440 380 402 380 332 Z" fill="#ffffff" ${LINE}/>

      <!-- Sporty Racing Goggles Perched on Helmet Brow -->
      <rect x="374" y="196" width="268" height="32" rx="12" fill="#ffffff" ${THIN}/>
      <rect x="394" y="176" width="104" height="68" rx="28" fill="#ffffff" ${LINE}/>
      <rect x="412" y="192" width="68" height="36" rx="16" fill="#ffffff" ${THIN}/>
      <rect x="516" y="176" width="104" height="68" rx="28" fill="#ffffff" ${LINE}/>
      <rect x="534" y="192" width="68" height="36" rx="16" fill="#ffffff" ${THIN}/>

      <!-- Confident Kitten Eyes, Triangle Nose, Whiskers & Cat Grin -->
      ${pupEye(458, 318, { rx: 22, ry: 26, lx: 4, ly: 1 })}
      ${pupEye(568, 318, { rx: 21, ry: 25, lx: 4, ly: 1 })}

      <path d="M 498 348 L 534 348 L 516 370 Z" fill="#2b2236"/>
      <path d="M 484 386 Q 500 404 516 386 Q 532 404 548 386" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
      <path d="M 390 344 L 428 352 M 388 372 L 426 372 M 626 344 L 588 352 M 628 372 L 590 372" fill="none" ${FINE}/>
    </svg>`
  },

  // 18. SWEETIE ROYAL PUP — Fluffy West Highland Terrier with Jeweled Tiara on Tasseled Velvet Pillow!
  {
    id: 'paw-sweetie',
    theme: 'paw-patrol',
    title: 'Sweetie Royal Pup',
    emoji: '👑',
    accent: '#f0d4ff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Floating Royal Gems & Sparkles -->
      <path d="M 152 174 L 194 222 L 152 272 L 110 222 Z" fill="#ffffff" ${LINE}/>
      <path d="M 152 198 L 174 222 L 152 248 L 130 222 Z" fill="#ffffff" ${THIN}/>
      <path d="M 848 174 L 890 222 L 848 272 L 806 222 Z" fill="#ffffff" ${LINE}/>
      <path d="M 848 198 L 870 222 L 848 248 L 826 222 Z" fill="#ffffff" ${THIN}/>
      ${star(160, 444, 34, 14, THIN)}
      ${star(840, 444, 34, 14, THIN)}

      <!-- Plush Velvet Royal Pillow with 4 Big Corner Tassels -->
      <circle cx="170" cy="606" r="26" fill="#ffffff" ${LINE}/>
      <circle cx="830" cy="606" r="26" fill="#ffffff" ${LINE}/>
      <circle cx="174" cy="726" r="26" fill="#ffffff" ${LINE}/>
      <circle cx="826" cy="726" r="26" fill="#ffffff" ${LINE}/>
      <path d="M 188 602 Q 500 560 812 602 C 862 642 854 722 788 742 Q 500 778 212 742 C 146 722 138 642 188 602 Z" fill="#ffffff" ${LINE}/>
      <path d="M 176 672 Q 500 706 824 672" fill="none" ${THIN}/>

      <!-- Perky Fluffy Westie Terrier Tail -->
      <path d="M 612 586 C 678 582 722 530 712 476 C 706 444 668 444 660 472 C 652 502 634 524 602 532 Z" fill="#ffffff" ${LINE}/>

      <!-- Seated Fluffy Terrier Hind Haunch & Body -->
      <path d="M 358 552 C 322 578 326 646 376 666 L 444 666 Z" fill="#ffffff" ${LINE}/>
      <path d="M 642 552 C 678 578 674 646 624 666 L 556 666 Z" fill="#ffffff" ${LINE}/>
      <path d="M 380 444 C 352 512 362 610 412 652 C 462 674 538 674 588 652 C 638 610 648 512 620 444 Z" fill="#ffffff" ${LINE}/>
      <!-- Scalloped Fluffy Chest Fur -->
      <path d="M 432 496 C 414 554 436 622 500 630 C 564 622 586 554 568 496 Z" fill="#ffffff" ${THIN}/>

      <!-- Dainty Curved Front Westie Legs & Paws Resting Neatly on Cushion! -->
      <path d="M 412 548 C 396 592 406 632 420 666 L 474 666 C 476 626 476 588 468 548 Z" fill="#ffffff" ${LINE}/>
      <path d="M 532 548 C 524 588 524 626 526 666 L 580 666 C 594 632 604 592 588 548 Z" fill="#ffffff" ${LINE}/>
      <ellipse cx="442" cy="668" rx="44" ry="24" fill="#ffffff" ${LINE}/>
      <ellipse cx="558" cy="668" rx="44" ry="24" fill="#ffffff" ${LINE}/>
      <path d="M 428 666 L 428 688 M 454 666 L 454 688 M 546 666 L 546 688 M 572 666 L 572 688" fill="none" ${FINE}/>

      <!-- Fancy Scalloped Royal Collar & Crown Shield Tag -->
      <path d="M 384 432 Q 500 472 616 432 L 606 474 Q 554 504 500 492 Q 446 504 394 474 Z" fill="#ffffff" ${LINE}/>
      <circle cx="500" cy="512" r="36" fill="#ffffff" ${LINE}/>
      <path d="M 478 524 L 482 500 L 494 510 L 500 492 L 506 510 L 518 500 L 522 524 Z" fill="#ffffff" ${FINE}/>

      <!-- Pointy West Highland Terrier Ears -->
      <path d="M 366 286 L 310 144 L 434 212 Z" fill="#ffffff" ${LINE}/>
      <path d="M 370 266 L 336 182 L 412 222 Z" fill="#ffffff" ${THIN}/>
      <path d="M 634 286 L 690 144 L 566 212 Z" fill="#ffffff" ${LINE}/>
      <path d="M 630 266 L 664 182 L 588 222 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Scruffy Westie Head with Cheek Tufts -->
      <path d="M 358 308 C 358 234 416 196 500 196 C 584 196 642 234 642 308 L 678 332 L 646 360 L 666 388 L 622 406 C 602 442 556 456 500 452 C 444 456 398 442 378 406 L 334 388 L 354 360 L 322 332 Z" fill="#ffffff" ${LINE}/>

      <!-- Ornate Jeweled Princess Tiara -->
      <path d="M 412 206 L 396 122 L 452 158 L 500 88 L 548 158 L 604 122 L 588 206 Q 500 224 412 206 Z" fill="#ffffff" ${LINE}/>
      <path d="M 500 142 L 516 168 L 500 194 L 484 168 Z" fill="#ffffff" ${THIN}/>
      <circle cx="444" cy="180" r="11" fill="#ffffff" ${FINE}/>
      <circle cx="556" cy="180" r="11" fill="#ffffff" ${FINE}/>

      <!-- Sassy Lashed Cartoon Eyes, Cute Rosy Cheeks, Nose & Sweet Royal Smile -->
      <ellipse cx="402" cy="360" rx="20" ry="12" fill="#ffffff" ${FINE}/>
      <ellipse cx="598" cy="360" rx="20" ry="12" fill="#ffffff" ${FINE}/>

      ${pupEye(442, 312, { rx: 23, ry: 28, lx: 2, ly: 1, lashes: -1 })}
      ${pupEye(558, 312, { rx: 23, ry: 28, lx: -2, ly: 1, lashes: 1 })}

      ${pupNose(500, 354, 42, 26)}
      <path d="M 464 394 Q 500 420 536 394" fill="none" stroke="#2b2236" stroke-width="7" stroke-linecap="round"/>
    </svg>`
  },

  // 19. MIGHTY SUPER PUP — Heroic Superhero Pup Soaring Diagonally Through the Sky!
  {
    id: 'paw-mighty-pups',
    theme: 'paw-patrol',
    title: 'Mighty Super Pup',
    emoji: '⚡',
    accent: '#ffe49e',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Comic Energy Bursts, Stars & Lightning Bolts -->
      ${star(142, 166, 50, 22, LINE)}
      ${star(864, 148, 44, 19, LINE)}
      <path d="M 152 346 L 96 446 L 146 446 L 112 544 L 208 424 L 154 424 Z" fill="#ffffff" ${THIN}/>
      <path d="M 874 366 L 818 466 L 868 466 L 834 564 L 930 444 L 876 444 Z" fill="#ffffff" ${THIN}/>

      <!-- Fluffy Sky Clouds Below -->
      ${cloud(172, 694, 1.05)}
      ${cloud(802, 696, 1.0)}

      <!-- Dynamic Comic Speed Lines -->
      <path d="M 106 604 L 222 536 M 148 642 L 258 578 M 724 274 L 826 214" fill="none" ${THIN}/>

      <!-- Billowing Flowing Superhero Cape Streaming Diagonally Back-Left! -->
      <path d="M 462 344 C 354 374 226 424 128 506 C 186 544 256 548 318 524 C 296 574 336 624 416 594 C 476 572 528 528 564 476 Z" fill="#ffffff" ${LINE}/>

      <!-- Trailing Flying Back Legs & Super Boots (Diagonal Soaring Pose!) -->
      <path d="M 392 522 C 334 564 276 608 242 586 C 218 570 236 528 286 502 L 386 462 Z" fill="#ffffff" ${LINE}/>
      <path d="M 294 498 L 320 554 L 254 588 C 228 594 220 556 244 532 Z" fill="#ffffff" ${THIN}/>

      <path d="M 436 558 C 386 616 338 666 298 650 C 268 638 282 590 328 558 L 424 504 Z" fill="#ffffff" ${LINE}/>
      <path d="M 336 552 L 372 602 L 314 652 C 286 662 272 624 294 596 Z" fill="#ffffff" ${THIN}/>

      <!-- Heroic Punching Front Right Arm Extended Up-Right Like Superman! -->
      <path d="M 610 342 C 674 274 736 226 786 206 C 824 192 848 232 820 264 C 780 308 712 362 634 402 Z" fill="#ffffff" ${LINE}/>
      <!-- Power Wrist Cuff -->
      <path d="M 734 242 L 774 286 L 750 308 L 710 264 Z" fill="#ffffff" ${THIN}/>

      <!-- Super-Suit Angled Hero Torso -->
      <path d="M 380 484 C 414 412 496 356 592 346 C 638 394 614 496 544 544 C 468 596 382 560 380 484 Z" fill="#ffffff" ${LINE}/>
      <!-- Utility Belt Across Waist -->
      <path d="M 402 452 L 502 558 L 472 582 L 374 478 Z" fill="#ffffff" ${THIN}/>
      <circle cx="446" cy="518" r="20" fill="#ffffff" ${LINE}/>

      <!-- Glowing Lightning-Paw Chest Shield Emblem -->
      <path d="${shieldD(548, 438, 102, 112)}" fill="#ffffff" ${LINE}/>
      <path d="M 556 396 L 522 444 L 548 444 L 534 484 L 578 434 L 552 434 Z" fill="#ffffff" ${THIN}/>

      <!-- Tucked Energetic Near Front Paw -->
      <path d="M 516 474 C 572 498 626 528 638 566 C 648 596 608 620 568 594 C 534 572 504 542 478 518 Z" fill="#ffffff" ${LINE}/>
      <path d="M 552 528 L 584 574 L 560 588 L 528 542 Z" fill="#ffffff" ${THIN}/>

      <!-- Pointy Superhero Pup Ears Swept Back in Flight -->
      <path d="M 508 258 L 418 134 L 558 184 Z" fill="#ffffff" ${LINE}/>
      <path d="M 512 240 L 452 162 L 542 194 Z" fill="#ffffff" ${THIN}/>
      <path d="M 656 202 L 732 82 L 604 146 Z" fill="#ffffff" ${LINE}/>
      <path d="M 648 188 L 696 114 L 614 156 Z" fill="#ffffff" ${THIN}/>

      <!-- Heroic Mighty Pup Head (3/4 upward-right!) -->
      <path d="M 488 264 C 488 182 548 142 630 148 C 708 154 756 200 752 272 C 770 296 772 332 746 360 C 718 392 664 410 598 404 C 522 396 488 344 488 264 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Sculpted Domino Superhero Eye Mask! -->
      <path d="M 504 236 C 538 206 592 214 648 234 C 696 212 738 214 756 244 C 750 292 706 310 666 296 C 652 290 644 278 636 278 C 628 278 620 290 604 296 C 556 310 510 286 504 236 Z" fill="#ffffff" ${LINE}/>

      <!-- Bright Determined Hero Eyes Inside Mask -->
      ${pupEye(596, 260, { rx: 22, ry: 25, lx: 5, ly: -1 })}
      ${pupEye(698, 260, { rx: 20, ry: 24, lx: 4, ly: -1 })}

      <!-- Sculpted Hero Snout, Nose & Confident Grin -->
      ${pupNose(676, 308, 44, 28)}
      <path d="M 616 346 Q 666 378 720 344" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round"/>
      <path d="M 652 356 C 654 384 686 384 690 356 Z" fill="#ffffff" ${FINE}/>
    </svg>`
  },

  // 20. SEA PATROLLER BOAT — Iconic Chunky Amphibious Rescue Ship with Crane & Lifebuoy!
  {
    id: 'paw-sea-patroller',
    theme: 'paw-patrol',
    title: 'Sea Patroller Boat',
    emoji: '⛵',
    accent: '#b8ecff',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800">
      <rect x="0" y="0" width="1000" height="800" fill="#ffffff"/>

      <!-- Cheerful Sun & Fluffy Sky Cloud -->
      <circle cx="136" cy="130" r="46" fill="#ffffff" ${LINE}/>
      <path d="M 136 54 L 147 76 L 125 76 Z" fill="#ffffff" ${THIN}/>
      <path d="M 136 206 L 147 184 L 125 184 Z" fill="#ffffff" ${THIN}/>
      <path d="M 60 130 L 82 119 L 82 141 Z" fill="#ffffff" ${THIN}/>
      <path d="M 212 130 L 190 119 L 190 141 Z" fill="#ffffff" ${THIN}/>
      ${cloud(816, 146, 0.85)}

      <!-- Cartoon Seagulls -->
      <path d="M 264 206 Q 294 170 324 202 Q 354 170 384 206" fill="none" stroke="#2b2236" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 704 252 Q 726 224 748 248 Q 770 224 792 252" fill="none" stroke="#2b2236" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Back Ocean Wave Layer -->
      <path d="M -10 584 Q 125 530 250 584 Q 375 638 500 584 Q 625 530 750 584 Q 880 638 1010 584 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>

      <!-- Working Deck Rescue Crane on Stern (Left Deck!) -->
      <rect x="208" y="346" width="52" height="80" rx="10" fill="#ffffff" ${LINE}/>
      <path d="M 218 358 L 138 268 L 166 244 L 254 338 Z" fill="#ffffff" ${LINE}/>
      <circle cx="152" cy="256" r="18" fill="#ffffff" ${THIN}/>
      <!-- Crane Cable & Rescue Hook -->
      <path d="M 138 272 L 138 356" fill="none" ${THIN}/>
      <path d="M 138 356 C 154 358 156 388 134 394 C 118 398 112 384 118 372" fill="none" ${LINE}/>

      <!-- Flagpole & Waving Paw Pennant Flag -->
      <rect x="614" y="130" width="18" height="148" rx="8" fill="#ffffff" ${LINE}/>
      <path d="M 632 138 Q 714 118 782 156 Q 716 194 632 218 Z" fill="#ffffff" ${LINE}/>
      ${pawPrint(688, 174, 0.58, FINE)}

      <!-- Radar Lightbar on Curved Bridge Roof -->
      <rect x="448" y="206" width="96" height="36" rx="14" fill="#ffffff" ${LINE}/>
      <rect x="482" y="208" width="28" height="32" fill="#ffffff" ${THIN}/>

      <!-- Elevated Curved Panoramic Captain's Bridge Cabin -->
      <path d="M 332 422 C 344 334 374 244 434 244 L 614 244 C 668 244 686 334 694 422 Z" fill="#ffffff" ${LINE}/>
      <!-- Panoramic Bridge Windows -->
      <path d="M 374 378 C 384 316 404 278 446 278 L 516 278 L 516 378 Z" fill="#ffffff" ${LINE}/>
      <path d="M 536 378 L 536 278 L 612 278 C 646 278 656 318 662 378 Z" fill="#ffffff" ${LINE}/>

      <!-- Iconic Chunky Amphibious Sea Patroller Hull -->
      <path d="M 104 434 C 170 416 324 410 500 410 C 676 410 824 416 894 446 L 838 622 L 182 622 Z" fill="#ffffff" ${LINE}/>
      <!-- Bold Waterline Hull Stripe -->
      <path d="M 134 504 L 874 504 L 856 562 L 158 562 Z" fill="#ffffff" ${LINE}/>

      <!-- Circular Porthole Windows -->
      <circle cx="294" cy="462" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="294" cy="462" r="14" fill="#ffffff" ${THIN}/>
      <circle cx="404" cy="462" r="28" fill="#ffffff" ${LINE}/>
      <circle cx="404" cy="462" r="14" fill="#ffffff" ${THIN}/>

      <!-- Big Striped Rescue Lifebuoy Ring Hung on Hull -->
      <circle cx="566" cy="500" r="56" fill="#ffffff" ${LINE}/>
      <circle cx="566" cy="500" r="26" fill="#ffffff" ${LINE}/>
      <path d="M 548 446 L 584 446 L 578 476 L 554 476 Z" fill="#ffffff" ${THIN}/>
      <path d="M 548 554 L 584 554 L 578 524 L 554 524 Z" fill="#ffffff" ${THIN}/>
      <path d="M 512 482 L 512 518 L 542 512 L 542 488 Z" fill="#ffffff" ${THIN}/>
      <path d="M 620 482 L 620 518 L 590 512 L 590 488 Z" fill="#ffffff" ${THIN}/>

      <!-- GIANT Bold PAW Patrol Shield Badge on Ship Bow! -->
      <path d="${shieldD(754, 496, 114, 126)}" fill="#ffffff" ${LINE}/>
      <path d="${shieldD(754, 496, 86, 98)}" fill="#ffffff" ${THIN}/>
      ${pawPrint(754, 498, 0.94, FINE)}

      <!-- Chunky Amphibious Retractable Wheel-Pod Bumpers on Lower Hull -->
      <rect x="236" y="582" width="112" height="52" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="444" y="582" width="112" height="52" rx="22" fill="#ffffff" ${LINE}/>
      <rect x="652" y="582" width="112" height="52" rx="22" fill="#ffffff" ${LINE}/>

      <!-- Big Curling Front Cartoon Ocean Waves -->
      <path d="M -10 644 Q 115 584 240 644 Q 365 704 490 644 Q 615 584 740 644 Q 875 704 1010 644 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
      <path d="M -10 726 Q 160 676 330 726 Q 500 776 670 726 Q 840 676 1010 726 L 1010 810 L -10 810 Z" fill="#ffffff" ${LINE}/>
    </svg>`
  }
];
