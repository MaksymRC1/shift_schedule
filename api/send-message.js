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

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }[m]));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  try {
    const body = req.body || {};
    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    const rawContact = typeof body.contact === 'string' ? body.contact.trim() : '';
    const hasStructured = body.rating !== undefined || body.contact !== undefined;

    if (!rawText || rawText.length > 2000) {
      return res.status(400).json({ error: 'Invalid or missing text (1-2000 chars)' });
    }
    if (rawContact.length > 200) {
      return res.status(400).json({ error: 'Contact is too long' });
    }

    // Rate limit per IP when Redis is configured (max 5 requests per 10 minutes)
    const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (redisUrl && redisToken) {
      const redis = new Redis({ url: redisUrl, token: redisToken });
      const rlKey = `rl:feedback:${getClientIp(req)}`;
      const count = await redis.incr(rlKey);
      if (count === 1) {
        await redis.expire(rlKey, 600);
      }
      if (count > 5) {
        return res.status(429).json({ error: 'Too many requests. Please try again later.' });
      }
    }

    const token = process.env.TG_BOT_TOKEN;
    const chatId = process.env.TG_CHAT_ID;

    if (!token || !chatId) {
      console.error('Telegram environment variables are missing.');
      return res.status(500).json({ error: 'Messaging service not configured on server' });
    }

    let messageText;
    if (hasStructured) {
      const parsedRating = Number.parseInt(body.rating, 10);
      const rating = Number.isFinite(parsedRating) ? Math.min(5, Math.max(1, parsedRating)) : 5;
      const stars = '⭐'.repeat(rating);
      const nowKyiv = new Date().toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv' });
      messageText = [
        '⚡ <b>Новий відгук з додатку Графік змін!</b>',
        '',
        `<b>Оцінка:</b> ${stars} (${rating}/5)`,
        `<b>Контакт:</b> ${escapeHtml(rawContact || 'Не вказано')}`,
        `<b>Дата:</b> ${escapeHtml(nowKyiv)}`,
        '',
        '<b>Текст відгуку:</b>',
        escapeHtml(rawText),
      ].join('\n');
    } else {
      messageText = escapeHtml(rawText);
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();

    if (data.ok) {
      return res.status(200).json({ ok: true });
    }

    console.error('Telegram API Error:', data);
    return res.status(500).json({ error: 'Failed to send message to Telegram' });
  } catch (error) {
    console.error('Error in send-message:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
