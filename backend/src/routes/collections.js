// One router factory serves every content collection with the same shape:
//   GET /api/<collection>            list, with ?q= search and per-collection filters
//   GET /api/<collection>/:id        one item, 404 when missing
import { Router } from 'express';
import { getCollection, getById } from '../lib/store.js';
import { matches } from '../lib/search.js';
import {
  HttpError,
  validateId,
  validateQuery,
  validateEnum,
  validateBoolean,
  validateLimit,
} from '../lib/validate.js';

// Allowed filter values per collection. Each filter maps a query param to an item field.
// `values: null` means the allowed values are read from the data itself.
export const FILTERS = {
  characters: {
    role: { field: 'role', values: ['protagonist', 'rival', 'wanderer', 'merchant', 'artisan', 'sovereign'] },
  },
  bosses: {
    difficulty: { field: 'difficulty', values: ['apprentice', 'seasoned', 'fearsome', 'legendary'] },
    region: { field: 'region', values: null },
  },
  regions: { act: { field: 'act', values: ['1', '2', '3'] } },
  arsenal: {
    category: { field: 'category', values: ['needle', 'silk-skill', 'tool', 'crest', 'ability', 'technique'] },
  },
  news: { category: { field: 'category', values: ['announcement', 'release', 'event', 'sample'] } },
  gallery: { category: { field: 'category', values: ['regions', 'emblems', 'studies'] } },
};

const SORTS = {
  news: (a, b) => b.date.localeCompare(a.date),
};

export function collectionRouter(name) {
  const router = Router();
  const filters = FILTERS[name] ?? {};

  router.get('/', async (req, res, next) => {
    try {
      const allowedParams = new Set(['q', 'limit', 'spoilers', ...Object.keys(filters)]);
      const unknown = Object.keys(req.query).filter((k) => !allowedParams.has(k));
      if (unknown.length) {
        throw new HttpError(400, `Unknown query parameter: ${unknown.join(', ')}`, { allowed: [...allowedParams] });
      }

      const items = await getCollection(name);
      const q = validateQuery(req.query.q);
      const limit = validateLimit(req.query.limit);
      const spoilers = validateBoolean(req.query.spoilers, 'spoilers');

      const active = [];
      for (const [param, { field, values }] of Object.entries(filters)) {
        const allowed = values ?? [...new Set(items.map((i) => i[field]).filter(Boolean))];
        const v = validateEnum(req.query[param], allowed.map(String), param);
        if (v !== null) active.push([field, v]);
      }

      let result = items.filter(
        (item) =>
          matches(item, q) &&
          active.every(([field, v]) => String(item[field]) === v) &&
          (spoilers !== false || !item.spoiler),
      );
      if (SORTS[name]) result = [...result].sort(SORTS[name]);
      const total = result.length;
      if (limit) result = result.slice(0, limit);

      res.json({ data: result, meta: { total, returned: result.length, query: q || null } });
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const id = validateId(req.params.id);
      const item = await getById(name, id);
      if (!item) throw new HttpError(404, `Nothing in ${name} has the id "${id}".`);
      res.json({ data: item });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
