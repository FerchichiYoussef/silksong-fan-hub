// Fixed top navigation. Turns solid after the first scroll; on phones it opens
// a full-screen menu. Includes site search (Ctrl/Cmd + K) and the journal link.
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Search, BookMarked } from 'lucide-react';
import { NAV, SITE, EASE_OUT } from '../config/site.js';
import { useJournal } from '../context/JournalContext.jsx';
import SearchDialog from './SearchDialog.jsx';

function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label={`${SITE.name}, home`}>
      <svg viewBox="0 0 24 40" width="14" height="24" aria-hidden="true">
        <path d="M12 0 L14.5 30 L12 40 L9.5 30 Z" fill="#ece4d6" />
        <ellipse cx="12" cy="6" rx="1.6" ry="3.2" fill="#0c0908" />
        <path d="M12 8 C 26 14, 2 22, 18 34" stroke="#e5455c" strokeWidth="1.6" fill="none" />
      </svg>
      <span className="wordmark__name">{SITE.short}</span>
      <span className="wordmark__tag">Unofficial</span>
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { favoriteCount, explored } = useJournal();
  const { pathname } = useLocation();
  const journalCount = favoriteCount + explored.length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menu]);

  return (
    <>
      <header className={`nav ${scrolled || menu ? 'is-solid' : ''}`}>
        <div className="wrap nav__inner">
          <Wordmark />

          <nav className="nav__links" aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className="nav__link">
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && <motion.span layoutId="nav-thread" className="nav__thread" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav__tools">
            <button type="button" className="icon-btn" onClick={() => setSearch(true)} aria-label="Search the archive (Ctrl K)">
              <Search />
            </button>
            <NavLink to="/journal" className="journal-link" aria-label={`Your journal, ${journalCount} entries`}>
              <BookMarked aria-hidden="true" />
              <span className="journal-link__text">Journal</span>
              <AnimatePresence initial={false}>
                {journalCount > 0 && (
                  <motion.span
                    key={journalCount}
                    className="journal-link__count tnum"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                  >
                    {journalCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
            <button
              type="button"
              className="icon-btn nav__menu-btn"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ul>
                {[{ to: '/', label: 'Home' }, ...NAV, { to: '/journal', label: 'Journal' }].map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.04, duration: 0.5, ease: EASE_OUT }}
                  >
                    <NavLink to={item.to} end={item.to === '/'} className="mobile-menu__link">
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="mobile-menu__note">{SITE.tagline}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchDialog open={search} onClose={() => setSearch(false)} />
    </>
  );
}
