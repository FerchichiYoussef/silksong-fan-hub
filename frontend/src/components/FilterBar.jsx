// Search field, a row of filter chips and an optional spoiler switch.
import { Search, X, EyeOff, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useJournal } from '../context/JournalContext.jsx';

export default function FilterBar({
  query,
  onQuery,
  placeholder = 'Search',
  options,
  value,
  onChange,
  groupLabel = 'Filter',
  spoilerSwitch = true,
  count,
  id = 'filter',
}) {
  const { prefs, setPref } = useJournal();

  return (
    <div className="filterbar">
      <div className="filterbar__search">
        <Search aria-hidden="true" />
        <label htmlFor={`${id}-q`} className="visually-hidden">
          {placeholder}
        </label>
        <input
          id={`${id}-q`}
          type="search"
          value={query}
          placeholder={placeholder}
          maxLength={80}
          autoComplete="off"
          onChange={(e) => onQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="filterbar__clear" onClick={() => onQuery('')} aria-label="Clear search">
            <X />
          </button>
        )}
      </div>

      {options && (
        <div className="chips" role="radiogroup" aria-label={groupLabel}>
          {[{ id: 'all', label: 'All' }, ...options].map((opt) => {
            const active = value === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`chip ${active ? 'is-active' : ''}`}
                onClick={() => onChange(opt.id)}
              >
                {active && <motion.span layoutId={`${id}-chip`} className="chip__bg" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className="chip__text">{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="filterbar__end">
        {typeof count === 'number' && (
          <p className="filterbar__count tnum" aria-live="polite">
            {count} {count === 1 ? 'entry' : 'entries'}
          </p>
        )}
        {spoilerSwitch && (
          <button
            type="button"
            className={`switch ${prefs.showSpoilers ? 'is-on' : ''}`}
            role="switch"
            aria-checked={prefs.showSpoilers}
            onClick={() => setPref('showSpoilers', !prefs.showSpoilers)}
          >
            {prefs.showSpoilers ? <Eye /> : <EyeOff />}
            <span>Spoilers {prefs.showSpoilers ? 'shown' : 'hidden'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
