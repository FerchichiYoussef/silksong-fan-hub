// The home page's spine: ONE crimson thread that leaves the Explore Pharloom button, runs down the
// page margins, crosses from side to side at every section boundary, and ends on the journal spool.
// It is measured from the live layout (so it follows real section heights) and draws as you scroll.
//
// Markup contract: the start element carries [data-spine-start], the end element [data-spine-end],
// and every <section> after the hero is a crossing point.
import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useCalm } from '../hooks/useCalm.js';

const CROSS = 70; // half-height of each crossing, in px

// Layout position inside the host, from offsetTop/offsetLeft so scroll parallax and entrance
// transforms (which move elements visually) never bend the measured path.
function layoutBox(el, host) {
  let x = 0;
  let y = 0;
  let node = el;
  while (node && node !== host) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

function buildPath(host) {
  const box = { width: host.offsetWidth };
  const rel = (el) => layoutBox(el, host);
  const startEl = host.querySelector('[data-spine-start]');
  const endEl = host.querySelector('[data-spine-end]');
  const wrap = host.querySelector('section:not(.hero) .wrap');
  if (!startEl || !endEl || !wrap) return null;

  const wrapStyle = getComputedStyle(wrap);
  const wr = rel(wrap);
  const contentLeft = wr.x + parseFloat(wrapStyle.paddingLeft);
  const contentRight = wr.x + wr.w - parseFloat(wrapStyle.paddingRight);
  const margin = Math.min(48, contentLeft * 0.5);
  const L = Math.max(6, contentLeft - margin);
  const R = Math.min(box.width - 6, contentRight + margin);

  const s = rel(startEl);
  const e = rel(endEl);
  // Stacked buttons (phones): leave the primary from its left edge so the thread never crosses the button below it.
  const stacked = s.w > box.width * 0.6;
  const start = stacked ? { x: s.x, y: s.y + s.h / 2 } : { x: s.x + s.w / 2, y: s.y + s.h };
  const end = { x: e.x + e.w / 2, y: e.y };

  const bounds = [...host.querySelectorAll('section:not(.hero)')]
    .map((el) => rel(el).y)
    .filter((y) => y > start.y + 40 && y < end.y - CROSS);

  const sway = Math.min(18, margin * 0.6);
  let side;
  let curY;
  let rest = bounds;
  let d = `M${start.x} ${start.y}`;

  if (stacked) {
    // Phones: out of the button's left edge into the left margin.
    side = L;
    curY = start.y + 80;
    d += ` C ${start.x - 40} ${start.y}, ${L} ${start.y + 20}, ${L} ${curY}`;
  } else if (bounds.length && bounds[0] - start.y < 260) {
    // The first boundary sits just under the button: the first leg IS that crossing,
    // one sweep from the button to the far margin (no hairpin back across).
    const b0 = bounds[0];
    side = start.x < box.width / 2 ? R : L;
    curY = b0 + CROSS;
    d += ` C ${start.x} ${b0}, ${side} ${b0 - CROSS * 0.4}, ${side} ${curY}`;
    rest = bounds.slice(1);
  } else {
    side = L;
    curY = (bounds[0] ?? end.y) - CROSS;
    d += ` C ${start.x} ${start.y + 140}, ${L} ${Math.max(start.y + 40, curY - 220)}, ${L} ${curY}`;
  }

  for (const y of rest) {
    // Run down the current margin with a gentle sway, then cross the boundary in an S.
    if (y - CROSS > curY) {
      const dir = side === L ? 1 : -1;
      d += ` S ${side + dir * sway} ${(curY + y - CROSS) / 2}, ${side} ${y - CROSS}`;
    }
    const other = side === L ? R : L;
    d += ` C ${side} ${y + CROSS * 0.2}, ${other} ${y - CROSS * 0.2}, ${other} ${y + CROSS}`;
    side = other;
    curY = y + CROSS;
  }
  d += ` C ${side} ${curY + 160}, ${end.x} ${end.y - 160}, ${end.x} ${end.y}`;
  return { d, w: box.width, h: host.scrollHeight };
}

export default function ThreadSpine({ hostRef }) {
  const calm = useCalm();
  const [geo, setGeo] = useState(null);
  const raf = useRef(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  // Reach the spool a little before the very bottom of the page.
  const length = useTransform(progress, [0, 0.82], [0.02, 1]);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const measure = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => setGeo(buildPath(host)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [hostRef]);

  if (!geo) return null;
  return (
    <svg className="spine" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
      <path d={geo.d} className="spine__ghost" />
      <motion.path d={geo.d} className="spine__line" style={{ pathLength: calm ? 1 : length }} />
    </svg>
  );
}
