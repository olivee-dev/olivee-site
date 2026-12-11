// Cloudflare Worker: serves the static site and handles the contact form at POST /api/contact.
// It sends two emails through Brevo (free plan, 300/day):
//   1. a notification to OLIVEE (reply goes straight to the visitor);
//   2. a branded confirmation to the visitor, in their language.
// Spam protection: hidden honeypot field + Cloudflare Turnstile (when TURNSTILE_SECRET is set).

import { confirmationEmail, notificationEmail, type Lang, type Submission } from './emails';

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  BREVO_API_KEY: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
  NOTIFY_TO: string;
  FROM_EMAIL: string;
  FROM_NAME: string;
  SITE_URL: string;
}

const LANGS: Lang[] = ['it', 'en', 'es'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });
}

const TURNSTILE_ACTION = 'contact';
const DEFAULT_HOSTNAMES = 'olivee.dev,www.olivee.dev,olivee-site.amministrazione-olivee.workers.dev';

async function verifyTurnstile(env: Env, token: string, ip: string | null): Promise<boolean> {
  if (!env.TURNSTILE_SECRET) {
    console.warn('TURNSTILE_SECRET not set: skipping anti-spam check');
    return true;
  }
  const hostnames = new Set((env.TURNSTILE_HOSTNAMES || DEFAULT_HOSTNAMES).split(',').map((h) => h.trim()).filter(Boolean));
  if (!token || token.length > 2048 || hostnames.size === 0) return false;
  try {
    const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token });
    if (ip) body.set('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return false;
    const out = (await res.json()) as { success?: boolean; action?: string; hostname?: string; 'error-codes'?: string[] };
    if (out['error-codes']?.includes('invalid-input-secret')) console.error('Turnstile: TURNSTILE_SECRET is wrong');
    return out.success === true && out.action === TURNSTILE_ACTION && !!out.hostname && hostnames.has(out.hostname);
  } catch (e) {
    console.error('Turnstile verify failed', e);
    return false;
  }
}

async function sendBrevo(env: Env, mail: { to: { email: string; name?: string }; replyTo?: { email: string; name?: string }; subject: string; html: string; text: string }) {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: env.FROM_NAME, email: env.FROM_EMAIL },
      to: [mail.to],
      replyTo: mail.replyTo,
      subject: mail.subject,
      htmlContent: mail.html,
      textContent: mail.text,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    let code = '';
    try { code = (JSON.parse(body) as { code?: string }).code ?? ''; } catch {}
    const err = new Error(`Brevo ${res.status}: ${body}`) as Error & { short?: string };
    err.short = `brevo_${res.status}${code ? '_' + code : ''}`;
    throw err;
  }
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  try {
    return await handleContactInner(request, env);
  } catch (e) {
    console.error('contact handler crashed', e);
    return json({ success: false, error: 'server_error' }, 500);
  }
}

async function handleContactInner(request: Request, env: Env): Promise<Response> {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json({ success: false, error: 'bad_request' }, 400);
  }
  const get = (k: string, max: number) => String(data.get(k) ?? '').trim().slice(0, max);

  // Honeypot: bots fill every field. Pretend success so they learn nothing.
  if (get('website', 200)) return json({ success: true });

  const langRaw = get('lang', 2) as Lang;
  const sub: Submission = {
    lang: LANGS.includes(langRaw) ? langRaw : 'en',
    name: get('name', 120),
    email: get('email', 200),
    company: get('company', 160),
    service: get('service', 120),
    message: get('message', 5000),
    siteUrl: get('site_url', 300),
    competitors: get('competitors', 1000),
  };
  if (!sub.name || !EMAIL_RE.test(sub.email) || sub.message.length < 2) {
    return json({ success: false, error: 'invalid' }, 422);
  }

  const ok = await verifyTurnstile(env, String(data.get('cf-turnstile-response') ?? ''), request.headers.get('cf-connecting-ip'));
  if (!ok) return json({ success: false, error: 'captcha' }, 403);

  if (!env.BREVO_API_KEY) return json({ success: false, error: 'not_configured' }, 503);

  const site = env.SITE_URL.replace(/\/$/, '');
  try {
    // The notification to OLIVEE matters most: send it first and fail loudly if it fails.
    const n = notificationEmail(sub, site);
    await sendBrevo(env, { to: { email: env.NOTIFY_TO, name: 'OLIVEE' }, replyTo: { email: sub.email, name: sub.name }, ...n });
  } catch (e) {
    console.error('notification failed', e);
    const short = (e as { short?: string }).short;
    return json({ success: false, error: short ? `send_failed: ${short}` : 'send_failed' }, 502);
  }
  try {
    const c = confirmationEmail(sub, site);
    await sendBrevo(env, { to: { email: sub.email, name: sub.name }, replyTo: { email: env.NOTIFY_TO, name: 'OLIVEE' }, ...c });
  } catch (e) {
    console.error('confirmation failed', e); // the request still reached us: do not show an error
  }
  return json({ success: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ success: false, error: 'method' }, 405);
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
