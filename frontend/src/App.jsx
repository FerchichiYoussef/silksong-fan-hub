import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Loader from './components/Loader.jsx';
import Home from './pages/Home.jsx';

// Catalogue pages are split into their own chunks; Home ships with the first load.
const About = lazy(() => import('./pages/About.jsx'));
const Characters = lazy(() => import('./pages/Characters.jsx'));
const Bosses = lazy(() => import('./pages/Bosses.jsx'));
const World = lazy(() => import('./pages/World.jsx'));
const Arsenal = lazy(() => import('./pages/Arsenal.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const News = lazy(() => import('./pages/News.jsx'));
const Article = lazy(() => import('./pages/Article.jsx'));
const Journal = lazy(() => import('./pages/Journal.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Loader />
      <Nav />
      <ScrollToTop />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/characters" element={<Characters />} />
              <Route path="/bosses" element={<Bosses />} />
              <Route path="/world" element={<World />} />
              <Route path="/arsenal" element={<Arsenal />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<Article />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
