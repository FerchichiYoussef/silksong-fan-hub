// Each motif composes shapes into three depth layers plus effects.
// Colours are tokens resolved against the region palette:
//   far / mid / near = palette.layers[0..2], glow = palette.glow.
import {
  W, H, range, ridge, drips, spire, lancet, bell, spiral, cage, deadTree, blades, mushroom, peaks, shaft,
} from './shapes.js';

const fill = (d, c, extra = {}) => ({ d, fill: c, ...extra });
const line = (d, c, sw, extra = {}) => ({ d, stroke: c, sw, ...extra });

function grotto(rng) {
  const far = [
    fill(ridge(rng, 120, 50, 9, { top: true }), 'far'),
    fill(drips(rng, 16, 130, 60, 220), 'far'),
    fill(ridge(rng, 640, 55, 8), 'far'),
    fill(mushroom(330, 650, 190, 150) + mushroom(1260, 640, 240, 190), 'far', { opacity: 0.9 }),
  ];
  let moss = '';
  for (let i = 0; i < 16; i++) {
    const x = range(rng, 0, W);
    const len = range(rng, 90, 300);
    moss += `M${x} -10 Q${x + range(rng, -18, 18)} ${len * 0.5} ${x + range(rng, -8, 8)} ${len} `;
  }
  const mid = [
    line(moss, 'mid', 14, { linecap: 'round' }),
    fill(ridge(rng, 730, 45, 9), 'mid'),
    fill(mushroom(160, 740, 140, 110) + mushroom(1440, 735, 170, 130), 'mid'),
  ];
  const near = [
    fill(ridge(rng, 835, 40, 7), 'near'),
    fill(mushroom(70, 900, 300, 230) + mushroom(1530, 900, 240, 200) + mushroom(1390, 900, 120, 90), 'near'),
  ];
  const fx = [fill(shaft(780, 80, 160), 'glow', { opacity: 0.08, blur: true }), fill(shaft(980, 46, 120), 'glow', { opacity: 0.06, blur: true })];
  return { far, mid, near, fx, glowAt: [800, 380] };
}

function bones(rng) {
  let ribs = '';
  for (let i = 0; i < 7; i++) {
    const x = 520 + i * 120;
    ribs += `M${x} 300 Q${x - 150} ${380 + i * 6} ${x - 110} 660 `;
    ribs += `M${x + 10} 300 Q${x + 160} ${380 + i * 6} ${x + 130} 660 `;
  }
  const spine = `M440 300 Q900 260 1360 300`;
  let verts = '';
  for (let i = 0; i < 7; i++) verts += `M1240 ${820 - i * 74} h70 v52 h-70 Z `;
  const far = [fill(ridge(rng, 660, 40, 8), 'far'), line(ribs, 'far', 26, { linecap: 'round' }), line(spine, 'far', 34, { linecap: 'round' })];
  const mid = [fill(ridge(rng, 760, 50, 9), 'mid'), fill(verts, 'mid'), line(`M120 760 Q260 520 420 760 M180 760 Q290 600 380 760`, 'mid', 22, { linecap: 'round' })];
  const skull = `M60 860 Q60 700 210 690 Q360 700 360 840 L330 860 L300 830 L270 870 L240 830 L210 870 L180 830 L150 870 L120 830 Z`;
  const near = [fill(ridge(rng, 850, 30, 7), 'near'), fill(skull, 'near'), fill(drips(rng, 9, -10, 60, 160), 'near')];
  const eyes = `M140 760 a26 20 0 1 0 52 0 a26 20 0 1 0 -52 0 Z M230 760 a26 20 0 1 0 52 0 a26 20 0 1 0 -52 0 Z`;
  return { far, mid, near, fx: [fill(eyes, 'glow', { opacity: 0.35 })], glowAt: [900, 300] };
}

