// Footer: navigation, community links (configurable placeholders), fan-site disclaimer, back to top.
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Youtube, Twitter, MessageCircle } from 'lucide-react';
import { NAV, SITE, SOCIAL } from '../config/site.js';

const ICONS = { discord: MessageCircle, youtube: Youtube, twitter: Twitter, github: Github };

export default function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <footer className="footer">
      <svg className="footer__thread" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30 C 240 0, 360 60, 600 30 S 960 0, 1200 30 S 1380 50, 1440 24" />
      </svg>
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <p className="footer__name">{SITE.name}</p>
          <p className="footer__line">
            Made by fans, for the long climb. Content is curated from the released game and public announcements.
          </p>
          <button type="button" className="btn btn--small footer__top" onClick={toTop}>
            <ArrowUp /> Back to top
          </button>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <p className="label">Explore</p>
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="thread-link">{item.label}</Link>
              </li>
            ))}
            <li><Link to="/journal" className="thread-link">Your journal</Link></li>
          </ul>
        </nav>

        <div className="footer__social">
          <p className="label">Community</p>
          <ul>
            {SOCIAL.map(({ id, label, url }) => {
              const Icon = ICONS[id] ?? MessageCircle;
              return (
                <li key={id}>
                  {url ? (
                    <a href={url} className="social" target="_blank" rel="noreferrer noopener">
                      <Icon aria-hidden="true" /> {label}
                    </a>
                  ) : (
                    <span className="social is-unset" title="Link not set yet: add it in src/config/site.js">
                      <Icon aria-hidden="true" /> {label}
                      <span className="social__note">coming soon</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="wrap footer__legal">
        <p>
          {SITE.name} is an <strong>unofficial fan-made website</strong>. It is not affiliated with, endorsed or sponsored
          by Team Cherry. Hollow Knight and Hollow Knight: Silksong are trademarks of Team Cherry. All illustrations on
          this site are original fan work; no game artwork, audio or logos are used.
        </p>
        <p className="tnum">© {year} {SITE.name} contributors</p>
      </div>
    </footer>
  );
}
