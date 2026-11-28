import { useReducedMotion } from 'framer-motion';
import { useJournal } from '../context/JournalContext.jsx';

/**
 * True when ambient motion should rest: the OS asks for reduced motion,
 * or the visitor turned atmospheric effects off in their journal.
 */
export function useCalm() {
  const reduced = useReducedMotion();
  const { prefs } = useJournal();
  return Boolean(reduced) || !prefs.effects;
}
