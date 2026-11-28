// Plain word-by-word substring search across an item's text fields.

const TEXT_FIELDS = ['name', 'title', 'summary', 'role', 'region', 'category', 'tagline', 'description', 'body', 'details', 'tags'];

export function itemText(item) {
  const parts = [];
  for (const field of TEXT_FIELDS) {
    const v = item[field];
    if (typeof v === 'string') parts.push(v);
    else if (Array.isArray(v)) parts.push(v.join(' '));
  }
  return parts.join(' ').toLowerCase();
}

/** Every word of the query must appear somewhere in the item. */
export function matches(item, q) {
  if (!q) return true;
  const text = itemText(item);
  return q.split(' ').every((word) => text.includes(word));
}

/** A short excerpt for search results. */
export function excerpt(item) {
  const source = item.summary || item.tagline || item.description || '';
  return source.length > 140 ? `${source.slice(0, 137).trimEnd()}…` : source;
}
