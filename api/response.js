// Respondent API. Each browser holds a random id (kept in localStorage) that acts as its private key.
import { redis, IDS, key, validId, RETENTION_DAYS } from './_lib.js';

const MAX_BYTES = 20000;
const DRAFT_DAYS = 90;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const id = req.query.id;
      if (!validId(id)) return res.status(400).json({ error: 'bad id' });
      const doc = await redis.get(key(id));
      return res.status(200).json(doc ? { answers: doc.answers, status: doc.status } : null);
    }
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const { id, answers, status } = body;
      if (!validId(id)) return res.status(400).json({ error: 'bad id' });
      if (!['draft', 'submitted'].includes(status)) return res.status(400).json({ error: 'bad status' });
      if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return res.status(400).json({ error: 'bad answers' });
      if (JSON.stringify(answers).length > MAX_BYTES) return res.status(413).json({ error: 'too large' });

      const prev = await redis.get(key(id));
      // Once submitted, a later draft save never downgrades the status.
      const finalStatus = prev?.status === 'submitted' ? 'submitted' : status;
      const now = Date.now();
      const doc = {
        answers, status: finalStatus, updatedAt: now,
        createdAt: prev?.createdAt || now,
        submittedAt: status === 'submitted' ? now : prev?.submittedAt || null,
      };
      const days = finalStatus === 'submitted' ? RETENTION_DAYS : DRAFT_DAYS;
      if (days > 0) await redis.set(key(id), doc, { ex: days * 86400 });
      else await redis.set(key(id), doc);
      await redis.sadd(IDS, id);
      return res.status(200).json({ ok: true, status: finalStatus });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end();
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server error' });
  }
}
