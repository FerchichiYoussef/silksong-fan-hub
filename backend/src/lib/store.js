// Loads the JSON content files and keeps them in memory.
// A file is re-read when its modification time changes, so editing content
// in backend/data does not need a server restart.
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../data');

export const COLLECTIONS = ['characters', 'bosses', 'regions', 'arsenal', 'news', 'gallery'];

const cache = new Map(); // name -> { mtimeMs, items }

export async function getCollection(name) {
  if (!COLLECTIONS.includes(name)) throw new Error(`Unknown collection: ${name}`);
  const file = path.join(DATA_DIR, `${name}.json`);
  const { mtimeMs } = await stat(file);
  const hit = cache.get(name);
  if (hit && hit.mtimeMs === mtimeMs) return hit.items;

  const parsed = JSON.parse(await readFile(file, 'utf8'));
  if (!Array.isArray(parsed)) throw new Error(`${name}.json must contain an array`);
  cache.set(name, { mtimeMs, items: parsed });
  return parsed;
}

export async function getById(name, id) {
  const items = await getCollection(name);
  return items.find((item) => item.id === id) ?? null;
}
