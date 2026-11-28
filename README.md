# The Pharloom Archive

An **unofficial** fan hub for *Hollow Knight: Silksong*: the regions of Pharloom, its characters and
bosses, Hornet's arsenal, a gallery of original artwork, news, and a personal journal that saves
your favourites and explored regions.

> Not affiliated with, endorsed or sponsored by Team Cherry. Every illustration on the site is
> original SVG fan work. No game artwork, sprites, screenshots, audio or logos are used.

## Stack

| Part | Tech |
| --- | --- |
| Frontend | React 18, Vite 5, Framer Motion, Lucide React, React Router |
| Backend | Node.js, Express 4, read-only REST API |
| Content | JSON files in `backend/data/` (no database) |
| Visitor data | `localStorage`: favourites, explored regions, preferences |

## Requirements

- Node.js 18.18 or newer (built and tested on Node 24)
- npm

## Install and run

From the project folder:

```powershell
npm run setup
```

```powershell
npm run dev
```

This starts both apps:

- Website: http://localhost:5173
- API: http://localhost:4000/api (Vite forwards `/api` to it, so the site needs no extra configuration)

To run them separately, use `npm run dev --prefix backend` and `npm run dev --prefix frontend`.

### Production build

```powershell
npm run build
```

```powershell
npm start
```

`npm start` runs Express on port 4000. It serves the API, and also serves the built site from
`frontend/dist` when that folder exists, so everything runs from http://localhost:4000.

### Tests

```powershell
npm test
```

These run the API tests (`backend/test/api.test.js`) for every endpoint, the filters, the search,
and the 400, 404 and 405 errors.

## Project structure

```
backend/
  data/              characters, bosses, regions, arsenal, news, gallery (JSON)
  src/app.js         Express app: routes, static hosting, error handler
  src/routes/        collections.js (list + detail for every collection), search.js
  src/lib/           store.js (JSON loading with hot reload), validate.js, search.js
  test/              API tests (node:test)
frontend/
  public/fonts/      self-hosted Grenze and Alegreya Sans
  src/art/           original SVG art: region plates (shapes.js, motifs.js, Plate.jsx) and sigils (Emblem.jsx)
  src/components/    Nav, Footer, Modal, FilterBar, SearchDialog, Loader, Motes, SilkThread…
  src/pages/         Home, About, Characters, Bosses, World, Arsenal, Gallery, News, Article, Journal, NotFound
  src/context/       JournalContext: localStorage favourites, explored regions, preferences
  src/hooks/         useApi (fetch + cancel + retry), useCatalog (URL-synced filters), useCalm
  src/styles/        tokens.css, base.css, components.css, pages.css
  src/config/site.js site name, social links, navigation, labels
```

## API

All endpoints are `GET`. Responses look like `{ "data": …, "meta": … }`, and errors look like
`{ "error": { "status", "message" } }`.

| Endpoint | Query parameters |
| --- | --- |
| `/api/health` | none |
| `/api/characters` | `q`, `role` (protagonist, rival, wanderer, merchant, artisan, sovereign), `spoilers`, `limit` |
| `/api/bosses` | `q`, `difficulty` (apprentice, seasoned, fearsome, legendary), `region`, `spoilers`, `limit` |
| `/api/regions` | `q`, `act` (1–3), `spoilers`, `limit` |
| `/api/arsenal` | `q`, `category` (needle, silk-skill, tool, crest, ability, technique), `spoilers`, `limit` |
| `/api/news` | `q`, `category` (announcement, release, event, sample), `limit`. Sorted newest first |
| `/api/gallery` | `q`, `category` (regions, emblems, studies), `limit` |
| `/api/<collection>/:id` | Returns one item, or 404 |
| `/api/search` | `q` (2–80 characters), `type`, `limit` |

Validation returns clear 400s for an unknown filter value, an unknown parameter, a bad id, a query
that is too short or too long, or an out-of-range limit. Any method other than `GET` returns 405.

## Managing content

Edit the JSON files in `backend/data/`. The server reloads a file whenever it changes, so there's
no need to restart it. Each item needs a unique lowercase `id` slug.

- `spoiler: true` hides an entry behind a reveal button until the visitor turns spoilers on.
- In `news.json`, set `"sample": true` for placeholder articles. They show a visible **Sample**
  label and never appear on the home page. Two sample articles ship as examples. Replace them with
  verified, sourced stories.
- Region `palette` and `motif` drive the region's original SVG plate. Available motifs: grotto,
  bones, docks, fields, moor, bells, shells, steps, swamp, citadel, peak, prison.
- Character and boss `emblem` picks a sigil from `frontend/src/art/Emblem.jsx`.

## Customising

- **Site name and social links:** `frontend/src/config/site.js`. A social link with an empty `url`
  shows as "coming soon" instead of linking somewhere fake.
- **Colours, type and spacing:** `frontend/src/styles/tokens.css`.

## Accessibility and motion

- Keyboard: skip link, visible focus rings, focus-trapped dialogs that return focus when closed,
  Ctrl/Cmd+K for search, and arrow keys on the World page and in the gallery viewer.
- `prefers-reduced-motion` turns off the loader, parallax, particles and the scroll thread. Content
  is never hidden waiting for an animation.
- Visitors can also switch the atmospheric effects off in their journal.

## Notes on content

Game facts are written from public knowledge of the released game, kept short and spoiler-light.
Boss difficulty tiers are a fan rating, and the site labels them that way. Dated news entries cite
their source. Before publishing, check the content against current official information.
