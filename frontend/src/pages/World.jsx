import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Compass, Eye } from 'lucide-react';
import Page from '../components/Page.jsx';
import Modal from '../components/Modal.jsx';
import Motes from '../components/Motes.jsx';
import { ErrorState } from '../components/States.jsx';
import { RegionPlate } from '../art/Plate.jsx';
import { useApi } from '../hooks/useApi.js';
import { useCalm } from '../hooks/useCalm.js';
import { useJournal } from '../context/JournalContext.jsx';
import { EASE_OUT } from '../config/site.js';

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

function ExploreDialog({ region, onClose }) {
  const { isExplored, toggleExplored } = useJournal();
  const calm = useCalm();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 18 });
  const sy = useSpring(py, { stiffness: 50, damping: 18 });
  const done = region ? isExplored(region.id) : false;

  return (
    <Modal open={Boolean(region)} onClose={onClose} labelledBy="explore-title" size="full" className="explore">
      {region && (
        <div
          className="explore__scene"
          onPointerMove={(e) => {
            if (calm) return;
            const r = e.currentTarget.getBoundingClientRect();
            px.set(((e.clientX - r.left) / r.width) * 2 - 1);
            py.set(((e.clientY - r.top) / r.height) * 2 - 1);
          }}
        >
          <motion.div
            className="explore__plate"
            initial={calm ? false : { scale: 1.15 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 2.2, ease: EASE_OUT }}
          >
            <RegionPlate region={region} parallax={calm ? undefined : { x: sx, y: sy }} />
          </motion.div>
          <Motes density={0.9} color={hexToRgb(region.palette.mote)} silk={false} className="explore__motes" />
          <div className="explore__copy">
            <h2 id="explore-title">{region.name}</h2>
            <p className="explore__meta">Act {region.act} · {region.tagline}</p>
            <p className="explore__desc">{region.description}</p>
            <ul className="explore__points">
              {region.details.map((d, i) => (
                <motion.li
                  key={d}
                  initial={calm ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease: EASE_OUT }}
                >
                  {d}
                </motion.li>
              ))}
            </ul>
            <button
              type="button"
              className={`btn ${done ? '' : 'btn--silk'}`}
              aria-pressed={done}
              onClick={() => toggleExplored(region.id)}
            >
              <Check /> {done ? 'Explored, saved to your journal' : 'Mark as explored'}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function World() {
  const { data, loading, error, retry } = useApi('/regions');
  const [params, setParams] = useSearchParams();
  const { prefs, isExplored, explored } = useJournal();
  const [revealed, setRevealed] = useState({});
  const [exploring, setExploring] = useState(null);
  const [direction, setDirection] = useState(1);
  const calm = useCalm();

  const regions = useMemo(() => data ?? [], [data]);
  const requested = params.get('region');
  const index = Math.max(0, regions.findIndex((r) => r.id === requested));
  const region = regions[index];

  const select = useCallback(
    (i) => {
      if (!regions.length) return;
      const next = (i + regions.length) % regions.length;
      setDirection(next > index ? 1 : -1);
      setParams({ region: regions[next].id }, { replace: true });
    },
    [regions, index, setParams],
  );

  // Arrow keys move between regions while no dialog is open.
  useEffect(() => {
    const onKey = (e) => {
      if (exploring || e.target.closest?.('input, textarea, select')) return;
      if (e.key === 'ArrowRight') select(index + 1);
      if (e.key === 'ArrowLeft') select(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [select, index, exploring]);

  const veiled = region?.spoiler && !prefs.showSpoilers && !revealed[region.id];
  const exploredCount = regions.filter((r) => explored.includes(r.id)).length;

  return (
    <Page title={region ? `${region.name} · World` : 'World of Pharloom'} className="world-page">
      <section className="world" aria-labelledby="world-title" style={region ? { '--region-glow': region.palette.glow } : undefined}>
        <div className="world__stage" aria-hidden="true">
          <AnimatePresence initial={false} custom={direction}>
            {region && (
              <motion.div
                key={region.id}
                className="world__plate"
                custom={direction}
                initial={calm ? { opacity: 0 } : { opacity: 0, scale: 1.08, x: `${direction * 4}%` }}
                animate={{ opacity: 1, scale: 1, x: '0%' }}
                exit={calm ? { opacity: 0 } : { opacity: 0, scale: 0.98, x: `${direction * -3}%` }}
                transition={{ duration: 1.1, ease: EASE_OUT }}
              >
                <RegionPlate region={region} className={veiled ? 'veiled' : ''} />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="world__shade" />
        </div>

        <div className="wrap world__layout">
          <h1 id="world-title" className="visually-hidden">The world of Pharloom</h1>

          {error && <ErrorState error={error} onRetry={retry} />}
          {loading && <div className="skeleton world__skeleton" />}

          {region && (
            <div className="world__info">
              <AnimatePresence mode="wait">
                <motion.div
                  key={region.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: EASE_OUT }}
                >
                  <h2 className={`world__name ${veiled ? 'veiled' : ''}`}>{region.name}</h2>
                  <p className="world__count tnum">
                    Region {index + 1} of {regions.length} · Act {region.act}
                  </p>
                  {veiled ? (
                    <div className="world__veil">
                      <p>This region is a spoiler. It is hidden until you choose to see it.</p>
                      <button type="button" className="btn" onClick={() => setRevealed((r) => ({ ...r, [region.id]: true }))}>
                        <Eye /> Reveal region
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="world__tagline">{region.tagline}</p>
                      <p className="world__desc">{region.description}</p>
                      <div className="world__actions">
                        <button type="button" className="btn btn--silk" onClick={() => setExploring(region)}>
                          <Compass /> Explore {region.name}
                        </button>
                        {isExplored(region.id) && (
                          <span className="tag"><Check aria-hidden="true" /> Explored</span>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="world__nav">
                <button type="button" className="icon-btn" onClick={() => select(index - 1)} aria-label="Previous region">
                  <ArrowLeft />
                </button>
                <div className="world__progress" aria-label={`${exploredCount} of ${regions.length} regions explored`}>
                  <span className="world__progress-bar"><span style={{ width: `${(exploredCount / regions.length) * 100}%` }} /></span>
                  <span className="tnum">{exploredCount}/{regions.length} explored</span>
                </div>
                <button type="button" className="icon-btn" onClick={() => select(index + 1)} aria-label="Next region">
                  <ArrowRight />
                </button>
              </div>
            </div>
          )}

          {regions.length > 0 && (
            <nav className="world__rail" aria-label="Regions">
              <ol>
                {regions.map((r, i) => {
                  const hidden = r.spoiler && !prefs.showSpoilers && !revealed[r.id];
                  return (
                    <li key={r.id}>
                      <button
                        type="button"
                        className={`rail__item ${i === index ? 'is-active' : ''}`}
                        aria-current={i === index ? 'true' : undefined}
                        onClick={() => select(i)}
                      >
                        <span className="rail__num tnum">{String(i + 1).padStart(2, '0')}</span>
                        <span className="rail__name">{hidden ? 'Hidden region' : r.name}</span>
                        {isExplored(r.id) && <Check className="rail__check" aria-label="explored" />}
                        {i === index && <motion.span layoutId="rail-thread" className="rail__thread" />}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>
      </section>

      <ExploreDialog region={exploring} onClose={() => setExploring(null)} />
    </Page>
  );
}
