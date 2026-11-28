import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import Page from '../components/Page.jsx';
import FilterBar from '../components/FilterBar.jsx';
import FavButton from '../components/FavButton.jsx';
import EntryModal from '../components/EntryModal.jsx';
import { useSpoilerVeil, RevealButton } from '../components/SpoilerGate.jsx';
import { EmptyState, ErrorState, LoadingGrid } from '../components/States.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { useCatalog } from '../hooks/useCatalog.js';
import { ROLE_LABELS, EASE_OUT } from '../config/site.js';

const ROLES = Object.entries(ROLE_LABELS).map(([id, label]) => ({ id, label }));

function CharacterCard({ c, onOpen, index }) {
  const { veiled, reveal } = useSpoilerVeil(c.spoiler);
  return (
    <motion.li
      layout
      className={`folio ${veiled ? 'is-veiled' : ''}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.04, ease: EASE_OUT }}
    >
      <div className="folio__medal">
        <Emblem name={c.emblem} size={132} />
      </div>
      <div className={`folio__body ${veiled ? 'veiled' : ''}`} aria-hidden={veiled || undefined}>
        <h2 className="folio__name">{c.name}</h2>
        <p className="folio__title">{c.title}</p>
        <p className="folio__summary">{c.summary}</p>
        <p className="folio__region"><MapPin aria-hidden="true" /> {ROLE_LABELS[c.role]} · {c.region}</p>
      </div>
      <div className="folio__actions">
        {veiled ? (
          <RevealButton onReveal={reveal} name="this character" />
        ) : (
          <>
            <button type="button" className="btn btn--small" onClick={() => onOpen(c.id)}>
              Read more <ArrowUpRight />
            </button>
            <FavButton kind="characters" id={c.id} name={c.name} />
          </>
        )}
      </div>
    </motion.li>
  );
}

export default function Characters() {
  const cat = useCatalog('/characters', 'role');
  const open = cat.data?.find((c) => c.id === cat.openId) ?? null;

  return (
    <Page title="Characters" className="characters-page">
      <header className="page-head wrap">
        <SplitHeading as="h1" text="The people of Pharloom" onLoad />
        <Reveal as="p" className="lede" delay={0.2}>
          Allies, rivals and the merchants who keep a pilgrim alive. Original sigils stand in for every portrait.
        </Reveal>
      </header>

      <div className="wrap">
        <FilterBar
          id="characters"
          query={cat.query}
          onQuery={cat.onQuery}
          placeholder="Search characters"
          options={ROLES}
          value={cat.filter}
          onChange={cat.setFilter}
          groupLabel="Filter by role"
          count={cat.data?.length}
        />

        <div className="catalog">
          {cat.error && <ErrorState error={cat.error} onRetry={cat.retry} />}
          {cat.loading && !cat.data && <LoadingGrid count={6} height={420} className="folio-grid" />}
          {cat.data && cat.data.length === 0 && (
            <EmptyState title="No one by that name" onReset={cat.reset}>
              Try another name or role. The archive holds {ROLES.length} kinds of traveller.
            </EmptyState>
          )}
          {cat.data && cat.data.length > 0 && (
            <ul className={`folio-grid ${cat.loading ? 'is-refreshing' : ''}`}>
              {cat.data.map((c, i) => (
                <CharacterCard key={c.id} c={c} index={i} onOpen={cat.setOpen} />
              ))}
            </ul>
          )}
        </div>
      </div>

      <EntryModal entry={open} kind="characters" onClose={() => cat.setOpen(null)} />
    </Page>
  );
}
