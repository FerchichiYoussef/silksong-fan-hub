import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Page from '../components/Page.jsx';
import FilterBar from '../components/FilterBar.jsx';
import { useSpoilerVeil, RevealButton } from '../components/SpoilerGate.jsx';
import { EmptyState, ErrorState, LoadingGrid } from '../components/States.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { sigilFor } from '../art/arsenalSigils.js';
import { useCatalog } from '../hooks/useCatalog.js';
import { ARSENAL_CATEGORIES, EASE_OUT } from '../config/site.js';

// Each entry is a row in a stitched ledger: sigil, name and summary, then the details on demand.
function Entry({ item, open, onToggle }) {
  const { veiled, reveal } = useSpoilerVeil(item.spoiler);
  return (
    <li id={`entry-${item.id}`} className={`entry-row ${open ? 'is-open' : ''}`}>
      <div className="entry-row__sigil">
        <Emblem name={sigilFor(item)} size={72} framed={false} className={veiled ? 'veiled' : ''} />
      </div>
      <div className="entry-row__body">
        <h3 className={`entry-row__name ${veiled ? 'veiled' : ''}`} aria-hidden={veiled || undefined}>{item.name}</h3>
        <p className={`entry-row__summary ${veiled ? 'veiled' : ''}`} aria-hidden={veiled || undefined}>{item.summary}</p>
        <AnimatePresence initial={false}>
          {open && !veiled && (
            <motion.ul
              id={`relic-${item.id}`}
              className="entry-row__details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              {item.details.map((d) => <li key={d}>{d}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <div className="entry-row__action">
        {veiled ? (
          <RevealButton onReveal={reveal} name="this entry" />
        ) : (
          <button
            type="button"
            className="entry-row__toggle"
            aria-expanded={open}
            aria-controls={`relic-${item.id}`}
            aria-label={`${open ? 'Hide' : 'Show'} details for ${item.name}`}
            onClick={onToggle}
          >
            <ChevronDown aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}

export default function Arsenal() {
  const cat = useCatalog('/arsenal', 'category', { openParam: 'item' });
  // A deep link (?item=) scrolls its entry into view once the list has loaded.
  const loaded = Boolean(cat.data);
  useEffect(() => {
    if (loaded && cat.openId) document.getElementById(`entry-${cat.openId}`)?.scrollIntoView({ block: 'center' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  const groups = ARSENAL_CATEGORIES.map((c) => ({ ...c, items: (cat.data ?? []).filter((i) => i.category === c.id) })).filter(
    (g) => g.items.length,
  );

  return (
    <Page title="Weapons and abilities" className="arsenal-page">
      <header className="page-head wrap arsenal-head">
        <SplitHeading as="h1" text="Hornet’s arsenal" onLoad />
        <Reveal as="p" className="lede" delay={0.2}>
          Needle and thread, silk skills, forged tools, crests that reshape her fighting style, and the songs and
          cloaks that carry her upward.
        </Reveal>
      </header>

      <div className="wrap">
        <FilterBar
          id="arsenal"
          query={cat.query}
          onQuery={cat.onQuery}
          placeholder="Search the arsenal"
          options={ARSENAL_CATEGORIES}
          value={cat.filter}
          onChange={cat.setFilter}
          groupLabel="Filter by category"
          count={cat.data?.length}
        />
        <div className="catalog">
          {cat.error && <ErrorState error={cat.error} onRetry={cat.retry} />}
          {cat.loading && !cat.data && <LoadingGrid count={4} height={110} className="arsenal-ledgers" />}
          {cat.data && cat.data.length === 0 && (
            <EmptyState title="Nothing in the arsenal matches" onReset={cat.reset}>Try “silk”, “cloak” or “bell”.</EmptyState>
          )}
          {groups.length > 0 && (
            <div className={`arsenal-ledgers ${cat.loading ? 'is-refreshing' : ''}`}>
              {groups.map((g) => (
                <section key={g.id} className="ledger-group" aria-labelledby={`group-${g.id}`}>
                  <div className="ledger-group__head">
                    <h2 id={`group-${g.id}`}>{g.label}</h2>
                    <p className="tnum muted">{g.items.length} {g.items.length === 1 ? 'entry' : 'entries'}</p>
                  </div>
                  <ul className="ledger-group__list">
                    {g.items.map((item) => (
                      <Entry
                        key={item.id}
                        item={item}
                        open={cat.openId === item.id}
                        onToggle={() => cat.setOpen(cat.openId === item.id ? null : item.id)}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}
