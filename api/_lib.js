import { Redis } from '@upstash/redis';
import { timingSafeEqual } from 'node:crypto';

// Works with the env vars Vercel's Upstash integration injects (KV_* or UPSTASH_*).
export const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN,
});

export const IDS = 'jeddah:ids';
export const key = id => 'jeddah:resp:' + id;
export const validId = id => typeof id === 'string' && /^[a-zA-Z0-9-]{16,64}$/.test(id);

// Days a submitted response is kept (the form promises deletion after 30 days). 0 = keep forever.
export const RETENTION_DAYS = Number(process.env.RETENTION_DAYS ?? 30);

export function isAdmin(req) {
  const want = process.env.ADMIN_PASSWORD || '';
  const got = String(req.headers['x-admin-key'] || '');
  if (!want || got.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
