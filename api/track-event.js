import { Redis } from '@upstash/redis';

// Anonymous usage counters only: no user identifiers are stored.
// Allowlist prevents arbitrary keys/fields from being created in Redis.
const ALLOWED_EVENTS = new Set([
  'app_open_standalone',
  'pwa_installed',
  'install_modal_open',
  'qr_open',
  'copy_link',
  'share_native',
  'note_saved',
  'note_deleted',
  'feedback_sent',
  'filter_set',
  'theme_toggle',
  'month_open',
  'swap_open',
  'swap_shared',
  'swap_link_opened',
  'swap_accepted',
  'reminder_created',
]);

const DAILY_TTL_SECONDS = 60 * 60 * 24 * 400;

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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const eventName = typeof req.body?.event === 'string' ? req.body.event : '';
  if (!ALLOWED_EVENTS.has(eventName)) {
    return res.status(400).json({ error: 'Unknown event' });
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!redisUrl || !redisToken) {
    return res.status(500).json({ error: 'Redis is not configured on this project' });
  }

  try {
    const redis = new Redis({ url: redisUrl, token: redisToken });

    // Per-IP rate limit (short-lived key, expires in 1 hour): max 120 events/hour
    const rlKey = `rl:event:${getClientIp(req)}`;
    const rlCount = await redis.incr(rlKey);
    if (rlCount === 1) {
      await redis.expire(rlKey, 3600);
    }
    if (rlCount > 120) {
      return res.status(200).json({ ok: true, skipped: true });
    }

    const dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date());
    const dailyKey = `stats:events:daily:${dateStr}`;

    const pipeline = redis.pipeline();
    pipeline.hincrby('stats:events:total', eventName, 1);
    pipeline.hincrby(dailyKey, eventName, 1);
    pipeline.expire(dailyKey, DAILY_TTL_SECONDS);
    await pipeline.exec();

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Error in track-event:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
