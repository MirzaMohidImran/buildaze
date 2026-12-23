// Confirmation email sent to a person after they submit a website form.
// Table layout and inline styles on purpose: Gmail and Outlook ignore modern CSS.
const SITE = 'https://www.buildaze.com';
const PHONE = '+1 (415) 294-6773';
const TEL = 'tel:+14152946773';
const WA = 'https://wa.me/14152946773';
const EMAIL = 'team@buildaze.com';

// Only letters, spaces, hyphens and apostrophes, so nobody can use the name field
// to send links or markup through our mailbox.
export function firstName(raw) {
  const clean = String(raw || '').normalize('NFC').replace(/[^\p{L}\p{M}\s'’-]/gu, ' ').trim();
  return clean.split(/\s+/)[0].slice(0, 24);
}

export function confirmationEmail({ name } = {}) {
  const first = firstName(name);
  const hi = first ? `Hi ${first},` : 'Hi,';
  const subject = 'We received your message | Buildaze';
  const text = `${hi}

Thank you for contacting Buildaze. We have received your message.

Someone from our team will contact you within about 2 hours during working hours.

Is it urgent? Call or text ${PHONE}, or message us on WhatsApp: ${WA}

You can also reply to this email to add more details.

Buildaze
${SITE}
${EMAIL}

You received this email because this address was entered in a form on buildaze.com. If that was not you, you can ignore it.`;

  const font = "font-family:Inter,'Helvetica Neue',Helvetica,Arial,sans-serif;";
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#ECEDE6;">
<div style="display:none;max-height:0;overflow:hidden;">Someone from our team will contact you within about 2 hours during working hours.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ECEDE6;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border-radius:20px;overflow:hidden;">
<tr><td style="background:#0E0F0C;padding:26px 32px;"><a href="${SITE}" style="text-decoration:none;color:#F5F6F0;${font}font-size:24px;font-weight:800;"><img src="${SITE}/brand/email-logo.png" width="150" alt="BUILDAZE" style="display:block;border:0;width:150px;height:auto;"></a></td></tr>
<tr><td style="padding:36px 32px 8px;${font}color:#0E0F0C;">
<h1 style="margin:0 0 20px;font-size:28px;line-height:1.2;font-weight:800;letter-spacing:-.02em;">We received your message</h1>
<p style="margin:0 0 14px;font-size:16px;line-height:1.6;">${hi}</p>
<p style="margin:0 0 14px;font-size:16px;line-height:1.6;">Thank you for contacting Buildaze. <strong>Someone from our team will contact you within about 2 hours during working hours.</strong></p>
<p style="margin:0 0 26px;font-size:16px;line-height:1.6;">You can reply to this email if you want to add more details.</p>
</td></tr>
<tr><td style="padding:0 32px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F0;border-radius:14px;"><tr><td style="padding:24px;${font}color:#0E0F0C;">
<p style="margin:0 0 6px;font-size:14px;line-height:1.5;color:#5F6359;">Is it urgent? Call or text us</p>
<p style="margin:0 0 18px;font-size:24px;line-height:1.3;font-weight:800;"><a href="${TEL}" style="color:#0E0F0C;text-decoration:none;">${PHONE}</a></p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="background:#C8F542;border-radius:999px;"><a href="${TEL}" style="display:inline-block;padding:13px 24px;${font}font-size:15px;font-weight:700;color:#0E0F0C;text-decoration:none;">Call now</a></td>
<td width="10"></td>
<td style="border:1px solid #0E0F0C;border-radius:999px;"><a href="${WA}" style="display:inline-block;padding:12px 22px;${font}font-size:15px;font-weight:700;color:#0E0F0C;text-decoration:none;">WhatsApp</a></td>
</tr></table>
</td></tr></table></td></tr>
<tr><td style="border-top:1px solid #E2E4DA;padding:22px 32px 28px;${font}font-size:13px;line-height:1.6;color:#5F6359;">
<a href="${SITE}" style="color:#0E0F0C;">buildaze.com</a> &nbsp;·&nbsp; <a href="mailto:${EMAIL}" style="color:#0E0F0C;">${EMAIL}</a><br>
You received this email because this address was entered in a form on buildaze.com. If that was not you, you can ignore it.
</td></tr>
</table></td></tr></table></body></html>`;
  return { subject, text, html };
}
