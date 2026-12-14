// Organiser API, protected by the ADMIN_PASSWORD env var (sent as the x-admin-key header).
import { redis, IDS, key, validId, isAdmin } from './_lib.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAdmin(req)) return res.status(401).json({ error: 'unauthorised' });
  try {
    if (req.method === 'GET') {
      const ids = await redis.smembers(IDS);
      if (!ids.length) return res.status(200).json([]);
      const docs = await redis.mget(...ids.map(key));
      const out = [], gone = [];
      ids.forEach((id, i) => docs[i] ? out.push({ id, ...docs[i] }) : gone.push(id));
      if (gone.length) await redis.srem(IDS, ...gone); // expired responses
      return res.status(200).json(out);
    }
    if (req.method === 'DELETE') {
      const id = req.query.id;
      if (!validId(id)) return res.status(400).json({ error: 'bad id' });
      await redis.del(key(id));
      await redis.srem(IDS, id);
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET, DELETE');
    return res.status(405).end();
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server error' });
  }
}
