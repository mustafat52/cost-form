const { authorized, client } = require('../lib/db');

const TABLE = {
  details: { table: 'costing_products', key: 'name' },
  stages: { table: 'production_stages', key: 'name' },
  answers: { table: 'costing_answers', key: 'id' },
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!authorized(req)) return res.status(401).json({ error: 'bad access code' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  const t = body && TABLE[body.kind];
  if (!t || typeof body.name !== 'string' || !body.name || body.name.length > 200 || body.data === undefined) {
    return res.status(400).json({ error: 'bad request' });
  }
  if (JSON.stringify(body.data).length > 300000) return res.status(413).json({ error: 'too large' });

  try {
    const row = {
      [t.key]: body.kind === 'answers' ? 'global' : body.name,
      data: body.data,
      updated_by: String(body.by || '').slice(0, 80),
      updated_at: new Date().toISOString(),
    };
    const { error } = await client().from(t.table).upsert(row, { onConflict: t.key });
    if (error) throw error;
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
};
