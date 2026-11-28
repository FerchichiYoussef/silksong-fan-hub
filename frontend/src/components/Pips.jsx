// Difficulty shown as needles: one to four, coloured by tier.
import { TIERS } from '../config/site.js';

export default function Pips({ tier, showLabel = true }) {
  const t = TIERS.find((x) => x.id === tier) ?? TIERS[0];
  return (
    <span className={`pips pips--${t.id}`}>
      <span className="pips__row" aria-hidden="true">
        {TIERS.map((_, i) => (
          <svg key={i} viewBox="0 0 8 28" className={i < t.pips ? 'is-on' : ''}>
            <path d="M4 0 L6 20 L4 28 L2 20 Z" />
          </svg>
        ))}
      </span>
      <span className={showLabel ? 'pips__label' : 'visually-hidden'}>
        {t.label}
        <span className="visually-hidden">, difficulty {t.pips} of 4</span>
      </span>
    </span>
  );
}
