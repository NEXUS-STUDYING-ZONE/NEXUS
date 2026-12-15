const ALLOWED_ORIGINS = [
  'https://nexus-studying-zone.github.io'
];

const MAX_QUERY = 100;
const MAX_RESULTS = 10;
const SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get('Origin') || '';

  const headers: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };

  if (ALLOWED_ORIGINS.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return headers;
}

function json(status: number, body: unknown, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json' }, headers)
  });
}

function cleanQuery(v: unknown): string {
  return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
}

function thumbOf(snippet: any): string {
  const t = snippet && snippet.thumbnails;
  const url = (t && ((t.medium && t.medium.url) || (t.default && t.default.url))) || '';
  return /^https:\/\/i\.ytimg\.com\//.test(url) ? url : '';
}

export function createHandler(
  env: { YOUTUBE_API_KEY?: string },
  fetcher: (url: string) => Promise<Response> = (url) => fetch(url)
) {
  return async function handle(req: Request): Promise<Response> {
    const cors = corsHeaders(req);

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (!ALLOWED_ORIGINS.includes(req.headers.get('Origin') || '')) {
      return json(403, { error: 'origin_not_allowed' }, cors);
    }

    if (req.method !== 'POST') {
      return json(405, { error: 'method_not_allowed' }, cors);
    }

    let body: any;

    try {
      body = await req.json();
    } catch {
      return json(400, { error: 'bad_request' }, cors);
    }

    const q = cleanQuery(body && body.q);

    if (!q) return json(400, { error: 'empty_query' }, cors);
    if (q.length > MAX_QUERY) return json(400, { error: 'query_too_long' }, cors);

    const key = env.YOUTUBE_API_KEY || '';

    if (!key) return json(503, { error: 'not_configured' }, cors);

    const u = new URL(SEARCH_URL);
    u.searchParams.set('part', 'snippet');
    u.searchParams.set('type', 'video');
    u.searchParams.set('videoEmbeddable', 'true');
    u.searchParams.set('safeSearch', 'moderate');
    u.searchParams.set('maxResults', String(MAX_RESULTS));
    u.searchParams.set('q', q);
    u.searchParams.set('key', key);

    let data: any;

    try {
      const r = await fetcher(u.toString());

      if (!r.ok) return json(502, { error: 'search_unavailable' }, cors);

      data = await r.json();
    } catch {
      return json(502, { error: 'search_unavailable' }, cors);
    }

    const items = Array.isArray(data && data.items)
      ? data.items.slice(0, MAX_RESULTS)
      : [];

    const results = items
      .map((it: any) => ({
        id: it && it.id && typeof it.id.videoId === 'string' ? it.id.videoId : '',
        title: String((it && it.snippet && it.snippet.title) || '').slice(0, 200),
        channel: String((it && it.snippet && it.snippet.channelTitle) || '').slice(0, 100),
        thumbnail: thumbOf(it && it.snippet)
      }))
      .filter((x: any) => /^[A-Za-z0-9_-]{11}$/.test(x.id));

    return json(200, { results }, cors);
  };
}

if (typeof Deno !== 'undefined') {
  Deno.serve(createHandler({
    YOUTUBE_API_KEY: Deno.env.get('YOUTUBE_API_KEY') || ''
  }));
}