function docks(rng) {
  let stacks = '';
  let tops = '';
  for (let i = 0; i < 6; i++) {
    const x = 160 + i * 250 + range(rng, -30, 30);
    const h = range(rng, 220, 420);
    stacks += `M${x} 700 L${x} ${700 - h} L${x + 54} ${700 - h} L${x + 54} 700 Z `;
    tops += `M${x - 6} ${700 - h - 10} h66 v14 h-66 Z `;
  }
  const crane = `M300 780 L300 250 L330 250 L330 780 Z M300 250 L880 200 L882 214 L330 270 Z M1250 780 L1250 300 L1276 300 L1276 780 Z M1276 300 L900 260 L900 272 L1276 318 Z`;
  const chains = `M760 206 L760 470 M1000 266 L1000 520 M200 -10 L200 330 M1460 -10 L1460 260`;
  const hooks = `M748 470 h24 v40 q-12 22 -24 0 Z M988 520 h24 v40 q-12 22 -24 0 Z`;
  const deck = `M-80 840 L1680 840 L1680 920 L-80 920 Z`;
  let posts = '';
  for (let x = 40; x < W; x += 150) posts += `M${x} 840 v-90 h22 v90 Z `;
  return {
    far: [fill(ridge(rng, 700, 25, 8), 'far'), fill(stacks, 'far'), fill(tops, 'glow', { opacity: 0.55 })],
    mid: [fill(crane, 'mid'), line(chains, 'mid', 6, { dash: '10 6' }), fill(hooks, 'mid'), fill(ridge(rng, 790, 18, 6), 'mid')],
    near: [fill(deck, 'near'), fill(posts, 'near')],
    fx: [fill(`M-80 860 L1680 860 L1680 920 L-80 920 Z`, 'glow', { opacity: 0.35, blur: true })],
    glowAt: [800, 760],
  };
}

function fields(rng) {
  const giant = `M900 600 Q900 360 1180 340 Q1460 350 1480 600 Z M1010 420 L960 250 L1050 400 Z M1330 400 L1420 230 L1380 420 Z`;
  return {
    far: [fill(ridge(rng, 600, 30, 6), 'far'), fill(giant, 'far', { opacity: 0.85 })],
    mid: [fill(ridge(rng, 720, 35, 8), 'mid'), line(blades(rng, 160, 735, 30, 90), 'mid', 3, { linecap: 'round' })],
    near: [fill(ridge(rng, 860, 25, 7), 'near'), line(blades(rng, 120, 880, 90, 260), 'near', 5, { linecap: 'round' })],
    fx: [fill(shaft(500, 200, 280), 'glow', { opacity: 0.07, blur: true })],
    glowAt: [560, 260],
  };
}

function moor(rng) {
  let rain = '';
  for (let i = 0; i < 140; i++) {
    const x = range(rng, -100, W + 100);
    const y = range(rng, -40, H);
    rain += `M${x} ${y} l-14 46 `;
  }
  const house = `M1150 600 L1150 540 L1190 510 L1230 540 L1230 600 Z`;
  return {
    far: [fill(ridge(rng, 610, 20, 6), 'far'), fill(house, 'far'), line(deadTree(rng, 340, 620, 160) + deadTree(rng, 820, 610, 120), 'far', 6, { linecap: 'round' })],
    mid: [fill(ridge(rng, 740, 30, 7), 'mid'), line(deadTree(rng, 200, 760, 340) + deadTree(rng, 1350, 750, 280), 'mid', 12, { linecap: 'round' }), line(blades(rng, 60, 750, 30, 70), 'mid', 3)],
    near: [fill(ridge(rng, 860, 25, 7), 'near'), line(blades(rng, 70, 890, 80, 200), 'near', 5, { linecap: 'round' })],
    fx: [line(rain, 'glow', 1.5, { opacity: 0.22 }), fill(`M1178 560 h24 v22 h-24 Z`, 'glow', { opacity: 0.9 })],
    glowAt: [1190, 520],
  };
}

function bells(rng) {
  let town = '';
  let bellsFar = '';
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 180 + range(rng, -30, 30);
    const h = range(rng, 140, 320);
    const w = range(rng, 70, 110);
    town += spire(x, 720, w, h, 0.9);
    bellsFar += bell(x, 720 - h + 30, w * 0.45);
  }
  const towers = spire(300, 900, 200, 560, 0.8) + spire(1320, 900, 220, 600, 0.8);
  let hang = '';
  let ropes = '';
  for (let i = 0; i < 5; i++) {
    const x = 520 + i * 150 + range(rng, -20, 20);
    const y = range(rng, 140, 340);
    ropes += `M${x} -10 L${x} ${y} `;
    hang += bell(x, y, range(rng, 60, 90));
  }
  return {
    far: [fill(town, 'far'), fill(bellsFar, 'glow', { opacity: 0.28 })],
    mid: [fill(towers, 'mid'), fill(bell(300, 420, 120) + bell(1320, 380, 130), 'glow', { opacity: 0.45 })],
    near: [line(ropes, 'near', 4), fill(hang, 'near'), fill(ridge(rng, 880, 14, 8), 'near')],
    fx: [],
    glowAt: [800, 320],
  };
}

