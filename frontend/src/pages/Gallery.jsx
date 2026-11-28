import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import Page from '../components/Page.jsx';
import FilterBar from '../components/FilterBar.jsx';
import { ErrorState, LoadingGrid, EmptyState } from '../components/States.jsx';
import { SplitHeading, Reveal } from '../components/Reveal.jsx';
import { RegionPlate } from '../art/Plate.jsx';
import { Emblem } from '../art/Emblem.jsx';
import { useApi } from '../hooks/useApi.js';
import { EASE_OUT } from '../config/site.js';

const CATEGORIES = [
  { id: 'regions', label: 'Regions' },
  { id: 'emblems', label: 'Sigils' },
  { id: 'studies', label: 'Studies' },
];

function Artwork({ art, regions, large = false }) {
  if (art.kind === 'plate') {
    const region = regions.find((r) => r.id === art.ref);
    return region ? <RegionPlate region={region} decorative={!large} title={art.title} /> : null;
  }
  return (
    <div className={`art-field art-field--${art.kind}`} role={large ? 'img' : undefined} aria-label={large ? art.title : undefined}>
      <Emblem name={art.ref} size={large ? 420 : 200} framed={art.kind === 'emblem'} />
    </div>
  );
}

function Lightbox({ items, index, regions, onClose, onMove }) {
  const art = items[index];

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, onClose, onMove]);

  return createPortal(
    <AnimatePresence>
      {art && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${art.title}, artwork ${index + 1} of ${items.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={art.id}
              className="lightbox__art"
              layoutId={`art-${art.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <Artwork art={art} regions={regions} large />
            </motion.figure>
          </AnimatePresence>
          <div className="lightbox__bar">
            <p className="lightbox__title">{art.title}</p>
            <p className="tnum muted">{index + 1} / {items.length}</p>
            <div className="lightbox__controls">
              <button type="button" className="icon-btn" onClick={() => onMove(-1)} aria-label="Previous artwork"><ArrowLeft /></button>
              <button type="button" className="icon-btn" onClick={() => onMove(1)} aria-label="Next artwork"><ArrowRight /></button>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close viewer" autoFocus><X /></button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default function Gallery() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const [query, setQuery] = useState('');
  const { data, loading, error, retry } = useApi('/gallery', { category });
  const regionsApi = useApi('/regions');
  const regions = regionsApi.data ?? [];
  const [viewing, setViewing] = useState(null);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? []).filter((a) => !q || a.title.toLowerCase().includes(q));
  }, [data, query]);

  const move = useCallback((d) => setViewing((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => setViewing(null), []);

  return (
    <Page title="Gallery" className="gallery-page">
      <header className="page-head wrap">
        <SplitHeading as="h1" text="The gallery" onLoad />
        <Reveal as="p" className="lede" delay={0.2}>
          Original plates and sigils drawn for this archive: regions of Pharloom, heraldic devices and small studies in
          silk. No game artwork is reproduced here.
        </Reveal>
      </header>
      <div className="wrap">
        <FilterBar
          id="gallery"
          query={query}
          onQuery={setQuery}
          placeholder="Search artworks"
          options={CATEGORIES}
          value={category}
          onChange={(v) => setParams(v === 'all' ? {} : { category: v }, { replace: true })}
          groupLabel="Filter by category"
          count={items.length}
          spoilerSwitch={false}
        />
        <div className="catalog">
          {(error || regionsApi.error) && <ErrorState error={error || regionsApi.error} onRetry={() => { retry(); regionsApi.retry(); }} />}
          {(loading || regionsApi.loading) && !data && <LoadingGrid count={8} height={280} className="mosaic" />}
          {data && items.length === 0 && <EmptyState title="No artwork by that name" onReset={() => setQuery('')} />}
          {data && regions.length > 0 && items.length > 0 && (
            <ul className="mosaic">
              {items.map((art, i) => (
                <motion.li key={art.id} layout className={`mosaic__item mosaic__item--${art.kind}`} transition={{ duration: 0.45, ease: EASE_OUT }}>
                  <button type="button" className="mosaic__btn" onClick={() => setViewing(i)} aria-label={`View ${art.title} full screen`}>
                    <motion.span className="mosaic__frame" layoutId={`art-${art.id}`}>
                      <Artwork art={art} regions={regions} />
                    </motion.span>
                    <span className="mosaic__over" aria-hidden="true">
                      <span>{art.title}</span>
                      <Maximize2 />
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Lightbox items={items} index={viewing} regions={regions} onClose={close} onMove={move} />
    </Page>
  );
}
