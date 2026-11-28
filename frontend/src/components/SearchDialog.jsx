// Site-wide search (Ctrl/Cmd + K). Queries /api/search and links each hit to its page.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import Modal from './Modal.jsx';
import { useApi, useDebounced } from '../hooks/useApi.js';
import { useJournal } from '../context/JournalContext.jsx';

const TYPE_LABEL = { characters: 'Character', bosses: 'Boss', regions: 'Region', arsenal: 'Arsenal', news: 'News' };

export function hitHref(hit) {
  switch (hit.type) {
    case 'characters': return `/characters?open=${hit.id}`;
    case 'bosses': return `/bosses?open=${hit.id}`;
    case 'regions': return `/world?region=${hit.id}`;
    case 'arsenal': return `/arsenal?item=${hit.id}`;
    case 'news': return `/news/${hit.id}`;
    default: return '/';
  }
}

export default function SearchDialog({ open, onClose }) {
  const [q, setQ] = useState('');
  const debounced = useDebounced(q.trim(), 220);
  const { prefs } = useJournal();
  const enabled = open && debounced.length >= 2;
  const { data, loading, error } = useApi('/search', { q: debounced }, { enabled });

  useEffect(() => {
    if (!open) setQ('');
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} labelledBy="search-title" size="search" instant>
      <h2 id="search-title" className="visually-hidden">Search the archive</h2>
      <div className="search-field">
        <Search aria-hidden="true" />
        <label htmlFor="global-search" className="visually-hidden">Search characters, bosses, regions, arsenal and news</label>
        <input
          id="global-search"
          data-autofocus
          type="search"
          value={q}
          maxLength={80}
          autoComplete="off"
          placeholder="Search Pharloom: a boss, a region, a skill"
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="search-results" aria-live="polite">
        {q.trim().length < 2 && <p className="search-hint">Type two or more letters. Try “moss”, “bell” or “lace”.</p>}
        {enabled && loading && <p className="search-hint">Searching the archive…</p>}
        {enabled && error && <p className="search-hint" role="alert">{error.message}</p>}
        {enabled && !loading && !error && data?.length === 0 && (
          <p className="search-hint">Nothing in the archive matches “{debounced}”.</p>
        )}
        {enabled && !loading && data?.length > 0 && (
          <ul>
            {data.map((hit) => {
              const veiled = hit.spoiler && !prefs.showSpoilers;
              return (
                <li key={`${hit.type}-${hit.id}`}>
                  <Link to={hitHref(hit)} className="search-hit" onClick={onClose}>
                    <span className="search-hit__type">{TYPE_LABEL[hit.type]}</span>
                    <span className="search-hit__body">
                      <span className="search-hit__title">
                        {hit.title}
                        {hit.spoiler && <span className="tag tag--spoiler">Spoiler</span>}
                      </span>
                      <span className={`search-hit__excerpt ${veiled ? 'veiled' : ''}`}>{hit.excerpt}</span>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Modal>
  );
}