function shells(rng) {
  let stems = '';
  for (let i = 0; i < 6; i++) {
    const x = 120 + i * 280 + range(rng, -40, 40);
    const top = range(rng, 160, 340);
    stems += `M${x} 700 Q${x + 60} ${(700 + top) / 2} ${x + 20} ${top} ` + spiral(x + 70, top, 54, 2.2, i % 2 ? 1 : -1);
  }
  let shellsMid = '';
  [240, 760, 1320].forEach((x, i) => {
    shellsMid += spiral(x, 690 - i * 10, 110 - i * 10, 3.1, i % 2 ? -1 : 1);
  });
  return {
    far: [fill(ridge(rng, 680, 30, 7), 'far'), line(stems, 'far', 10, { linecap: 'round' })],
    mid: [fill(ridge(rng, 780, 35, 8), 'mid'), line(shellsMid, 'mid', 22, { linecap: 'round' })],
    near: [fill(ridge(rng, 870, 20, 7), 'near'), line(spiral(90, 760, 120, 2.4) + spiral(1530, 740, 140, 2.4, -1), 'near', 16, { linecap: 'round' })],
    fx: [fill(shaft(700, 140, 200), 'glow', { opacity: 0.06, blur: true })],
    glowAt: [760, 300],
  };
}

function steps(rng) {
  const city = spire(800, 260, 70, 140, 1.2) + spire(720, 260, 44, 90) + spire(880, 260, 44, 100);
  let stair = '';
  for (let i = 0; i < 9; i++) stair += `M${80 + i * 170} 780 L${80 + i * 170} ${700 - i * 38} L${250 + i * 170} ${700 - i * 38} L${250 + i * 170} 780 Z `;
  let wind = '';
  for (let i = 0; i < 26; i++) {
    const y = range(rng, 200, 820);
    const x = range(rng, -100, W);
    wind += `M${x} ${y} q120 -12 260 0 `;
  }
  return {
    far: [fill(city + `M600 262 L1000 262 L1000 290 L600 290 Z`, 'far'), fill(ridge(rng, 560, 40, 6), 'far', { opacity: 0.85 })],
    mid: [fill(stair, 'mid'), fill(ridge(rng, 760, 20, 8), 'mid')],
    near: [fill(ridge(rng, 860, 35, 6), 'near')],
    fx: [line(wind, 'glow', 1.5, { opacity: 0.2 }), fill(lancet(800, 200, 14, 40), 'glow', { opacity: 0.8 })],
    glowAt: [800, 200],
  };
}

function swamp(rng) {
  const pipes = `M-80 360 H700 v60 H-80 Z M640 360 v460 h60 V360 Z M980 200 v600 h70 V200 Z M980 200 H1680 v70 H980 Z`;
  let joints = '';
  [[620, 350], [960, 190], [960, 520], [1300, 190]].forEach(([x, y]) => {
    joints += `M${x} ${y} h100 v26 h-100 Z `;
  });
  let ripples = '';
  for (let i = 0; i < 30; i++) {
    const x = range(rng, -40, W);
    const y = range(rng, 840, 900);
    ripples += `M${x} ${y} h${range(rng, 40, 140)} `;
  }
  return {
    far: [fill(ridge(rng, 640, 30, 7), 'far'), fill(pipes, 'far', { opacity: 0.9 })],
    mid: [fill(joints, 'mid'), line(blades(rng, 90, 830, 60, 200), 'mid', 5, { linecap: 'round' }), fill(drips(rng, 6, 410, 30, 80, 6, 10), 'glow', { opacity: 0.45 })],
    near: [fill(`M-80 830 H1680 V920 H-80 Z`, 'near'), line(blades(rng, 50, 860, 120, 300, -40, 360) + blades(rng, 50, 860, 120, 300, 1240, 1640), 'near', 7, { linecap: 'round' })],
    fx: [line(ripples, 'glow', 2, { opacity: 0.25 })],
    glowAt: [820, 480],
  };
}

