import crypto from 'node:crypto';
import { Redis } from '@upstash/redis';

function isValidBearerToken(authHeader, secret) {
  if (!authHeader || !secret) return false;
  const expected = `Bearer ${secret}`;
  const a = Buffer.from(authHeader);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

const EVENT_LABELS = {
  app_open_standalone: 'Запуск встановленого додатку',
  pwa_installed: 'Встановлення на пристрій',
  install_modal_open: 'Перегляд інструкції встановлення',
  qr_open: 'Відкриття QR-коду',
  copy_link: 'Копіювання посилання',
  share_native: 'Поділитися',
  note_saved: 'Збережено нотаток',
  note_deleted: 'Видалено нотаток',
  feedback_sent: 'Надіслано відгуків',
  filter_set: 'Вибір зміни',
  theme_toggle: 'Перемикання теми',
  month_open: 'Відкриття місяця',
  swap_open: 'Відкриття конструктора підмін',
  swap_shared: 'Надіслано пропозицій підміни',
  swap_link_opened: 'Відкрито посилань підміни',
  swap_accepted: 'Збережено підмін у календар',
  reminder_created: 'Створено нагадувань (.ics)',
};

function formatEvents(data) {
  const entries = Object.entries(data || {})
    .map(([k, v]) => [k, parseInt(v, 10) || 0])
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) return '—';
  return entries.map(([k, v]) => `• ${EVENT_LABELS[k] || k}: ${v}`).join('\n');
}

export default async function handler(req, res) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return res.status(500).json({ error: 'CRON_SECRET is not configured' });
  }

  if (!isValidBearerToken(req.headers.authorization, cronSecret)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!redisUrl || !redisToken) {
    return res.status(500).json({ error: 'Redis is not configured on this project' });
  }

  const token = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ error: 'Telegram credentials missing' });
  }

  try {
    const redis = new Redis({ url: redisUrl, token: redisToken });
    const dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date());

    const dailyVisits = parseInt(await redis.get(`stats:daily:visits:${dateStr}`), 10) || 0;
    const dailyNewUsers = parseInt(await redis.get(`stats:daily:new_users:${dateStr}`), 10) || 0;
    const totalVisits = parseInt(await redis.get('stats:total:visits'), 10) || 0;
    const totalUsers = parseInt(await redis.get('stats:total:users'), 10) || 0;
    const dailyEvents = await redis.hgetall(`stats:events:daily:${dateStr}`);
    const totalEvents = await redis.hgetall('stats:events:total');

    const message = `
📊 <b>Щоденний звіт (Графік змін)</b>

<b>За сьогодні (${dateStr}):</b>
🔹 Візитів: ${dailyVisits}
🆕 Нових користувачів: ${dailyNewUsers}

<b>За весь час:</b>
🔸 Всього візитів: ${totalVisits}
👥 Всього унікальних пристроїв: ${totalUsers}

<b>Події за сьогодні:</b>
${formatEvents(dailyEvents)}

<b>Події за весь час:</b>
${formatEvents(totalEvents)}
    `.trim();

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();
    if (!data.ok) {
      console.error('Telegram error:', data);
      return res.status(500).json({ error: 'Telegram error' });
    }

    return res.status(200).json({ ok: true, report: message });
  } catch (error) {
    console.error('Error generating daily report:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
