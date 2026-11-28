// Runs the real app on a random port and checks every endpoint, including errors.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(() => server.close());

const get = async (path) => {
  const res = await fetch(base + path);
  return { status: res.status, body: await res.json() };
};

test('health reports collections', async () => {
  const { status, body } = await get('/health');
  assert.equal(status, 200);
  assert.ok(body.data.collections.includes('bosses'));
});

for (const name of ['characters', 'bosses', 'regions', 'arsenal', 'news', 'gallery']) {
  test(`${name} list and detail`, async () => {
    const list = await get(`/${name}`);
    assert.equal(list.status, 200);
    assert.ok(list.body.data.length > 0);
    const first = list.body.data[0];
    const one = await get(`/${name}/${first.id}`);
    assert.equal(one.status, 200);
    assert.equal(one.body.data.id, first.id);
  });
}

test('filters by difficulty and hides spoilers', async () => {
  const { body } = await get('/bosses?difficulty=apprentice&spoilers=false');
  assert.ok(body.data.length > 0);
  assert.ok(body.data.every((b) => b.difficulty === 'apprentice' && !b.spoiler));
});

test('news is sorted newest first', async () => {
  const { body } = await get('/news');
  const dates = body.data.map((n) => n.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('search spans collections', async () => {
  const { status, body } = await get('/search?q=moss');
  assert.equal(status, 200);
  const types = new Set(body.data.map((h) => h.type));
  assert.ok(types.has('bosses') && types.has('regions'));
});

test('validation errors are clear 400s', async () => {
  assert.equal((await get('/bosses?difficulty=impossible')).status, 400);
  assert.equal((await get('/bosses?colour=red')).status, 400);
  assert.equal((await get('/search?q=a')).status, 400);
  assert.equal((await get(`/search?q=${'x'.repeat(81)}`)).status, 400);
  assert.equal((await get('/bosses/Bad_ID!')).status, 400);
  assert.equal((await get('/news?limit=0')).status, 400);
});

test('missing items and routes are 404, writes are 405', async () => {
  assert.equal((await get('/bosses/not-a-boss')).status, 404);
  assert.equal((await get('/nothing-here')).status, 404);
  const res = await fetch(`${base}/bosses`, { method: 'POST' });
  assert.equal(res.status, 405);
});
