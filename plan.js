/* Wavyroom's indicative furnished plans. Coordinates and dimensions in mm.
   Exterior footprint includes the entry deck. Never use for construction. */
(() => {
  'use strict';
  window.roomPlan = (kind, purpose, metric = false) => {
    const sauna = kind === 'sauna', large = kind === 'studio';
    const L = large ? 4403 : 3300, W = large ? 2513 : 2500;
    const T = 150, porch = sauna ? 800 : 590, left = porch + T, right = L - T;
    const cy = W / 2, cx = (left + right) / 2;
    const ink = '#30332f', line = '#575952', oak = '#e0c6a3', warm = '#efddc3';
    const paper = '#fffefa', sand = '#ebe8dd', faint = '#b5b2a7', sage = '#a9b197';
    const rect = (x, y, w, h, fill = paper, sw = 13, rx = 0, s = line) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" stroke="${s}" stroke-width="${sw}" fill="${fill}"/>`;
    const dot = (x, y, r, fill = paper, sw = 13, s = line) =>
      `<circle cx="${x}" cy="${y}" r="${r}" stroke="${s}" stroke-width="${sw}" fill="${fill}"/>`;
    const path = (d, sw = 13, s = line, fill = 'none', attrs = '') =>
      `<path d="${d}" stroke="${s}" stroke-width="${sw}" fill="${fill}" ${attrs}/>`;
    const at = (x, y, contents, angle = 0) =>
      `<g transform="translate(${x} ${y}) rotate(${angle})">${contents}</g>`;
    const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
    const dim = mm => {
      const inch = Math.round(mm / 25.4);
      return metric ? mm.toLocaleString('en-US') + ' mm' : Math.floor(inch / 12) + '′ ' + inch % 12 + '″';
    };
    // Cut walls, double glazing, threshold, an outswing door and entry seating.
    const bottom = W - T, hinge = Math.round(cy) + 975, opening = hinge - 851;
    const gx = porch + (sauna ? 505 : 630), end = sauna ? right - 1080 : L - 265;
    let shell = rect(0, 0, porch, W, '#d8d5cc', 16);
    shell += repeat(sauna ? 7 : 5, i => path(`M${porch * (i + 1) / (sauna ? 8 : 6)} 0V${W}`, 8, '#aaa89f'));
    shell += rect(porch - 430, 82, 410, 1150, '#bbb7ac', 16);
    shell += repeat(3, i => path(`M${porch - 330 + i * 104} 82v1150`, 8, '#777870'));
    shell += rect(left, T, right - left, W - 2 * T, '#faf9f4', 0);
    shell += repeat(13, i => path(`M${left} ${T + (i+1) * (W - 2*T) / 14}H${right}`, 5, '#e2ded3'));
    shell += path(`M${porch} ${opening}V0H${L}V${W}H${end}v-${T}H${right}V${T}H${left}V${opening}Z M${porch} ${hinge}V${W}H${gx}v-${T}H${left}V${hinge}Z`, 0, ink, ink);
    shell += rect(gx, bottom + 20, end - gx, T - 40, '#e8f1f0', 17, 0, ink);
    shell += path(`M${gx} ${bottom+75}H${end}`, 11);
    if (!sauna) shell += rect((gx + end) / 2 - 25, bottom + 5, 50, T - 10, ink, 0);
    shell += rect(porch, opening, T, 44, ink, 0) + rect(porch, hinge - 44, T, 44, ink, 0);
    shell += path(`M${porch} ${hinge-816}a794 794 0 0 0 -794 794`, 13, line, 'none', 'stroke-dasharray="43 27"');
    shell += rect(porch - 794, hinge - 44, 794, 44, paper, 17, 0, ink);
    shell += path(`M${porch-693} ${hinge-91}v142`, 20, ink);
    const plant = at(0,0, dot(0,0,106,warm) + repeat(7, i =>
      at(0,0,path(`M0 0Q-85 -64 0 -${130 + 25*(i%3)}Q85 -73 0 0Z`,8,'#66715a',i%2 ? '#b6bca6' : '#cbd0bb'),i * 360/7)) + dot(0,0,15,ink,0));
    const rug = (x, y, w, h) => at(x, y, rect(0,0,w,h,sand,9,24,faint) + rect(40,40,w-80,h-80,'none',8,8,faint)
      + repeat(2, i => repeat(18, j => path(`M${i*w} ${55+(h-110)*j/17}h${i?31:-31}`,7,faint))));
    const books = rect(-85,-110,170,220,paper,10) + at(0,0,rect(-78,-105,156,210,sand,10)+path('M-54 -105v210',8),-12);
    const chair = rect(-199,-206,404,412, paper, 14, 88) + rect(-237,-218,69,436,oak,14,34);
    const sideboard = w => rect(left+38, T+30, w, 315, warm, 14, 6)
      + repeat(3,i=>path(`M${left+38+(i+1)*w/4} ${T+30}v315`,8,'#928572'))
      + at(left+200,T+168,plant);
    const titles = { office:'Home office', play:'Playroom', yoga:'Yoga room', prayer:'Prayer room' };
    let furniture = '';
    if (sauna) {
      // Two bench tiers span the full interior width, opposite the entrance.
      for (const i of [1,0]) {
        const x = right - 540 * (i+1);
        furniture += rect(x, T, 540, 2200, i ? warm : oak, 15)
          + repeat(5,j=>path(`M${x+90*(j+1)} ${T}v2200`,9,'#a88f72'));
      }
      const stones = repeat(6,i=>at(0,0,dot(0,-87,37,'#9a9c95',8,ink),i*60));
      furniture += at(left+345, T+375, rect(-248,-248,496,496,'none',14,68)
        + dot(0,0,179,line,18,ink) + dot(0,0,46,'#aaa9a1',7,ink) + stones);
      furniture += repeat(5,i=>rect(100+i*131,W-94,45,94,ink,0));
    } else if (purpose === 'play') {
      const tx = right - 595;
      furniture += sideboard(large ? 1680 : 1050);
      furniture += rug(left+190, 682, large ? 1640 : 880, 1280);
      furniture += at(tx,cy-593,chair,90) + at(tx,cy+593,chair,-90)
        + dot(tx,cy,425,warm,15) + at(tx-28,cy+45,books,18) + dot(tx+179,cy-103,65,paper,10);
      const mx = left + (large?933:590);
      furniture += at(mx,cy,rect(-129,-138,184,184,oak,11,13),12)
        + at(mx+155,cy+147,rect(-83,-83,166,166,sage,12,8),-16)
        + dot(mx-147,cy+168,96,paper,12);
    } else if (purpose === 'yoga') {
      const mx = cx + (large?0:50);
      furniture += at(left+257,393,plant);
      furniture += at(mx, cy + 88,rect(-925,-337,1850,674,'#d6dbcc',15,38)
        + rect(762,-360,163,720,sage,13,48)
        + path('M-835 -337v674 M-774 -337v674',9,'#89917b')
        + rect(-308,-653,228,154,warm,12,24) + rect(-36,-653,228,154,warm,12,24));
      furniture += at(right-294,436,dot(0,0,164,sand) + dot(0,0,125,warm,9)
        + path('M-74 14c-52 -83 144 -93 125 -17c-17 55 -73 56 -65 11',10));
      if (large) furniture += at(right - 320,bottom - 290,plant);
    } else if (purpose === 'prayer') {
      const dx = right - 365;
      furniture += rug(left+244,540,right-left-768,1430)
        + at(dx,cy,rect(-206,-667,412,1334,oak,15,17)
        + path('M-84 0q-49 -60 -27 -206h244q-22 138 27 206q-49 68 -27 206h-244q-22 -146 27 -206Z',11,line,paper)
        + path('M-84 0h244',10) + dot(0,-502,60,paper,10) + dot(0,502,60,paper,10),180);
      furniture += at(dx - (large ? 926 : 665),cy,rect(-180,-297,360,594,'#c6bdab',13,55)
        + rect(-143,-260,286,520,'none',9,37,'#968c77'));
      furniture += at(left+267,421,plant);
    } else {
      // Office, facing the back wall, with a monitor, keyboard and desk lamp.
      const dx = L - 940;
      furniture += rug(large ? left+600 : left+185, 469,large ? 2220 : 1520,1575);
      furniture += at(dx-328,cy,chair);
      furniture += at(dx,cy, rect(0,-951,650,1902,oak,15,15)
        + rect(330,-134,173,268,'#a7a69c',10,22)
        + rect(362,-351,52,702,ink,0,8)
        + rect(103,-202,143,404,paper,12,17) + rect(119,268,93,142,paper,12,45)
        + at(292,647,books,90) + dot(387,-663,98,sand)
        + path('M387 -663l-144 -48l-57 133',20)
        + dot(186,-578,85,paper,13));
      furniture += at(left+257,402,plant);
      if (large) furniture += rect(left+550,T+30,1130,284,warm,14,8)
        + at(left+833,T+167,books,90) + path(`M${left+1115} ${T+30}v284`,10);
    }
    const measure = (length, vertical) => {
      const offset = vertical ? 1 : -1, label = dim(length);
      const d = 315 * offset, fs=large?178:158;
      const ext = 453 * offset, gap = (label.length * 0.29 + 0.45) * fs;
      return path(`M0 ${offset*54}V${ext} M${length} ${offset*54}V${ext}`,10,'#8e918b')
        + path(`M-79 ${d}H${length/2-gap} M${length/2+gap} ${d}H${length+79}`,12,ink)
        + path(`M-54 ${d+54}l108 -108 M${length-54} ${d+54}l108 -108`,24,ink)
        + `<text x="${length/2}" y="${d+fs*0.34}" text-anchor="middle" fill="${ink}" stroke="none" font-family="Helvetica Neue,Arial,sans-serif" font-size="${fs}" font-weight="500">${label}</text>`;
    };
    const name = sauna ? 'Sauna' : 'Studio, ' + (Object.prototype.hasOwnProperty.call(titles,purpose) ? titles[purpose] : titles.office);
    const label = `${name} floor plan, ${dim(L)} by ${dim(W)} overall, including the entry deck.`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-355 -575 ${L+960} ${W+764}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">
      <title>${label}</title>
      <style>
        @media (prefers-reduced-motion: no-preference) {
          @keyframes wrPlanIn { from {opacity:.08} to {opacity:1} }
          @keyframes wrPlanTrace { 0% {stroke-dashoffset:1} 85% {opacity:1} 100% {stroke-dashoffset:0;opacity:0} }
          .wr-plan-shell { animation:wrPlanIn .56s ease both }
          .wr-plan-trace { stroke-dasharray:1; animation:wrPlanTrace .8s cubic-bezier(.25,.6,.4,1) both }
          .wr-plan-furniture { animation:wrPlanIn .56s .2s ease both }
          .wr-plan-dims { animation:wrPlanIn .5s .34s ease both }
        }
      </style>
      <g class="wr-plan-shell">${shell}</g>
      <path class="wr-plan-trace" d="M${porch} ${opening}V0H${L}V${W}H${porch}V${hinge}" stroke="${ink}" fill="none" pathLength="1" stroke-width="24" opacity="0"/>
      <g class="wr-plan-furniture">${furniture}</g>
      <g class="wr-plan-dims">${measure(L,false)}${at(L,W,measure(W,true),-90)}</g>
    </svg>`;
  };
})();
