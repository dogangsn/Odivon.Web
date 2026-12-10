// Vercel serverless function for the "Canlı Destek" widget.
// The site itself is a static export, but Vercel still deploys files in /api
// as functions. Mail is sent through Resend's HTTP API, so no npm package is
// needed.
//
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  required. API key from https://resend.com/api-keys
//   CONTACT_TO      optional. Defaults to info@odivon.com
//   CONTACT_FROM    optional. A sender on a domain verified in Resend, e.g.
//                   "Odivon Canlı Destek <destek@odivon.com>". Until odivon.com
//                   is verified, the default onboarding@resend.dev sender only
//                   delivers to the address the Resend account was opened with.

const TO = process.env.CONTACT_TO || 'info@odivon.com';
const FROM = process.env.CONTACT_FROM || 'Odivon Canlı Destek <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const escapeHtml = value => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Honeypot field and minimum fill time: bots fill every field and post at once.
  if (clean(body.website, 200) || (Number(body.elapsed) > 0 && Number(body.elapsed) < 2500)) {
    return res.status(200).json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 3000);
  const page = clean(body.page, 300);
  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 5) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('canli-destek: RESEND_API_KEY is not set');
    return res.status(503).json({ ok: false, error: 'not_configured' });
  }

  const sentAt = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' });
  const text = `Ad Soyad: ${name}\nE-posta: ${email}\nSayfa: ${page || '-'}\nTarih: ${sentAt}\n\n${message}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#182039">
<h2 style="margin:0 0 12px;font-size:18px">Yeni Canlı Destek mesajı</h2>
<p style="margin:0"><b>Ad Soyad:</b> ${escapeHtml(name)}<br><b>E-posta:</b> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br><b>Sayfa:</b> ${escapeHtml(page || '-')}<br><b>Tarih:</b> ${escapeHtml(sentAt)}</p>
<div style="margin-top:16px;padding:14px 16px;background:#eeeaf6;border-left:3px solid #6842c7;border-radius:0 8px 8px 0;white-space:pre-wrap">${escapeHtml(message)}</div>
<p style="margin-top:16px;font-size:12px;color:#596378">Bu e-postayı yanıtladığınızda yanıt doğrudan ziyaretçiye gider.</p>
</div>`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject: `Canlı Destek: ${name}`, text, html }),
    });
    if (!response.ok) {
      console.error('canli-destek: Resend error', response.status, await response.text());
      return res.status(502).json({ ok: false, error: 'send_failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('canli-destek: request failed', error);
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
}
