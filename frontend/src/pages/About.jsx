import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Swords, Hammer, Music } from 'lucide-react';
import Page from '../components/Page.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { Plate } from '../art/Plate.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { useApi } from '../hooks/useApi.js';
import { EASE_OUT } from '../config/site.js';

const FACTS = [
  ['Developer', 'Team Cherry'],
  ['Released', '4 September 2025'],
  ['Platforms', 'PC, Nintendo Switch and Switch 2, PlayStation 4 and 5, Xbox One and Series X|S'],
  ['Genre', '2D action-adventure (metroidvania)'],
  ['Lead', 'Hornet'],
  ['Setting', 'The kingdom of Pharloom'],
];

const PILLARS = [
  { icon: Compass, title: 'Exploration', text: 'Pharloom is one interconnected world. New abilities reopen old paths, maps are bought from a wandering cartographer, and the climb toward the Citadel is never a straight line.' },
  { icon: Swords, title: 'Combat', text: 'Hornet fights fast and acrobatically, with lunges, plunging strikes and clashing blades. Healing means binding a whole spool of silk at once, so every heal is a risk.' },
  { icon: Hammer, title: 'Tools and crests', text: 'Tools are crafted and restocked from what Hornet gathers, and crests reshape her whole fighting style, from wide reaping arcs to rapid wandering strikes.' },
  { icon: Music, title: 'Song', text: 'In a kingdom of song, Hornet learns to play her needle. Music opens ways, stirs creatures and reveals what silk has hidden.' },
];

export default function About() {
  const regions = useApi('/regions', { spoilers: 'false' });
  const moss = regions.data?.find((r) => r.id === 'moss-grotto');

  return (
    <Page title="About the game" className="about-page">
      <header className="about-hero">
        <div className="about-hero__plate" aria-hidden="true">
          {moss ? <Plate motif={moss.motif} palette={moss.palette} seed="about" /> : null}
        </div>
        <div className="wrap about-hero__copy">
          <SplitHeading as="h1" text="About Silksong" onLoad />
          <Reveal as="p" className="lede" delay={0.25}>
            The sequel to Hollow Knight trades a descent for an ascent: a new heroine, a new kingdom, and a long,
            dangerous climb toward its glittering peak.
          </Reveal>
        </div>
      </header>

      <section className="section wrap about-overview" aria-labelledby="overview-title">
        <div>
          <SplitHeading id="overview-title" text="Overview" />
          <Reveal className="about-overview__text" delay={0.1}>
            <p>
              Hollow Knight: Silksong is a 2D action-adventure by Team Cherry, the small Adelaide studio behind Hollow
              Knight. Announced in February 2019 and released on 4 September 2025, it began life as planned extra
              content for the first game and grew into a full sequel.
            </p>
            <p>
              Its world is hand-drawn and its score is by Christopher Larkin, who also scored Hollow Knight. Its pace is faster than its predecessor's,
              and its kingdom is stranger, crueller and more musical.
            </p>
          </Reveal>
        </div>
        <Reveal as="dl" className="facts" delay={0.15}>
          {FACTS.map(([k, v]) => (
            <div key={k} className="facts__row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="section hornet" aria-labelledby="hornet-title">
        <div className="wrap hornet__grid">
          <motion.div
            className="hornet__sigil"
            initial={{ rotate: -8, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
          >
            <Emblem name="needle" size={360} />
          </motion.div>
          <div>
            <SplitHeading id="hornet-title" text="Hornet, the needle and the thread" />
            <Reveal className="hornet__text" delay={0.1}>
              <p>
                Princess-protector of Hallownest and a fierce, sharp-tongued warrior, Hornet was a rival and guide in
                the first game. In Silksong she is captured and carried into Pharloom, and must fight her way upward to
                learn why.
              </p>
              <p>
                She fights with a needle tied to silk thread: throwing it, swinging it, and reeling herself to it. Silk
                is her life and her weapon, gathered from every strike and spent to heal or to unleash silk skills.
              </p>
            </Reveal>
            <div><Link to="/characters?open=hornet" className="btn">Read Hornet’s entry <ArrowRight /></Link></div>
          </div>
        </div>
      </section>

      <section className="section wrap pillars" aria-labelledby="pillars-title">
        <div className="section-head">
          <SplitHeading id="pillars-title" text="How it plays" />
          <Reveal as="p" delay={0.1}>Four threads run through every hour of Silksong.</Reveal>
        </div>
        <ul className="pillars__list">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} className="pillar" delay={i * 0.08}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section pharloom" aria-labelledby="pharloom-title">
        <div className="wrap pharloom__grid">
          <div>
            <SplitHeading id="pharloom-title" text="The world of Pharloom" />
            <Reveal as="p" className="lede" delay={0.1}>
              A vertical kingdom of mossy caverns, bone-ribbed tunnels, roaring forges, rain-soaked moors and bell-hung
              towns. Pilgrims climb its roads toward the Citadel, singing as they go.
            </Reveal>
            <div><Link to="/world" className="btn btn--silk">Explore Pharloom <ArrowRight /></Link></div>
          </div>
          <ol className="pharloom__strata" aria-label="Regions, from the heights down to where the climb begins">
            {(regions.data ?? []).slice().reverse().map((r) => (
              <li key={r.id}>
                <Link to={`/world?region=${r.id}`} className="stratum" style={{ '--stratum': r.palette.glow }}>
                  <span className="stratum__name">{r.name}</span>
                  <span className="stratum__tag">{r.tagline}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Page>
  );
}
