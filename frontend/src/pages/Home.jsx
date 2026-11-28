import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import Page from '../components/Page.jsx';
import Motes from '../components/Motes.jsx';
import ThreadSpine from '../components/ThreadSpine.jsx';
import Pips from '../components/Pips.jsx';
import { Reveal, SplitHeading } from '../components/Reveal.jsx';
import { Plate, RegionPlate, HERO_PALETTE } from '../art/Plate.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { useApi } from '../hooks/useApi.js';
import { useCalm } from '../hooks/useCalm.js';
import { useMedia } from '../hooks/useMedia.js';
import { useJournal } from '../context/JournalContext.jsx';
import { sigilFor } from '../art/arsenalSigils.js';
import { EASE_OUT, ROLE_LABELS } from '../config/site.js';
import { ErrorState, LoadingGrid } from '../components/States.jsx';

/* ---------------- Hero ---------------- */

function Hero() {
  const ref = useRef(null);
  const calm = useCalm();
  const narrow = useMedia('(max-width: 700px)');
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '18%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '-30%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, calm ? 1 : 0]);

  const onMove = (e) => {
    if (calm || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section ref={ref} className="hero" onPointerMove={onMove} aria-labelledby="hero-title" data-enter>
      <motion.div className="hero__plate" style={{ y: plateY }}>
        <Plate
          motif={narrow ? 'heroNarrow' : 'hero'}
          palette={HERO_PALETTE}
          seed="pharloom-hero"
          parallax={calm ? undefined : { x: sx, y: sy }}
        />
      </motion.div>
      <Motes density={1.2} className="hero__motes" />

      <motion.div className="wrap hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
        <h1 id="hero-title" className="hero__title">
          <motion.span
            className="hero__pre"
            initial={calm ? false : { opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.22em' }}
            transition={{ duration: 1.6, delay: 0.2, ease: EASE_OUT }}
          >
            Hollow Knight
          </motion.span>
          <span className="hero__main">
            <motion.span
              className="hero__word"
              initial={calm ? false : { clipPath: 'inset(0 100% 0 0)', filter: 'blur(10px)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)', filter: 'blur(0px)' }}
              transition={{ duration: 1.5, delay: 0.35, ease: EASE_OUT }}
            >
              Silksong
            </motion.span>
            <svg className="hero__stitch" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
              <motion.path
                d="M-10 150 C 120 40, 200 210, 330 110 S 520 10, 640 120 S 860 210, 1010 60"
                initial={calm ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.9, ease: EASE_OUT }}
              />
            </svg>
          </span>
        </h1>
        <motion.div
          className="hero__sub"
          initial={calm ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE_OUT }}
        >
          <p className="hero__lede">
            Taken captive and carried into <em>Pharloom</em>, a kingdom ruled by silk and song, Hornet must climb to the
            gilded Citadel at its peak.
          </p>
          <p className="hero__fact">
            <MapPin aria-hidden="true" /> Out now on PC and consoles since 4 September 2025 · An unofficial fan archive
          </p>
          <div className="hero__actions">
            {/* The title's thread drops onto the primary action and the page's spine continues from it. */}
            <span className="hero__primary">
              <svg className="hero__drop" viewBox="0 0 40 60" aria-hidden="true">
                <motion.path
                  d="M20 0 C 4 14, 36 26, 20 40 S 16 54, 20 60"
                  initial={calm ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 2.2, ease: EASE_OUT }}
                />
              </svg>
              <Link to="/world" className="btn btn--silk" data-spine-start>
                Explore Pharloom <ArrowRight />
              </Link>
            </span>
            <Link to="/characters" className="btn">
              Meet its people
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------- Premise: the ascent ---------------- */

const STATIONS = [
  { title: 'Captured', text: 'Hornet, the protector of Hallownest, is seized and carried far from home into an unfamiliar kingdom.' },
  { title: 'Pharloom', text: 'A land of moss, bone, forges and bells, bound by silk and song, where pilgrims climb with their faith.' },
  { title: 'The Citadel', text: 'At the summit gleams the seat of power. Every road leads up, and so does every question.' },
];

function Premise() {
  return (
    <section id="premise" className="section premise" aria-labelledby="premise-title">
      <div className="wrap premise__grid">
        <div className="premise__copy">
          <SplitHeading id="premise-title" text="A kingdom bound by silk and song" />
          <Reveal as="p" className="premise__lede" delay={0.1}>
            <span className="dropcap">S</span>ilksong is a 2D action-adventure from Team Cherry, the sequel to Hollow Knight. Where the
            Knight descended into ruin, Hornet climbs: up through caverns, docks, moors and towns, toward a summit
            every pilgrim reveres.
          </Reveal>
          <Reveal as="p" className="muted measure" delay={0.18}>
            She is quicker than the Knight, acrobatic and armed with needle and thread. She heals by binding silk,
            builds tools from what she finds, and learns songs that stir the world around her.
          </Reveal>
          <div>
            <Link to="/about" className="btn btn--quiet premise__more">
              Read about the game <ArrowRight />
            </Link>
          </div>
        </div>

        <ol className="ascent" aria-label="Hornet's journey">
          <svg className="ascent__thread" viewBox="0 0 40 600" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M20 600 C 0 500, 40 420, 20 320 S 0 140, 20 0"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 1.8, ease: EASE_OUT }}
            />
          </svg>
          {[...STATIONS].reverse().map((s, i) => (
            <Reveal as="li" key={s.title} className="ascent__station" delay={0.25 + (2 - i) * 0.18}>
              <span className="ascent__knot" aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Regions reel ---------------- */

function RegionsReel() {
  const { data, loading, error, retry } = useApi('/regions', { spoilers: 'false' });
  const { isExplored } = useJournal();
  return (
    <section className="section reel" aria-labelledby="reel-title">
      <div className="wrap reel__head">
        <SplitHeading id="reel-title" text="Every road leads up" />
        <Reveal as="p" className="lede" delay={0.1}>
          Twelve regions charted so far, from the green dark where Hornet wakes to the gilded halls above.
        </Reveal>
      </div>
      <div className="wrap">
        {error && <ErrorState error={error} onRetry={retry} />}
        {loading && <LoadingGrid count={4} height={420} className="reel__track" />}
        {data && (
          <ul className="reel__track">
            {data.slice(0, 8).map((r) => (
              <li key={r.id}>
                <Link to={`/world?region=${r.id}`} className="reel__card">
                  <span className="reel__frame">
                    <RegionPlate region={r} className="reel__plate" />
                  </span>
                  <span className="reel__meta">
                    <span className="reel__name">{r.name}</span>
                    <span className="reel__tag">{r.tagline}</span>
                    {isExplored(r.id) && <span className="tag">Explored</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="wrap reel__foot">
        <Link to="/world" className="btn">
          Walk the whole map <ArrowRight />
        </Link>
      </div>
    </section>
  );
}

/* ---------------- Characters spotlight ---------------- */

function Spotlight() {
  const { data, loading, error, retry } = useApi('/characters', { spoilers: 'false' });
  const [active, setActive] = useState(0);
  const list = data?.slice(0, 7) ?? [];
  const current = list[active];

  return (
    <section className="section spotlight" aria-labelledby="spot-title">
      <div className="wrap">
        <div className="section-head">
          <SplitHeading id="spot-title" text="Who walks Pharloom" />
          <Reveal as="p" delay={0.1}>Pilgrims, smiths, wanderers and rivals. Some will help Hornet. Others are waiting for her.</Reveal>
        </div>
        {error && <ErrorState error={error} onRetry={retry} />}
        {loading && <LoadingGrid count={2} height={360} className="spotlight__grid" />}
        {current && (
          <div className="spotlight__grid">
            <div className="spotlight__stage" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="spotlight__card"
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  <Emblem name={current.emblem} size={220} className="spotlight__emblem" />
                  <div>
                    <h3 className="spotlight__name">{current.name}</h3>
                    <p className="spotlight__title">{current.title}</p>
                    <p className="spotlight__meta">{ROLE_LABELS[current.role]} · {current.region}</p>
                    <p className="spotlight__summary">{current.summary}</p>
                    <Link to={`/characters?open=${current.id}`} className="btn btn--small">
                      Read {current.name.split(' ')[0]}’s entry <ArrowRight />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <ul className="roster" aria-label="Choose a character">
              {list.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={`roster__item ${i === active ? 'is-active' : ''}`}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="roster__name">{c.name}</span>
                    <span className="roster__role">{ROLE_LABELS[c.role]}</span>
                  </button>
                </li>
              ))}
              <li>
                <Link to="/characters" className="roster__all thread-link">
                  All characters <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Bosses ledger ---------------- */

function Ledger() {
  const { data, loading, error, retry } = useApi('/bosses', { spoilers: 'false', limit: 6 });
  return (
    <section className="section ledger" aria-labelledby="ledger-title">
      <div className="wrap ledger__grid">
        <div className="ledger__intro">
          <SplitHeading id="ledger-title" text="Foes worth the climb" />
          <Reveal as="p" className="muted" delay={0.1}>
            Duellists, beasts and clockwork dancers. Each tier is our fan rating, not an official one.
          </Reveal>
          <div>
            <Link to="/bosses" className="btn">
              Open the bestiary <ArrowRight />
            </Link>
          </div>
        </div>
        <div>
          {error && <ErrorState error={error} onRetry={retry} />}
          {loading && <LoadingGrid count={6} height={64} className="ledger__list" />}
          {data && (
            <ol className="ledger__list">
              {data.map((b) => (
                <li key={b.id}>
                  <Link to={`/bosses?open=${b.id}`} className="ledger__row">
                    <Emblem name={b.emblem} size={44} framed={false} />
                    <span className="ledger__name">{b.name}</span>
                    <span className="ledger__region">{b.region}</span>
                    <Pips tier={b.difficulty} />
                    <ArrowRight className="ledger__arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Arsenal strip ---------------- */

function ArsenalStrip() {
  const { data } = useApi('/arsenal', { spoilers: 'false' });
  const picks = ['needle', 'silkspear', 'needolin', 'magma-bell', 'clawline', 'bind']
    .map((id) => data?.find((d) => d.id === id))
    .filter(Boolean);
  return (
    <section className="section arsenal-strip" aria-labelledby="arsenal-title">
      <div className="wrap">
        <div className="arsenal-strip__head">
          <SplitHeading id="arsenal-title" text="Needle, silk and song" />
          <Link to="/arsenal" className="btn btn--quiet">
            The full arsenal <ArrowRight />
          </Link>
        </div>
        <ul className="arsenal-strip__list">
          {picks.map((item) => (
            <li key={item.id}>
              <Link to={`/arsenal?item=${item.id}`} className="arsenal-strip__item">
                <Emblem name={sigilFor(item)} size={64} framed={false} className="arsenal-strip__sigil" />
                <span className="arsenal-strip__body">
                  <span className="arsenal-strip__name">{item.name}</span>
                  <span className="arsenal-strip__text">{item.summary}</span>
                </span>
                <ArrowRight className="arsenal-strip__arrow" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- News ---------------- */

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function LatestNews() {
  // Verified entries lead on the home page; samples stay on the News page.
  const { data: all, loading, error, retry } = useApi('/news');
  const data = all?.filter((n) => !n.sample).slice(0, 4);
  return (
    <section className="section latest" aria-labelledby="news-title">
      <div className="wrap latest__grid">
        <div>
          <SplitHeading id="news-title" text="From the road" />
          <Reveal as="p" className="muted" delay={0.1}>Dated milestones and updates. Anything unverified is labelled as a sample.</Reveal>
        </div>
        <div>
          {error && <ErrorState error={error} onRetry={retry} />}
          {loading && <LoadingGrid count={3} height={90} className="latest__list" />}
          {data && (
            <ul className="latest__list">
              {data.map((n) => (
                <li key={n.id}>
                  <Link to={`/news/${n.id}`} className="latest__item">
                    <time dateTime={n.date} className="latest__date tnum">{fmt.format(new Date(n.date))}</time>
                    <span className="latest__title">
                      {n.title}
                      {n.sample && <span className="tag tag--sample">Sample</span>}
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link to="/news" className="thread-link latest__all">All news and updates</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Close: journal ---------------- */

function JournalClose() {
  const { explored, favoriteCount } = useJournal();
  const { data } = useApi('/regions');
  const total = data?.length ?? 12;
  const pct = Math.round((explored.length / total) * 100);
  return (
    <section className="section close" aria-labelledby="close-title">
      <div className="wrap close__inner">
        <span data-spine-end className="close__spool"><Emblem name="spool" size={120} /></span>
        <SplitHeading id="close-title" text="Keep a journal of your climb" />
        <p className="lede">
          Save your favourite characters and foes, and mark each region as you explore it. Your journal stays in this
          browser: no account, nothing sent anywhere.
        </p>
        <div className="close__progress" aria-label={`${explored.length} of ${total} regions explored`}>
          <span className="close__bar"><motion.span style={{ width: `${pct}%` }} layout /></span>
          <span className="tnum">{explored.length} / {total} regions · {favoriteCount} favourites</span>
        </div>
        <Link to="/journal" className="btn btn--silk">
          Open your journal <ArrowRight />
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const host = useRef(null);
  return (
    <Page className="home">
      <div ref={host} className="home__spine-host">
        <ThreadSpine hostRef={host} />
        <Hero />
        <Premise />
        <RegionsReel />
        <Spotlight />
        <Ledger />
        <ArsenalStrip />
        <LatestNews />
        <JournalClose />
      </div>
    </Page>
  );
}
