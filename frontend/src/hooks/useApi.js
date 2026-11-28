import { useCallback, useEffect, useRef, useState } from 'react';
import { apiGet } from '../lib/api.js';

/**
 * Fetches `path` with `params`, cancelling stale requests when inputs change.
 * Returns { data, meta, loading, error, retry }.
 * Pass `debounce` (ms) for search-as-you-type inputs.
 */
export function useApi(path, params = {}, { debounce = 0, enabled = true } = {}) {
  const [state, setState] = useState({ data: null, meta: null, loading: enabled, error: null });
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify(params);
  const first = useRef(true);

  useEffect(() => {
    if (!enabled || !path) return undefined;
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    const wait = first.current ? 0 : debounce;
    first.current = false;
    const timer = setTimeout(() => {
      apiGet(path, JSON.parse(key), { signal: controller.signal })
        .then(({ data, meta }) => setState({ data, meta, loading: false, error: null }))
        .catch((error) => {
          if (error.name === 'AbortError') return;
          setState((s) => ({ ...s, loading: false, error }));
        });
    }, wait);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [path, key, attempt, debounce, enabled]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}

/** Debounced copy of a value. */
export function useDebounced(value, ms = 250) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}
