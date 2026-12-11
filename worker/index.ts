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
  PAGESPEED_API_KEY?: string;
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


// Free speed test: GET /api/speed?url=...&lang=it runs Google PageSpeed Insights (mobile) and returns a short summary.
// Results are cached for 6 hours per URL+language so repeated tests do not spend the API quota.
type Audit = { title?: string; score?: number | null; scoreDisplayMode?: string; displayValue?: string; metricSavings?: Record<string, number> };
type Category = { score: number | null; auditRefs: { id: string; group?: string }[] };

function normaliseUrl(raw: string): URL | null {
  let v = raw.trim();
  if (!v || v.length > 300) return null;
  if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
  try {
    const u = new URL(v);
    const h = u.hostname.toLowerCase();
    // Public sites only: no IPs, no localhost, no single-label hosts.
    if (!['http:', 'https:'].includes(u.protocol) || !h.includes('.') || /^[\d.]+$/.test(h) || h.includes(':') || h.endsWith('.local') || h === 'localhost') return null;
    u.hash = '';
    return u;
  } catch {
    return null;
  }
}

async function handleSpeed(request: Request, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const target = normaliseUrl(params.get('url') ?? '');
  const lang = LANGS.includes(params.get('lang') as Lang) ? (params.get('lang') as Lang) : 'en';
  if (!target) return json({ success: false, error: 'invalid_url' }, 422);

  const cacheKey = new Request(`https://speed-cache.olivee.dev/${lang}/${encodeURIComponent(target.href)}`);
  const cache = (caches as unknown as { default: Cache }).default;
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const api = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', target.href);
  api.searchParams.set('strategy', 'mobile');
  api.searchParams.set('locale', lang);
  for (const c of ['performance', 'accessibility', 'best-practices', 'seo']) api.searchParams.append('category', c);
  if (env.PAGESPEED_API_KEY) api.searchParams.set('key', env.PAGESPEED_API_KEY);

  let data: { lighthouseResult?: { categories: Record<string, Category>; audits: Record<string, Audit>; finalDisplayedUrl?: string }; error?: { message?: string; code?: number } };
  try {
    const res = await fetch(api, { signal: AbortSignal.timeout(60_000) });
    data = await res.json();
    if (!res.ok || !data.lighthouseResult) {
      console.error('PageSpeed error', res.status, data.error?.message);
      const quota = res.status === 429 || /quota/i.test(data.error?.message ?? '');
      return json({ success: false, error: quota ? 'busy' : 'unreachable' }, 502);
    }
  } catch (e) {
    console.error('PageSpeed failed', e);
    return json({ success: false, error: 'timeout' }, 504);
  }

  const lr = data.lighthouseResult;
  const cat = (id: string) => Math.round((lr.categories[id]?.score ?? 0) * 100);
  const metric = (id: string) => lr.audits[id]?.displayValue ?? '';
  // Problems: failing audits of the performance and SEO categories (metrics excluded), biggest impact first.
  const problems: { title: string; weight: number }[] = [];
  for (const c of ['performance', 'seo']) {
    // Only categories outside Google's green band (90+): a 100 with minor hints is not a problem worth showing.
    if ((lr.categories[c]?.score ?? 0) >= 0.9) continue;
    for (const ref of lr.categories[c]?.auditRefs ?? []) {
      if (ref.group === 'metrics') continue;
      const a = lr.audits[ref.id];
      if (!a?.title || a.score === null || a.score === undefined || a.score >= 0.9) continue;
      if (a.scoreDisplayMode && ['notApplicable', 'informative', 'manual'].includes(a.scoreDisplayMode)) continue;
      const savings = Object.values(a.metricSavings ?? {}).reduce((n, v) => n + (v || 0), 0);
      problems.push({ title: a.title.replace(/`/g, ''), weight: (1 - a.score) * 1000 + savings + (c === 'seo' ? 500 : 0) });
    }
  }
  problems.sort((x, y) => y.weight - x.weight);
  const body = {
    success: true,
    url: lr.finalDisplayedUrl || target.href,
    scores: { performance: cat('performance'), accessibility: cat('accessibility'), bestPractices: cat('best-practices'), seo: cat('seo') },
    metrics: { fcp: metric('first-contentful-paint'), lcp: metric('largest-contentful-paint'), tbt: metric('total-blocking-time'), cls: metric('cumulative-layout-shift') },
    problems: [...new Set(problems.map((p) => p.title))].slice(0, 5),
  };
  const out = new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=21600' } });
  ctx.waitUntil(cache.put(cacheKey, out.clone()));
  return out;
}

export default {
  async fetch(request: Request, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/speed') {
      if (request.method !== 'GET') return json({ success: false, error: 'method' }, 405);
      return handleSpeed(request, env, ctx);
    }
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ success: false, error: 'method' }, 405);
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
