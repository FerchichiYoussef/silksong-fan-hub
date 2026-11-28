// Express app, kept apart from server.js so tests can import it without listening on a port.
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { collectionRouter } from './routes/collections.js';
import searchRouter from './routes/search.js';
import { COLLECTIONS } from './lib/store.js';
import { HttpError } from './lib/validate.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');

  // The Vite dev server proxies /api, so CORS only matters when the frontend is hosted elsewhere.
  const origins = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',');
  app.use(cors({ origin: origins, methods: ['GET'] }));

  app.get('/api/health', (_req, res) => res.json({ data: { status: 'ok', collections: COLLECTIONS } }));
  for (const name of COLLECTIONS) app.use(`/api/${name}`, collectionRouter(name));
  app.use('/api/search', searchRouter);

  // Content is managed by editing the JSON files in /backend/data, so the API is read-only.
  app.all('/api/*', (req, _res, next) => {
    if (req.method !== 'GET') {
      return next(new HttpError(405, `${req.method} is not supported. Edit the JSON files in backend/data to change content.`));
    }
    next(new HttpError(404, `No endpoint at ${req.path}.`));
  });

  // In production, serve the built frontend from the same origin.
  const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/dist');
  if (existsSync(dist)) {
    app.use(express.static(dist, { maxAge: '1h', index: false }));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  // Bad JSON body, validation errors and anything unexpected all leave here as JSON.
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const status = err instanceof HttpError ? err.status : 500;
    if (status === 500) console.error(err);
    res.status(status).json({
      error: {
        status,
        message: status === 500 ? 'Something went wrong reading the archive. Try again shortly.' : err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
  });

  return app;
}
