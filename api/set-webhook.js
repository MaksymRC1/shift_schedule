import crypto from 'node:crypto';

function isValidBearerToken(authHeader, secret) {
  if (!authHeader || !secret) return false;
  const expected = `Bearer ${secret}`;
  const a = Buffer.from(authHeader);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return res.status(500).json({ error: 'CRON_SECRET is not configured' });
  }

  if (!isValidBearerToken(req.headers.authorization, cronSecret)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = process.env.TG_BOT_TOKEN;
  if (!token) {
    return res.status(500).json({ error: 'Missing TG_BOT_TOKEN' });
  }

  const baseUrl = (process.env.APP_URL || 'https://sunpp-shift-schedule.vercel.app').replace(/\/$/, '');
  const webhookUrl = `${baseUrl}/api/webhook`;
  const webhookSecret = process.env.TG_WEBHOOK_SECRET;

  try {
    const payload = {
      url: webhookUrl,
      ...(webhookSecret ? { secret_token: webhookSecret } : {}),
    };

    const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json();

    return res.status(200).json({
      webhookUrl,
      telegramResponse: data,
    });
  } catch (error) {
    console.error('Error setting webhook:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