function citadel(rng) {
  let sky = '';
  let windows = '';
  for (let i = 0; i < 12; i++) {
    const x = 40 + i * 140 + range(rng, -20, 20);
    const h = range(rng, 180, 420);
    const w = range(rng, 50, 90);
    sky += spire(x, 680, w, h);
    windows += lancet(x, 680 - h + 30, w * 0.28, w * 0.7);
  }
  const facade = spire(800, 900, 420, 520, 0.6) + spire(520, 900, 140, 600) + spire(1080, 900, 140, 600);
  const rose = `M800 520 m-90 0 a90 90 0 1 0 180 0 a90 90 0 1 0 -180 0 Z`;
  let spokes = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    spokes += `M800 520 L${800 + Math.cos(a) * 90} ${520 + Math.sin(a) * 90} `;
  }
  let rail = 'M-80 860 H1680 V920 H-80 Z ';
  for (let x = -60; x < W + 60; x += 46) rail += `M${x} 860 v-60 q11 -16 22 0 v60 Z `;
  return {
    far: [fill(sky, 'far'), fill(windows, 'glow', { opacity: 0.4 })],
    mid: [fill(facade, 'mid'), fill(rose, 'glow', { opacity: 0.55 }), line(spokes, 'mid', 6)],
    near: [fill(rail + 'M-80 800 H1680 V812 H-80 Z', 'near')],
    fx: [fill(shaft(800, 120, 0, 560), 'glow', { opacity: 0.07, blur: true })],
    glowAt: [800, 420],
  };
}

function peak(rng) {
  const farPeaks = peaks(rng, 620, 6, 220, 420);
  let snow = '';
  for (let i = 0; i < 90; i++) {
    snow += `M${range(rng, -40, W)} ${range(rng, -20, H)} a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z `;
  }
  let icicles = 'M-80 820 H1680 V920 H-80 Z ';
  icicles += drips(rng, 14, 820, 30, 90, 8, 20);
  return {
    far: [fill(farPeaks, 'far')],
    mid: [fill(peaks(rng, 760, 4, 160, 300), 'mid')],
    near: [fill(icicles, 'near')],
    fx: [fill(snow, 'glow', { opacity: 0.6 }), fill(shaft(1100, 220, -220), 'glow', { opacity: 0.06, blur: true })],
    glowAt: [1080, 240],
  };
}

function prison(rng) {
  let cells = 'M-80 120 H1680 V700 H-80 Z ';
  let lit = '';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 10; c++) {
      const x = 60 + c * 160;
      const y = 180 + r * 130;
      cells += `M${x} ${y} h60 v80 h-60 Z `;
      if (rng() > 0.72) lit += `M${x + 6} ${y + 6} h48 v68 h-48 Z `;
    }
  }
  let bars = '';
  for (let x = -20; x < W + 40; x += 110) bars += `M${x} -10 h26 V900 h-26 Z `;
  const chains = `M420 -10 Q470 300 380 520 M1180 -10 Q1120 260 1240 460`;
  return {
    far: [fill(cells, 'far', { evenodd: true }), fill(lit, 'glow', { opacity: 0.35 })],
    mid: [line(chains, 'mid', 10, { dash: '18 8' })],
    near: [fill(bars, 'near', { opacity: 0.92 }), fill(ridge(rng, 870, 10, 6), 'near')],
    fx: [],
    glowAt: [800, 420],
  };
}

