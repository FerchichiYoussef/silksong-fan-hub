// Shape helpers for the original region plates. Everything returns SVG path data
// in a 1600 x 900 frame. A seeded random keeps each plate identical on every render.

export const W = 1600;
export const H = 900;

export function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const range = (rng, min, max) => min + rng() * (max - min);
const r1 = (n) => Math.round(n * 10) / 10;

/** Smooth silhouette from left to right, filled down to the bottom edge. */
export function ridge(rng, baseY, amp, segments = 8, { top = false } = {}) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const x = -80 + ((W + 160) * i) / segments;
    pts.push([x, baseY + range(rng, -amp, amp)]);
  }
  const edge = top ? -20 : H + 20;
  let d = `M${-80} ${edge} L${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    d += ` Q${r1(x0)} ${r1(y0)} ${r1((x0 + x1) / 2)} ${r1((y0 + y1) / 2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${r1(last[0])} ${r1(last[1])} L${W + 80} ${edge} Z`;
  return d;
}

/** Hanging stalactite / drip shapes from a ceiling line. */
export function drips(rng, count, topY, minLen, maxLen, minW = 18, maxW = 46) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = range(rng, -20, W + 20);
    const len = range(rng, minLen, maxLen);
    const w = range(rng, minW, maxW);
    const y = topY + range(rng, -20, 20);
    d += `M${r1(x - w)} ${r1(y)} Q${r1(x - w * 0.25)} ${r1(y + len * 0.55)} ${r1(x)} ${r1(y + len)} Q${r1(x + w * 0.25)} ${r1(y + len * 0.55)} ${r1(x + w)} ${r1(y)} Z `;
  }
  return d;
}

/** A gothic tower: body, pointed roof and a needle finial. */
export function spire(x, baseY, w, h, roof = 1.1) {
  const bodyTop = baseY - h;
  const apex = bodyTop - w * roof;
  return (
    `M${r1(x - w / 2)} ${r1(baseY)} L${r1(x - w / 2)} ${r1(bodyTop)} ` +
    `L${r1(x - w * 0.62)} ${r1(bodyTop)} L${r1(x)} ${r1(apex)} L${r1(x + w * 0.62)} ${r1(bodyTop)} ` +
    `L${r1(x + w / 2)} ${r1(bodyTop)} L${r1(x + w / 2)} ${r1(baseY)} Z ` +
    `M${r1(x - 2)} ${r1(apex + 4)} L${r1(x)} ${r1(apex - w * 0.9)} L${r1(x + 2)} ${r1(apex + 4)} Z`
  );
}

/** Lancet window inside a spire, used as glowing cut-outs. */
export function lancet(x, y, w, h) {
  return `M${r1(x - w / 2)} ${r1(y + h)} L${r1(x - w / 2)} ${r1(y + w * 0.6)} Q${r1(x)} ${r1(y - w * 0.4)} ${r1(x + w / 2)} ${r1(y + w * 0.6)} L${r1(x + w / 2)} ${r1(y + h)} Z`;
}

/** A bell, mouth down. */
export function bell(cx, top, s) {
  return (
    `M${r1(cx - s * 0.12)} ${r1(top)} L${r1(cx + s * 0.12)} ${r1(top)} L${r1(cx + s * 0.12)} ${r1(top + s * 0.12)} ` +
    `C${r1(cx + s * 0.42)} ${r1(top + s * 0.14)} ${r1(cx + s * 0.4)} ${r1(top + s * 0.62)} ${r1(cx + s * 0.62)} ${r1(top + s * 0.9)} ` +
    `L${r1(cx + s * 0.62)} ${r1(top + s)} L${r1(cx - s * 0.62)} ${r1(top + s)} L${r1(cx - s * 0.62)} ${r1(top + s * 0.9)} ` +
    `C${r1(cx - s * 0.4)} ${r1(top + s * 0.62)} ${r1(cx - s * 0.42)} ${r1(top + s * 0.14)} ${r1(cx - s * 0.12)} ${r1(top + s * 0.12)} Z`
  );
}

/** An open spiral as a stroke path (shells, curled fronds). */
export function spiral(cx, cy, r, turns = 2.6, dir = 1) {
  let d = '';
  const steps = Math.round(turns * 28);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = dir * t * turns * Math.PI * 2;
    const rr = r * (1 - t * 0.92);
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    d += `${i ? 'L' : 'M'}${r1(x)} ${r1(y)} `;
  }
  return d;
}

/** A gilded hanging cage: dome top, bars and a ring base. */
export function cage(cx, top, w, h) {
  const left = cx - w / 2;
  const right = cx + w / 2;
  const domeY = top + h * 0.32;
  let d = `M${r1(left)} ${r1(domeY)} Q${r1(cx)} ${r1(top - h * 0.12)} ${r1(right)} ${r1(domeY)} `;
  const bars = 6;
  for (let i = 0; i <= bars; i++) {
    const x = left + (w * i) / bars;
    const bulge = Math.sin((i / bars) * Math.PI) * w * 0.08;
    d += `M${r1(x)} ${r1(domeY)} Q${r1(x + (x < cx ? -bulge : bulge))} ${r1(domeY + h * 0.35)} ${r1(x)} ${r1(top + h)} `;
  }
  d += `M${r1(left - 4)} ${r1(top + h)} L${r1(right + 4)} ${r1(top + h)} `;
  d += `M${r1(left)} ${r1(domeY + h * 0.33)} L${r1(right)} ${r1(domeY + h * 0.33)} `;
  return d;
}

/** A dead, branching tree as strokes. */
export function deadTree(rng, x, baseY, h) {
  let d = `M${r1(x)} ${r1(baseY)} Q${r1(x + range(rng, -20, 20))} ${r1(baseY - h * 0.5)} ${r1(x + range(rng, -14, 14))} ${r1(baseY - h)} `;
  const branches = 4 + Math.floor(rng() * 3);
  for (let i = 0; i < branches; i++) {
    const by = baseY - h * range(rng, 0.35, 0.92);
    const dir = rng() > 0.5 ? 1 : -1;
    const len = h * range(rng, 0.18, 0.4);
    d += `M${r1(x)} ${r1(by)} Q${r1(x + dir * len * 0.5)} ${r1(by - len * 0.2)} ${r1(x + dir * len)} ${r1(by - len * range(rng, 0.3, 0.8))} `;
  }
  return d;
}

/** Grass or reed blades as strokes. */
export function blades(rng, count, baseY, minH, maxH, x0 = -40, x1 = W + 40) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = range(rng, x0, x1);
    const h = range(rng, minH, maxH);
    const lean = range(rng, -0.35, 0.35) * h;
    d += `M${r1(x)} ${r1(baseY)} Q${r1(x + lean * 0.3)} ${r1(baseY - h * 0.6)} ${r1(x + lean)} ${r1(baseY - h)} `;
  }
  return d;
}

/** Mushroom: stem plus cap. */
export function mushroom(x, baseY, h, capW) {
  const capY = baseY - h;
  return (
    `M${r1(x - capW * 0.09)} ${r1(baseY)} Q${r1(x - capW * 0.05)} ${r1(baseY - h * 0.5)} ${r1(x - capW * 0.06)} ${r1(capY)} ` +
    `L${r1(x + capW * 0.06)} ${r1(capY)} Q${r1(x + capW * 0.05)} ${r1(baseY - h * 0.5)} ${r1(x + capW * 0.09)} ${r1(baseY)} Z ` +
    `M${r1(x - capW / 2)} ${r1(capY + 6)} Q${r1(x)} ${r1(capY - capW * 0.55)} ${r1(x + capW / 2)} ${r1(capY + 6)} Q${r1(x)} ${r1(capY - 6)} ${r1(x - capW / 2)} ${r1(capY + 6)} Z`
  );
}

/** Jagged mountain range. */
export function peaks(rng, baseY, count, minH, maxH) {
  let d = `M-80 ${H + 20} L-80 ${baseY}`;
  const step = (W + 160) / count;
  for (let i = 0; i < count; i++) {
    const x = -80 + step * i;
    const peak = baseY - range(rng, minH, maxH);
    d += ` L${r1(x + step * range(rng, 0.35, 0.65))} ${r1(peak)} L${r1(x + step)} ${r1(baseY - range(rng, 0, minH * 0.4))}`;
  }
  return `${d} L${W + 80} ${H + 20} Z`;
}

/** Light shaft polygon from the top edge. */
export function shaft(x, w, spread, len = H) {
  return `M${r1(x - w / 2)} -20 L${r1(x + w / 2)} -20 L${r1(x + w / 2 + spread)} ${len} L${r1(x - w / 2 + spread * 0.4)} ${len} Z`;
}
