const { authorized, client } = require('../lib/db');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!authorized(req)) return res.status(401).json({ error: 'bad access code' });
  try {
    const sb = client();
    const [a, d, s] = await Promise.all([
      sb.from('costing_answers').select('data').eq('id', 'global').maybeSingle(),
      sb.from('costing_products').select('name,data'),
      sb.from('production_stages').select('name,data'),
    ]);
    const err = a.error || d.error || s.error;
    if (err) throw err;
    res.status(200).json({
      answers: (a.data && a.data.data) || {},
      products: Object.fromEntries((d.data || []).map((r) => [r.name, r.data])),
      stages: Object.fromEntries((s.data || []).map((r) => [r.name, r.data])),
    });
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
};
