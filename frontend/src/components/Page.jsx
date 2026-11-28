// Wraps each route: sets the document title, scrolls to top on entry, and plays
// the crimson curtain transition between pages.
import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE } from '../config/site.js';

export default function Page({ title, children, className = '' }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    document.title = title ? `${title} · ${SITE.name}` : `${SITE.name} · An unofficial Silksong fan hub`;
  }, [title]);

  return (
    <motion.div
      className={`page ${className}`}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {!reduced && (
        <motion.div
          className="curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0 0 0 0)' }}
          animate={{ clipPath: 'inset(0 0 100% 0)' }}
          exit={{ clipPath: 'inset(100% 0 0 0)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
      {children}
    </motion.div>
  );
}
