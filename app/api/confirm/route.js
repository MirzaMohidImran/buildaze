import nodemailer from 'nodemailer';
import { confirmationEmail } from '@/lib/emails/confirmation';

// Sends the "we received your message" email to the person who submitted a form.
// The enquiry itself goes to our inbox through Web3Forms, from the browser.
// Needs SMTP_USER and SMTP_PASS (see .env.example). Without them it does nothing.
export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;

// Best-effort limits, held in memory per server instance.
const HOUR = 60 * 60 * 1000;
const hits = new Map();
function limited(key, max) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) || []).filter((t) => now - t < HOUR);
  if (recent.length >= max) return true;
  hits.set(key, [...recent, now]);
  return false;
}

export async function POST(req) {
  const reply = (status, body) => Response.json(body, { status });

  // Only our own pages may call this.
  let originHost = '';
  try { originHost = new URL(req.headers.get('origin') || '').host; } catch {}
  if (!originHost || originHost !== req.headers.get('host')) return reply(403, { ok: false });

  let body;
  try { body = await req.json(); } catch { return reply(400, { ok: false }); }
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  if (body?.botcheck || email.length > 254 || !EMAIL_RE.test(email)) return reply(400, { ok: false });

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.warn('[confirm] SMTP_USER / SMTP_PASS not set, confirmation email skipped');
    return reply(503, { ok: false });
  }

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(`ip:${ip}`, 5) || limited(`to:${email.toLowerCase()}`, 2)) return reply(429, { ok: false });

  const port = Number(process.env.SMTP_PORT || 465);
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    await transport.sendMail({
      from: { name: 'Buildaze', address: SMTP_USER },
      to: { name: '', address: email },
      replyTo: 'team@buildaze.com',
      headers: { 'Auto-Submitted': 'auto-replied' },
      ...confirmationEmail({ name: body.name }),
    });
    return reply(200, { ok: true });
  } catch (e) {
    console.error('[confirm] send failed:', e?.code || e?.message);
    return reply(502, { ok: false });
  }
}
