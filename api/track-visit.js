import { Redis } from '@upstash/redis';

function isAllowedOrigin(req) {
  const candidate = req.headers.origin || req.headers.referer || '';
  if (!candidate) return false;
  try {
    const parsed = new URL(candidate);
    if (parsed.origin === 'https://sunpp-shift-schedule.vercel.app') return true;
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') return true;
    if (process.env.ALLOWED_ORIGIN) {
      try {
        if (parsed.origin === new URL(process.env.ALLOWED_ORIGIN).origin) return true;
      } catch {
        return false;
      }
    }
    return false;
  } catch {
    return false;
  }
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '',
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (!process.env.UPSTASH_REDIS_REST_URL && !process.env.KV_REST_API_URL) {
    return res.status(500).json({ error: 'Redis is not configured on this project' });
  }

  try {
    const { isFirstVisit } = req.body || {};
    const clientIp = getClientIp(req);

    // Rate limit per IP: max 20 tracked visits per hour
    const rlKey = `rl:visit:${clientIp}`;
    const rlCount = await redis.incr(rlKey);
    if (rlCount === 1) {
      await redis.expire(rlKey, 3600);
    }
    if (rlCount > 20) {
      return res.status(200).json({ ok: true, skipped: true });
    }

    const dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date());

    let countAsNewUser = false;
    if (isFirstVisit === true) {
      const dedupKey = `dedup:new:${dateStr}:${clientIp}`;
      const acquired = await redis.set(dedupKey, '1', { ex: 86400, nx: true });
      countAsNewUser = acquired === 'OK';
    }

    const pipeline = redis.pipeline();
    pipeline.incr(`stats:daily:visits:${dateStr}`);
    pipeline.incr('stats:total:visits');

    if (countAsNewUser) {
      pipeline.incr(`stats:daily:new_users:${dateStr}`);
      pipeline.incr('stats:total:users');
    }

    await pipeline.exec();

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Error in track-visit:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
