// The visitor's journal: favourites, explored regions and preferences.
// Everything lives in localStorage under one key. If storage is blocked
// (private mode, disabled site data) the journal still works for the session.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'pharloom-archive:journal:v1';

const EMPTY = {
  favorites: { characters: [], bosses: [] },
  explored: [],
  prefs: { showSpoilers: false, effects: true },
};

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const saved = JSON.parse(raw);
    return {
      favorites: {
        characters: Array.isArray(saved?.favorites?.characters) ? saved.favorites.characters : [],
        bosses: Array.isArray(saved?.favorites?.bosses) ? saved.favorites.bosses : [],
      },
      explored: Array.isArray(saved?.explored) ? saved.explored : [],
      prefs: { ...EMPTY.prefs, ...(saved?.prefs ?? {}) },
    };
  } catch {
    return EMPTY;
  }
}

const JournalContext = createContext(null);

export function JournalProvider({ children }) {
  const [journal, setJournal] = useState(load);
  const [persisted, setPersisted] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(journal));
      setPersisted(true);
    } catch {
      setPersisted(false);
    }
  }, [journal]);

  // Keep several open tabs in step.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setJournal(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleFavorite = useCallback((kind, id) => {
    setJournal((j) => {
      const list = j.favorites[kind];
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      return { ...j, favorites: { ...j.favorites, [kind]: next } };
    });
  }, []);

  const toggleExplored = useCallback((id) => {
    setJournal((j) => ({
      ...j,
      explored: j.explored.includes(id) ? j.explored.filter((x) => x !== id) : [...j.explored, id],
    }));
  }, []);

  const setPref = useCallback((name, value) => {
    setJournal((j) => ({ ...j, prefs: { ...j.prefs, [name]: value } }));
  }, []);

  const reset = useCallback(() => setJournal(EMPTY), []);

  const value = useMemo(
    () => ({
      ...journal,
      persisted,
      isFavorite: (kind, id) => journal.favorites[kind].includes(id),
      isExplored: (id) => journal.explored.includes(id),
      toggleFavorite,
      toggleExplored,
      setPref,
      reset,
      favoriteCount: journal.favorites.characters.length + journal.favorites.bosses.length,
    }),
    [journal, persisted, toggleFavorite, toggleExplored, setPref, reset],
  );

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
}

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error('useJournal must be used inside <JournalProvider>');
  return ctx;
}
