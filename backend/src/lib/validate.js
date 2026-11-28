// Small, dependency-free validators for query strings and route params.

export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_QUERY = 80;

/** Route ids are lowercase slugs such as "moss-mother". */
export function validateId(id) {
  if (typeof id !== 'string' || id.length > 60 || !ID_PATTERN.test(id)) {
    throw new HttpError(400, 'Invalid id. Use a lowercase slug such as "moss-mother".');
  }
  return id;
}

/** Free-text search: trimmed, whitespace collapsed, length-limited. Empty means no filter. */
export function validateQuery(value) {
  if (value === undefined) return '';
  if (typeof value !== 'string') throw new HttpError(400, 'Search text must be a single value.');
  const q = value.trim().replace(/\s+/g, ' ');
  if (q.length > MAX_QUERY) throw new HttpError(400, `Search text must be ${MAX_QUERY} characters or fewer.`);
  return q.toLowerCase();
}

/** Enum filters: missing, empty or "all" means no filter; anything else must be allowed. */
export function validateEnum(value, allowed, label) {
  if (value === undefined || value === '' || value === 'all') return null;
  if (typeof value !== 'string' || !allowed.includes(value)) {
    throw new HttpError(400, `Unknown ${label} "${String(value)}".`, { allowed });
  }
  return value;
}

export function validateBoolean(value, label) {
  if (value === undefined) return null;
  if (value === 'true') return true;
  if (value === 'false') return false;
  throw new HttpError(400, `${label} must be "true" or "false".`);
}

export function validateLimit(value, max = 50) {
  if (value === undefined) return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > max) {
    throw new HttpError(400, `limit must be a whole number from 1 to ${max}.`);
  }
  return n;
}
