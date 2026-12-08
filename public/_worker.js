export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/return.json') {
      const upstreams = [
        'https://ooo.clickwar.app/return.json',
        'https://cfgreturn.pages.dev/return.json'
      ];
      for (const u of upstreams) {
        try {
          const res = await fetch(u, {
            headers: { Accept: 'application/json' },
            cf: { cacheTtl: 180, cacheEverything: true }
          });
          if (!res.ok) continue;
          const text = await res.text();
          const data = JSON.parse(text);
          if (!data || !data.android || !data.web) continue;
          return new Response(text, {
            status: 200,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'Cache-Control': 'public, max-age=120, s-maxage=180',
              'Access-Control-Allow-Origin': '*'
            }
          });
        } catch (_) {}
      }
      return new Response('{"error":"upstream_unavailable"}', {
        status: 502,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
