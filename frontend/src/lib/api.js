// Thin client for the Express API. Every call returns the `data` field or throws an ApiError
// carrying the server's own message, so pages can show it as is.

const BASE = import.meta.env.VITE_API_URL || '/api';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function apiGet(path, params = {}, { signal } = {}) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '' && v !== 'all') qs.set(k, String(v));
  }
  const url = `${BASE}${path}${qs.toString() ? `?${qs}` : ''}`;

  let res;
  try {
    res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('The archive server could not be reached. Is the backend running on port 4000?', 0);
  }

  let body = null;
  try {
    body = await res.json();
  } catch {
    throw new ApiError(`The archive answered with something unreadable (HTTP ${res.status}).`, res.status);
  }
  if (!res.ok) throw new ApiError(body?.error?.message || `Request failed (HTTP ${res.status}).`, res.status);
  return { data: body.data, meta: body.meta };
}
