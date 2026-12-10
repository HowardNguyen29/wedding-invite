function normalizeBlessing(entry, index = 0) {
  if (!entry || typeof entry !== 'object') return null;
  const name = String(entry.name ?? '').trim();
  const message = String(entry.message ?? '').trim();
  if (!name || !message) return null;
  const createdAtValue = Number(entry.createdAt);
  const createdAt = Number.isFinite(createdAtValue)
    ? createdAtValue
    : Date.now() - (index * 60_000);
  return { name, message, createdAt };
}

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

export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare(
    'SELECT name, message, created_at as createdAt FROM blessings ORDER BY created_at DESC'
  ).all();
  const blessings = (results || []).map((entry, index) => normalizeBlessing(entry, index)).filter(Boolean);
  return json({ blessings });
}

export async function onRequestPost({ request, env }) {
  const payload = await request.json().catch(() => ({}));
  const blessing = normalizeBlessing(payload) || {
    name: 'Khách mời',
    message: 'Chúc hai bạn hạnh phúc trăm năm!',
    createdAt: Date.now(),
  };

  await env.DB.prepare(
    'INSERT INTO blessings (name, message, created_at) VALUES (?, ?, ?)'
  ).bind(blessing.name, blessing.message, blessing.createdAt).run();

  return json({ ok: true, blessing });
}
