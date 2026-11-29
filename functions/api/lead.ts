// Cloudflare Pages Function: POST /api/lead
// Receives an inspection request from the site form and alerts the office by email (Resend) and text (Twilio).
// Configure in Cloudflare Pages > Settings > Environment variables (any channel left unset is skipped):
//   RESEND_API_KEY, LEAD_EMAIL_TO, LEAD_EMAIL_FROM   (e.g. "Desert Crown Website <leads@desertcrownroofing.com>")
//   TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM, LEAD_SMS_TO   (E.164, e.g. +16025551234)

interface Env {
  RESEND_API_KEY?: string;
  LEAD_EMAIL_TO?: string;
  LEAD_EMAIL_FROM?: string;
  TWILIO_ACCOUNT_SID?: string;
  TWILIO_AUTH_TOKEN?: string;
  TWILIO_FROM?: string;
  LEAD_SMS_TO?: string;
}

type Lead = { roof?: string; zip?: string; phone?: string; page?: string; referrer?: string; utm?: Record<string, string>; website?: string };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const ROOFS = ['Tile', 'Metal', 'Shingle', 'Foam / flat', 'Not sure'];
const clean = (s: unknown, max = 200) => String(s ?? '').replace(/[\r\n<>]/g, ' ').trim().slice(0, max);

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let lead: Lead;
  try {
    lead = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots learn nothing.
  if (lead.website) return json({ ok: true });

  const zip = clean(lead.zip, 5);
  const digits = String(lead.phone ?? '').replace(/\D/g, '');
  const roof = ROOFS.includes(String(lead.roof)) ? String(lead.roof) : 'Not sure';
  if (!/^\d{5}$/.test(zip) || +zip < 85001 || +zip > 86556 || digits.length !== 10) {
    return json({ ok: false, error: 'invalid' }, 422);
  }

  const phone = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  const page = clean(lead.page, 120) || '/';
  const utm = Object.entries(lead.utm ?? {}).map(([k, v]) => `${clean(k, 20)}=${clean(v, 60)}`).join(', ');
  const lines = [
    `New inspection request`,
    `Phone: ${phone}`,
    `Roof: ${roof}`,
    `ZIP: ${zip}`,
    `Page: ${page}`,
    lead.referrer ? `Came from: ${clean(lead.referrer, 120)}` : '',
    utm ? `Campaign: ${utm}` : '',
  ].filter(Boolean);

  const jobs: Promise<boolean>[] = [];

  if (env.RESEND_API_KEY && env.LEAD_EMAIL_TO && env.LEAD_EMAIL_FROM) {
    jobs.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.LEAD_EMAIL_FROM,
          to: env.LEAD_EMAIL_TO.split(',').map((s) => s.trim()),
          subject: `New roof inspection request: ${roof}, ${zip}`,
          text: `${lines.join('\n')}\n\nCall back within 1 business hour.`,
        }),
      }).then((r) => r.ok, () => false),
    );
  }

  if (env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_FROM && env.LEAD_SMS_TO) {
    const body = new URLSearchParams({ From: env.TWILIO_FROM, To: env.LEAD_SMS_TO, Body: lines.join('\n') });
    jobs.push(
      fetch(`https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: { Authorization: 'Basic ' + btoa(`${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`) },
        body,
      }).then((r) => r.ok, () => false),
    );
  }

  if (jobs.length === 0) return json({ ok: false, error: 'not_configured' }, 503);
  const results = await Promise.all(jobs);
  return results.some(Boolean) ? json({ ok: true }) : json({ ok: false, error: 'delivery_failed' }, 502);
};
