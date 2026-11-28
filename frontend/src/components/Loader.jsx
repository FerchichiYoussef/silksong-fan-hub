// First-visit loading screen: a needle stitches a thread across, then the veil lifts.
// Shown once per browser session, and skipped under reduced motion.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT, SITE } from '../config/site.js';

const SESSION_KEY = 'pharloom-archive:loaded';

function seenThisSession() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Loader() {
  const reduced = useReducedMotion();
  // Read the media query synchronously so reduced-motion visitors never see the loader at all.
  const [show, setShow] = useState(
    () => !seenThisSession() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (!show) return undefined;
    if (reduced) {
      setShow(false);
      return undefined;
    }
    let cancelled = false;
    const minimum = new Promise((r) => setTimeout(r, 1300));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.all([minimum, fonts]).then(() => {
      if (cancelled) return;
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        /* storage blocked: the loader will simply show again next visit */
      }
      setShow(false);
    });
    return () => {
      cancelled = true;
    };
  }, [show, reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loader"
          role="status"
          aria-live="polite"
          initial={{ clipPath: 'inset(0 0 0 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <svg className="loader__stitch" viewBox="0 0 420 80" aria-hidden="true">
            <motion.path
              d="M10 40 C 60 4, 90 76, 140 40 S 220 4, 260 40 S 340 76, 410 40"
              fill="none"
              stroke="#c21a36"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: EASE_OUT }}
            />
            <motion.g
              initial={{ x: 0 }}
              animate={{ x: 400 }}
              transition={{ duration: 1.2, ease: EASE_OUT }}
            >
              <path d="M2 36 L30 40 L2 44 L8 40 Z" fill="#ece4d6" />
            </motion.g>
          </svg>
          <motion.p
            className="loader__name"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8, ease: EASE_OUT }}
          >
            {SITE.name}
          </motion.p>
          <span className="visually-hidden">Loading</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
