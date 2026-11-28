// Shared state for catalogue pages: search text, one chip filter, and the open entry,
// all mirrored in the URL so filtered views and open entries can be linked and shared.
import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApi, useDebounced } from './useApi.js';

export function useCatalog(path, filterParam, { openParam = 'open', extraParams = [] } = {}) {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const filter = (filterParam && params.get(filterParam)) || 'all';
  const debounced = useDebounced(query.trim(), 250);
  const extraKey = extraParams.map((k) => `${k}=${params.get(k) ?? ''}`).join('&');

  const apiParams = useMemo(() => {
    const p = { q: debounced };
    if (filterParam) p[filterParam] = filter;
    for (const pair of extraKey ? extraKey.split('&') : []) {
      const [k, v] = pair.split('=');
      if (v) p[k] = decodeURIComponent(v);
    }
    return p;
  }, [debounced, filter, filterParam, extraKey]);

  const result = useApi(path, apiParams);

  const update = useCallback(
    (changes) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [k, v] of Object.entries(changes)) {
            if (v === null || v === '' || v === 'all') next.delete(k);
            else next.set(k, v);
          }
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const onQuery = useCallback(
    (v) => {
      setQuery(v);
      update({ q: v.trim() });
    },
    [update],
  );

  const reset = useCallback(() => {
    setQuery('');
    const cleared = { q: null, ...(filterParam ? { [filterParam]: null } : {}) };
    for (const k of extraParams) cleared[k] = null;
    update(cleared);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [update, filterParam, extraKey]);

  return {
    ...result,
    query,
    onQuery,
    filter,
    setFilter: (v) => update({ [filterParam]: v }),
    getParam: (k) => params.get(k) ?? '',
    setParam: (k, v) => update({ [k]: v }),
    openId: params.get(openParam),
    setOpen: (id) => update({ [openParam]: id }),
    reset,
  };
}
