// GET /api/search?q=moss&type=bosses  — searches every text collection at once.
import { Router } from 'express';
import { COLLECTIONS, getCollection } from '../lib/store.js';
import { matches, excerpt } from '../lib/search.js';
import { HttpError, validateQuery, validateEnum, validateLimit } from '../lib/validate.js';

export const SEARCHABLE = COLLECTIONS.filter((c) => c !== 'gallery');
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const q = validateQuery(req.query.q);
    if (q.length < 2) throw new HttpError(400, 'Search needs at least 2 characters.');
    const type = validateEnum(req.query.type, SEARCHABLE, 'type');
    const limit = validateLimit(req.query.limit, 100) ?? 30;

    const hits = [];
    for (const name of type ? [type] : SEARCHABLE) {
      const items = await getCollection(name);
      for (const item of items) {
        if (!matches(item, q)) continue;
        hits.push({
          id: item.id,
          type: name,
          title: item.name || item.title,
          excerpt: excerpt(item),
          spoiler: Boolean(item.spoiler),
        });
      }
    }
    const data = hits.slice(0, limit);
    res.json({ data, meta: { total: hits.length, returned: data.length, query: q } });
  } catch (err) {
    next(err);
  }
});

export default router;
