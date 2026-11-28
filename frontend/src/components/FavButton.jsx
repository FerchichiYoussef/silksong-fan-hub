// Heart toggle that saves a character or boss to the visitor's journal.
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useJournal } from '../context/JournalContext.jsx';

export default function FavButton({ kind, id, name, withLabel = false }) {
  const { isFavorite, toggleFavorite } = useJournal();
  const on = isFavorite(kind, id);

  return (
    <button
      type="button"
      className={`fav ${on ? 'is-on' : ''} ${withLabel ? 'fav--label btn btn--small' : 'icon-btn'}`}
      aria-pressed={on}
      aria-label={withLabel ? undefined : `${on ? 'Remove' : 'Save'} ${name} ${on ? 'from' : 'to'} favourites`}
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(kind, id);
      }}
    >
      <motion.span
        key={String(on)}
        className="fav__icon"
        initial={{ scale: on ? 0.6 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 600, damping: 18 }}
      >
        <Heart fill={on ? 'currentColor' : 'none'} />
      </motion.span>
      {withLabel && <span>{on ? 'Saved to journal' : 'Save to journal'}</span>}
    </button>
  );
}
