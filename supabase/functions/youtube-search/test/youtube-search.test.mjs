import test from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../index.ts';

const ORIGIN = 'https://boody-3ta.github.io';
const KEY = 'test-key-123';

function post(body, extra = {}) {
  return new Request('https://fn.example.test/youtube-search', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: ORIGIN },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    ...extra
  });
}

function upstream(payload, status = 200) {
  const calls = [];
  const fetcher = async (url) => {
    calls.push(url);
    return new Response(JSON.stringify(payload), { status, headers: { 'Content-Type': 'application/json' } });
  };
  return { fetcher, calls };
}

const item = (id, title = 'Song ' + id) => ({
  id: { kind: 'youtube#video', videoId: id },
  snippet: {
    title,
    channelTitle: 'Chan',
    thumbnails: { medium: { url: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg' } }
  }
});

test('answers the browser preflight for the site origin only', async () => {
  const h = createHandler({ YOUTUBE_API_KEY: KEY }, () => { throw new Error('no call'); });
  const r = await h(new Request('https://fn.example.test/', { method: 'OPTIONS', headers: { origin: ORIGIN } }));
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('access-control-allow-origin'), ORIGIN);
  assert.match(r.headers.get('access-control-allow-headers'), /apikey/);
});

test('returns a clear error when the key is not set, without calling YouTube', async () => {
  const { fetcher, calls } = upstream({ items: [] });
  const h = createHandler({ YOUTUBE_API_KEY: '' }, fetcher);
  const r = await h(post({ q: 'lofi' }));
  const text = await r.text();
  assert.equal(r.status, 503);
  assert.equal(JSON.parse(text).error, 'not_configured');
  assert.equal(calls.length, 0);
  assert.ok(!text.includes(KEY));
});

test('rejects empty and overlong queries', async () => {
  const { fetcher, calls } = upstream({ items: [] });
  const h = createHandler({ YOUTUBE_API_KEY: KEY }, fetcher);
  assert.equal((await h(post({ q: '   ' }))).status, 400);
  assert.equal((await h(post({}))).status, 400);
  const long = await h(post({ q: 'a'.repeat(101) }));
  assert.equal(long.status, 400);
  assert.equal((await long.json()).error, 'query_too_long');
  assert.equal((await h(post('not json'))).status, 400);
  assert.equal(calls.length, 0);
});

test('searches videos only, caps results and keeps the key off the response', async () => {
  const items = Array.from({ length: 25 }, (_, i) => item('abcdefghi' + String(i).padStart(2, '0')));
  items.push({ id: { videoId: 'bad' }, snippet: { title: 'x' } });
  const { fetcher, calls } = upstream({ items });
  const h = createHandler({ YOUTUBE_API_KEY: KEY }, fetcher);
  const r = await h(post({ q: '  lofi   beats ' }));
  const text = await r.text();
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('access-control-allow-origin'), ORIGIN);
  const body = JSON.parse(text);
  assert.equal(body.results.length, 10);
  assert.equal(body.results[0].id, 'abcdefghi00');
  assert.equal(body.results[0].thumbnail, 'https://i.ytimg.com/vi/abcdefghi00/mqdefault.jpg');
  assert.ok(!text.includes(KEY));
  const u = new URL(calls[0]);
  assert.equal(u.origin + u.pathname, 'https://www.googleapis.com/youtube/v3/search');
  assert.equal(u.searchParams.get('type'), 'video');
  assert.equal(u.searchParams.get('q'), 'lofi beats');
  assert.equal(u.searchParams.get('key'), KEY);
});

test('upstream failure gives a generic error with no upstream text', async () => {
  const fetcher = async () => new Response('quotaExceeded secret detail', { status: 403 });
  const h = createHandler({ YOUTUBE_API_KEY: KEY }, fetcher);
  const r = await h(post({ q: 'rain' }));
  const text = await r.text();
  assert.equal(r.status, 502);
  assert.equal(JSON.parse(text).error, 'search_unavailable');
  assert.ok(!text.includes('quota'));
  assert.ok(!text.includes(KEY));
});

test('network failure gives the same generic error', async () => {
  const h = createHandler({ YOUTUBE_API_KEY: KEY }, async () => { throw new Error(KEY + ' boom'); });
  const r = await h(post({ q: 'rain' }));
  const text = await r.text();
  assert.equal(r.status, 502);
  assert.ok(!text.includes(KEY));
});

test('rejects other methods', async () => {
  const h = createHandler({ YOUTUBE_API_KEY: KEY }, () => { throw new Error('no call'); });
  const r = await h(new Request('https://fn.example.test/', { method: 'GET', headers: { origin: ORIGIN } }));
  assert.equal(r.status, 405);
});
