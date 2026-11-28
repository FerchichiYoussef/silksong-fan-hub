// Veils a spoiler card until the visitor chooses to see it (or shows all spoilers).
import { useState } from 'react';
import { Eye } from 'lucide-react';
import { useJournal } from '../context/JournalContext.jsx';

export function useSpoilerVeil(isSpoiler) {
  const { prefs } = useJournal();
  const [revealed, setRevealed] = useState(false);
  const veiled = isSpoiler && !prefs.showSpoilers && !revealed;
  return { veiled, reveal: () => setRevealed(true) };
}

export function RevealButton({ onReveal, name = 'this entry' }) {
  return (
    <button type="button" className="spoiler-btn" onClick={onReveal}>
      <Eye aria-hidden="true" />
      <span>Spoiler. Reveal {name}</span>
    </button>
  );
}
