export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const raw = typeof req.query?.d === 'string' ? req.query.d : '';
  if (!raw || raw.length > 8192 || !/^[A-Za-z0-9_-]+$/.test(raw)) {
    return res.status(400).send('Invalid calendar payload');
  }

  let decoded = '';
  try {
    decoded = Buffer.from(raw, 'base64url').toString('utf8');
  } catch {
    return res.status(400).send('Malformed calendar encoding');
  }

  if (!decoded.startsWith('BEGIN:VCALENDAR\r\n') || !decoded.trimEnd().endsWith('END:VCALENDAR')) {
    return res.status(400).send('Invalid VCALENDAR structure');
  }

  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="paes-shift.ics"');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(200).send(decoded);
}
