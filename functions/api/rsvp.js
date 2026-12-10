function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    status: init.status ?? 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      ...(init.headers || {}),
    },
  });
}

export async function onRequestOptions() {
  return new Response('', {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

export async function onRequestPost({ request, env }) {
  const payload = await request.json().catch(() => ({}));
  const name = String(payload.name || '').trim() || 'Khách mời';
  const isJoin = Boolean(payload.is_join);
  const quantity = Number.isFinite(Number(payload.quantity)) ? Number(payload.quantity) : 1;
  const fromBride = Boolean(payload.from_bride);
  const createdAt = Date.now();

  await env.DB.prepare(
    'INSERT INTO rsvps (name, is_join, quantity, from_bride, created_at) VALUES (?, ?, ?, ?, ?)'
  ).bind(name, isJoin ? 1 : 0, quantity, fromBride ? 1 : 0, createdAt).run();

  return json({ ok: true });
}
