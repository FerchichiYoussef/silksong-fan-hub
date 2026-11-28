import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart, Trash2, Sparkles, Eye, AlertTriangle, ArrowRight } from 'lucide-react';
import Page from '../components/Page.jsx';
import FavButton from '../components/FavButton.jsx';
import Pips from '../components/Pips.jsx';
import { ErrorState } from '../components/States.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { RegionPlate } from '../art/Plate.jsx';
import { useApi } from '../hooks/useApi.js';
import { useJournal } from '../context/JournalContext.jsx';
import { ROLE_LABELS, EASE_OUT } from '../config/site.js';

function Switch({ on, onChange, icon: Icon, label, hint }) {
  return (
    <button type="button" role="switch" aria-checked={on} className={`pref ${on ? 'is-on' : ''}`} onClick={() => onChange(!on)}>
      <Icon aria-hidden="true" />
      <span className="pref__text">
        <span className="pref__label">{label}</span>
        <span className="pref__hint">{hint}</span>
      </span>
      <span className="pref__track" aria-hidden="true"><span className="pref__knob" /></span>
    </button>
  );
}

function FavList({ kind, items, ids, emptyText, browse }) {
  const list = items?.filter((x) => ids.includes(x.id)) ?? [];
  if (!list.length) {
    return (
      <div className="journal-empty">
        <Heart aria-hidden="true" />
        <p>{emptyText}</p>
        <Link to={browse.to} className="btn btn--small">{browse.label} <ArrowRight /></Link>
      </div>
    );
  }
  return (
    <ul className="fav-list">
      <AnimatePresence initial={false}>
        {list.map((x) => (
          <motion.li
            key={x.id}
            layout
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <div className="fav-row">
              <Emblem name={x.emblem} size={52} framed={false} />
              <Link to={`/${kind}?open=${x.id}`} className="fav-row__name thread-link">{x.name}</Link>
              <span className="fav-row__meta">
                {kind === 'characters' ? ROLE_LABELS[x.role] : <Pips tier={x.difficulty} />}
              </span>
              <FavButton kind={kind} id={x.id} name={x.name} />
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export default function Journal() {
  const j = useJournal();
  const characters = useApi('/characters');
  const bosses = useApi('/bosses');
  const regions = useApi('/regions');
  const [confirm, setConfirm] = useState(false);

  const total = regions.data?.length ?? 0;
  const done = regions.data?.filter((r) => j.explored.includes(r.id)).length ?? 0;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <Page title="Your journal" className="journal-page">
      <header className="page-head wrap journal-head">
        <div>
          <SplitHeading as="h1" text="Your journal" onLoad />
          <Reveal as="p" className="lede" delay={0.2}>
            Favourites, explored regions and preferences, kept in this browser only. No account, and nothing leaves your device.
          </Reveal>
          {!j.persisted && (
            <p className="journal-warn" role="status">
              <AlertTriangle aria-hidden="true" /> Your browser is blocking storage, so this journal will reset when you close the tab.
            </p>
          )}
        </div>
        <div className="spool-meter" aria-label={`${done} of ${total} regions explored, ${pct} percent`}>
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <circle cx="80" cy="80" r="64" className="spool-meter__track" />
            <motion.circle
              cx="80" cy="80" r="64"
              className="spool-meter__thread"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: pct / 100 }}
              transition={{ duration: 1.4, ease: EASE_OUT }}
            />
          </svg>
          <span className="spool-meter__num tnum">{pct}%</span>
          <span className="spool-meter__label">of Pharloom explored</span>
        </div>
      </header>

      <div className="wrap journal-grid">
        <section className="journal-card journal-card--regions" aria-labelledby="j-regions">
          <div className="journal-card__head">
            <h2 id="j-regions">Regions</h2>
            <p className="tnum muted">{done} of {total} explored</p>
          </div>
          {regions.error && <ErrorState error={regions.error} onRetry={regions.retry} />}
          {regions.data && (
            <ul className="region-checks">
              {regions.data.map((r) => {
                const on = j.isExplored(r.id);
                const hidden = r.spoiler && !j.prefs.showSpoilers;
                return (
                  <li key={r.id}>
                    <button type="button" className={`region-check ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => j.toggleExplored(r.id)}>
                      <span className="region-check__plate"><RegionPlate region={r} className={hidden ? 'veiled' : ''} /></span>
                      <span className="region-check__name">{hidden ? 'Hidden region' : r.name}</span>
                      <span className="region-check__box" aria-hidden="true">{on && <Check />}</span>
                      <span className="visually-hidden">{on ? 'explored' : 'not explored'}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="journal-card" aria-labelledby="j-chars">
          <div className="journal-card__head">
            <h2 id="j-chars">Favourite characters</h2>
            <p className="tnum muted">{j.favorites.characters.length}</p>
          </div>
          {characters.error ? <ErrorState error={characters.error} onRetry={characters.retry} /> : (
            <FavList kind="characters" items={characters.data} ids={j.favorites.characters}
              emptyText="No favourites yet. Tap the heart on any character to keep them here."
              browse={{ to: '/characters', label: 'Browse characters' }} />
          )}
        </section>

        <section className="journal-card" aria-labelledby="j-bosses">
          <div className="journal-card__head">
            <h2 id="j-bosses">Favourite foes</h2>
            <p className="tnum muted">{j.favorites.bosses.length}</p>
          </div>
          {bosses.error ? <ErrorState error={bosses.error} onRetry={bosses.retry} /> : (
            <FavList kind="bosses" items={bosses.data} ids={j.favorites.bosses}
              emptyText="No foes saved. The ones that beat you twenty times deserve a place here."
              browse={{ to: '/bosses', label: 'Open the bestiary' }} />
          )}
        </section>

        <section className="journal-card" aria-labelledby="j-prefs">
          <div className="journal-card__head">
            <h2 id="j-prefs">Preferences</h2>
          </div>
          <div className="prefs">
            <Switch on={j.prefs.showSpoilers} onChange={(v) => j.setPref('showSpoilers', v)} icon={Eye}
              label="Show spoilers" hint="Reveal late-game characters, bosses and regions everywhere." />
            <Switch on={j.prefs.effects} onChange={(v) => j.setPref('effects', v)} icon={Sparkles}
              label="Atmospheric effects" hint="Drifting motes, parallax and the scroll thread. Off is calmer and lighter." />
          </div>
          <div className="reset">
            {confirm ? (
              <div className="reset__confirm" role="group" aria-label="Confirm reset">
                <p>Erase all favourites, explored regions and preferences?</p>
                <button type="button" className="btn btn--small btn--silk" onClick={() => { j.reset(); setConfirm(false); }}>
                  <Trash2 /> Yes, erase my journal
                </button>
                <button type="button" className="btn btn--small" onClick={() => setConfirm(false)}>Keep it</button>
              </div>
            ) : (
              <button type="button" className="btn btn--small btn--quiet" onClick={() => setConfirm(true)}>
                <Trash2 /> Reset journal
              </button>
            )}
          </div>
        </section>
      </div>
    </Page>
  );
}