/** The home page's hero: the Citadel on a crag above a fog-filled, bell-hung abyss. */
// `narrow` recomposes the same scene for phone widths, where only the middle third of the plate shows.
function hero(rng, narrow = false) {
  // Far: a ring of distant spires and the Citadel itself, standing on a crag that plunges into the fog.
  let distant = '';
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 170 + range(rng, -30, 30);
    if (x > 520 && x < 1080) continue;
    distant += spire(x, 470, range(rng, 26, 40), range(rng, 60, 140), 1.3);
  }
  const city = spire(800, 330, 90, 170, 1.3) + spire(700, 330, 54, 110) + spire(900, 330, 54, 120) +
    (narrow ? '' : spire(630, 330, 34, 70) + spire(970, 330, 34, 80));
  const crag = 'M560 326 L1040 326 Q1020 360 980 380 Q940 470 900 520 Q870 620 840 760 L760 760 Q730 620 700 520 Q660 470 620 380 Q580 360 560 326 Z';
  const farWin = lancet(800, 220, 18, 46) + lancet(700, 260, 10, 26) + lancet(900, 254, 10, 28) + lancet(630, 296, 7, 16) + lancet(970, 290, 7, 18);

  // Mid: cliffs, chains and the hanging bells and cages of the abyss.
  const leftCliff = 'M-80 920 L-80 120 Q60 140 120 260 Q200 420 170 560 Q150 700 260 920 Z';
  const rightCliff = 'M1680 920 L1680 80 Q1520 120 1470 260 Q1400 440 1440 600 Q1470 760 1360 920 Z';
  const hangs = narrow
    ? [[648, 70, 62], [952, 150, 54], [690, 610, 40], [912, 650, 44], [770, 760, 34]]
    : [[300, 380, 92], [470, 250, 56], [1110, 230, 60], [1270, 330, 100], [560, 470, 44], [1030, 440, 46]];
  let chains = '';
  let bells = '';
  for (const [x, y, sz] of hangs) {
    chains += `M${x} -10 L${x} ${y} `;
    bells += bell(x, y, sz);
  }
  const cages = narrow ? cage(850, 520, 44, 64) : cage(380, 540, 70, 100) + cage(1190, 560, 64, 92);
  chains += narrow ? 'M850 330 L850 520 ' : 'M380 -10 L380 540 M1190 -10 L1190 560 ';

  // Near: thorned foreground framing the bottom corners, and one great bell cropped at the top right.
  let thorns = '';
  for (let i = 0; i < 11; i++) {
    const left = i < 6;
    const x = left ? -60 + i * 80 : 1220 + (i - 6) * 100;
    const h = range(rng, 160, 340);
    const lean = left ? range(rng, 20, 110) : -range(rng, 20, 110);
    thorns += `M${x - 34} 920 Q${x + lean * 0.2} ${920 - h * 0.6} ${x + lean} ${920 - h} Q${x + lean * 0.4 + 10} ${920 - h * 0.5} ${x + 38} 920 Z `;
  }
  const ledge = 'M-80 840 Q200 800 420 860 L420 920 L-80 920 Z M1680 820 Q1400 790 1180 860 L1180 920 L1680 920 Z';
  const bigBell = bell(1500, -40, 220) + 'M1500 -60 L1500 -40';

  return {
    far: [
      fill(ridge(rng, 520, 30, 6), 'far', { opacity: 0.45 }),
      fill(distant, 'far', { opacity: 0.6 }),
      fill(crag + city, 'far'),
      fill(farWin, 'glow', { opacity: 0.9 }),
    ],
    mid: [
      fill(leftCliff + rightCliff, 'mid'),
      line(chains, 'mid', 4, { dash: '8 5' }),
      fill(bells, 'mid'),
      line(cages, 'mid', 4, { linecap: 'round' }),
      fill(hangs.map(([x, y, sz]) => `M${x - sz * 0.07} ${y + sz * 0.98} h${sz * 0.14} v${sz * 0.09} h${-sz * 0.14} Z`).join(' '), 'glow', { opacity: 0.55 }),
    ],
    near: [fill(ledge + thorns, 'near'), fill(bigBell, 'near')],
    fx: [
      fill('M-80 640 Q800 560 1680 640 L1680 760 Q800 700 -80 760 Z', 'glow', { opacity: 0.12, blur: true }),
      ...(narrow ? [fill('M-80 800 Q800 740 1680 800 L1680 900 L-80 900 Z', 'glow', { opacity: 0.1, blur: true })] : []),
      fill(shaft(800, 160, 0, 620), 'glow', { opacity: 0.06, blur: true }),
      fill(shaft(560, 60, -120, 700), 'glow', { opacity: 0.04, blur: true }),
    ],
    glowAt: [800, 260],
  };
}

const heroNarrow = (rng) => hero(rng, true);

export const MOTIFS = { grotto, bones, docks, fields, moor, bells, shells, steps, swamp, citadel, peak, prison, hero, heroNarrow };
export { W, H };
