import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import Page from '../components/Page.jsx';
import FilterBar from '../components/FilterBar.jsx';
import FavButton from '../components/FavButton.jsx';
import EntryModal from '../components/EntryModal.jsx';
import Pips from '../components/Pips.jsx';
import { useSpoilerVeil, RevealButton } from '../components/SpoilerGate.jsx';
import { EmptyState, ErrorState, LoadingGrid } from '../components/States.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { useCatalog } from '../hooks/useCatalog.js';
import { useApi } from '../hooks/useApi.js';
import { TIERS, EASE_OUT } from '../config/site.js';

function BossCard({ b, onOpen, index }) {
  const { veiled, reveal } = useSpoilerVeil(b.spoiler);
  return (
    <motion.li
      layout
      className={`plaque plaque--${b.difficulty} ${veiled ? 'is-veiled' : ''}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.04, ease: EASE_OUT }}
    >
      <div className="plaque__crest">
        <Emblem name={b.emblem} size={150} framed={false} />
      </div>
      <div className={`plaque__body ${veiled ? 'veiled' : ''}`} aria-hidden={veiled || undefined}>
        <h2 className="plaque__name">{b.name}</h2>
        <p className="plaque__region"><MapPin aria-hidden="true" /> {b.region}</p>
        <Pips tier={b.difficulty} />
        <p className="plaque__summary">{b.summary}</p>
      </div>
      <div className="plaque__actions">
        {veiled ? (
          <RevealButton onReveal={reveal} name="this boss" />
        ) : (
          <>
            <button type="button" className="btn btn--small" onClick={() => onOpen(b.id)}>
              Field notes <ArrowUpRight />
            </button>
            <FavButton kind="bosses" id={b.id} name={b.name} />
          </>
        )}
      </div>
    </motion.li>
  );
}

export default function Bosses() {
  const cat = useCatalog('/bosses', 'difficulty', { extraParams: ['region'] });
  const all = useApi('/bosses');
  const open = cat.data?.find((b) => b.id === cat.openId) ?? null;

  // The region choices come from the full boss list; filtering itself happens on the server.
  const regions = useMemo(() => [...new Set((all.data ?? []).map((b) => b.region))].sort(), [all.data]);

  return (
    <Page title="Bosses" className="bosses-page">
      <header className="page-head wrap bosses-head">
        <SplitHeading as="h1" text="The bestiary" onLoad />
        <Reveal as="p" className="lede" delay={0.2}>
          {all.data ? `${all.data.length} foes` : 'Every foe'} between Hornet and the summit, with field notes for each fight.
          Tiers are a fan rating, not an official one.
        </Reveal>
        <Reveal as="ul" className="tier-key" delay={0.3} aria-label="Difficulty tiers">
          {TIERS.map((t) => (
            <li key={t.id}><Pips tier={t.id} /></li>
          ))}
        </Reveal>
      </header>

      <div className="wrap">
        <FilterBar
          id="bosses"
          query={cat.query}
          onQuery={cat.onQuery}
          placeholder="Search bosses or regions"
          options={TIERS.map(({ id, label }) => ({ id, label }))}
          value={cat.filter}
          onChange={cat.setFilter}
          groupLabel="Filter by difficulty"
          count={cat.data?.length}
        />
        {regions.length > 0 && (
          <div className="select-field">
            <label htmlFor="boss-region">Region</label>
            <select
              id="boss-region"
              value={cat.getParam('region')}
              onChange={(e) => cat.setParam('region', e.target.value)}
            >
              <option value="">All regions</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        )}

        <div className="catalog">
          {cat.error && <ErrorState error={cat.error} onRetry={cat.retry} />}
          {cat.loading && !cat.data && <LoadingGrid count={6} height={460} className="plaque-grid" />}
          {cat.data && cat.data.length === 0 && (
            <EmptyState title="No foe matches" onReset={cat.reset}>Try a different name, region or tier.</EmptyState>
          )}
          {cat.data && cat.data.length > 0 && (
            <ul className={`plaque-grid ${cat.loading ? 'is-refreshing' : ''}`}>
              {cat.data.map((b, i) => (
                <BossCard key={b.id} b={b} index={i} onOpen={cat.setOpen} />
              ))}
            </ul>
          )}
        </div>
      </div>

      <EntryModal entry={open} kind="bosses" onClose={() => cat.setOpen(null)} />
    </Page>
  );
}
