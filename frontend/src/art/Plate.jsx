// Renders an original layered landscape plate for a region.
// Pass `parallax` (an object of Framer MotionValues x and y, each -1..1) to make
// the depth layers drift against each other.
import { memo, useId, useMemo } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { MOTIFS, W, H } from './motifs.js';
import { seeded } from './shapes.js';

const DEPTH = { far: 8, mid: 20, near: 38 };

function resolve(token, palette) {
  if (token === 'far') return palette.layers[0];
  if (token === 'mid') return palette.layers[1];
  if (token === 'near') return palette.layers[2];
  if (token === 'glow') return palette.glow;
  return token;
}

function Shapes({ items, palette, blurId }) {
  return items.map((s, i) => (
    <path
      key={i}
      d={s.d}
      fill={s.fill ? resolve(s.fill, palette) : 'none'}
      fillRule={s.evenodd ? 'evenodd' : undefined}
      stroke={s.stroke ? resolve(s.stroke, palette) : undefined}
      strokeWidth={s.sw}
      strokeLinecap={s.linecap}
      strokeDasharray={s.dash}
      opacity={s.opacity}
      filter={s.blur ? `url(#${blurId})` : undefined}
    />
  ));
}

function Layer({ depth, parallax, children }) {
  const still = useMotionValue(0);
  const x = useTransform(parallax?.x ?? still, (v) => v * -DEPTH[depth]);
  const y = useTransform(parallax?.y ?? still, (v) => v * -DEPTH[depth] * 0.6);
  if (!parallax) return <g>{children}</g>;
  return <motion.g style={{ x, y }}>{children}</motion.g>;
}

function PlateBase({ motif, palette, seed, parallax, title, className, decorative = true }) {
  const uid = useId().replace(/:/g, '');
  const scene = useMemo(() => MOTIFS[motif]?.(seeded(seed || motif)) ?? MOTIFS.grotto(seeded('x')), [motif, seed]);
  const [gx, gy] = scene.glowAt;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : title}
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.sky[0]} />
          <stop offset="1" stopColor={palette.sky[1]} />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx={gx / W} cy={gy / H} r="0.55">
          <stop offset="0" stopColor={palette.glow} stopOpacity="0.55" />
          <stop offset="0.35" stopColor={palette.glow} stopOpacity="0.14" />
          <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`fog-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.sky[1]} stopOpacity="0" />
          <stop offset="0.6" stopColor={palette.sky[1]} stopOpacity="0.55" />
          <stop offset="1" stopColor={palette.layers[1]} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`vig-${uid}`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.65" />
        </radialGradient>
        <filter id={`blur-${uid}`} x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <rect width={W} height={H} fill={`url(#sky-${uid})`} />
      <rect width={W} height={H} fill={`url(#glow-${uid})`} />

      <Layer depth="far" parallax={parallax}>
        <Shapes items={scene.far} palette={palette} blurId={`blur-${uid}`} />
      </Layer>
      <rect y={H * 0.45} width={W} height={H * 0.4} fill={`url(#fog-${uid})`} />
      <Layer depth="mid" parallax={parallax}>
        <Shapes items={scene.mid} palette={palette} blurId={`blur-${uid}`} />
      </Layer>
      <Layer depth="near" parallax={parallax}>
        <Shapes items={scene.near} palette={palette} blurId={`blur-${uid}`} />
      </Layer>
      <Shapes items={scene.fx} palette={palette} blurId={`blur-${uid}`} />
      <rect width={W} height={H} fill={`url(#vig-${uid})`} />
    </svg>
  );
}

export const Plate = memo(PlateBase);

/** Convenience wrapper for a region object from the API. */
export function RegionPlate({ region, ...rest }) {
  return <Plate motif={region.motif} palette={region.palette} seed={region.id} title={`Illustration of ${region.name}`} {...rest} />;
}

export const HERO_PALETTE = {
  sky: ['#070505', '#2a0a10'],
  layers: ['#24100f', '#130908', '#070404'],
  glow: '#e8c487',
};
