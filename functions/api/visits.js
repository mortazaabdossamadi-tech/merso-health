export async function onRequest(context) {
  const { request, env } = context;
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, max-age=0',
    'X-Content-Type-Options': 'nosniff',
  };

  if (request.method !== 'GET' && request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
  }

  if (!env || !env.MERSO_STATS) {
    return new Response(JSON.stringify({ global: false }), { status: 200, headers });
  }

  const todayKey = 'day:' + new Date().toISOString().slice(0, 10);
  let total = parseInt((await env.MERSO_STATS.get('total')) || '0', 10) || 0;
  let today = parseInt((await env.MERSO_STATS.get(todayKey)) || '0', 10) || 0;

  if (request.method === 'POST') {
    total += 1;
    today += 1;
    await Promise.all([
      env.MERSO_STATS.put('total', String(total)),
      env.MERSO_STATS.put(todayKey, String(today), { expirationTtl: 172800 }),
    ]);
  }

  return new Response(JSON.stringify({ global: true, total, today }), { status: 200, headers });
}
