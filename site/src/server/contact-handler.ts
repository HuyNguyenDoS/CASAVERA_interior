/**
 * Contact form backend. Runs server-side only (Vercel Function in production, Vite middleware in dev).
 * Secrets (RESEND_API_KEY, TURNSTILE_SECRET_KEY) are read from process.env and never reach the browser.
 */
const PROJECT_TYPES = ['apartment', 'townhouse', 'villa', 'commercial', 'other'];
const MAX_BODY = 20_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

// Best-effort per-instance rate limit. For strict global limits, put Vercel WAF / Upstash Ratelimit in front (see docs).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return arr.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function handleContact(request: Request): Promise<Response> {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  const env = process.env;
  const prod = env.NODE_ENV === 'production' || !!env.VERCEL;

  // Same-origin only
  const origin = request.headers.get('origin');
  if (prod && origin) {
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || '';
    if (new URL(origin).host !== host) return json(403, { ok: false, error: 'forbidden' });
  }

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json(429, { ok: false, error: 'rate_limited' });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { ok: false, error: 'too_large' });
  let b: Record<string, unknown>;
  try { b = JSON.parse(raw); } catch { return json(400, { ok: false, error: 'bad_json' }); }

  // Spam traps: honeypot filled, or submitted faster than a human can type → pretend success
  if (clean(b.website, 200) || (typeof b.elapsed === 'number' && b.elapsed < 2500)) return json(200, { ok: true });

  const name = clean(b.name, 100), email = clean(b.email, 200), phone = clean(b.phone, 30);
  const projectType = clean(b.projectType, 30), budget = clean(b.budget, 100), message = clean(b.message, 5000);
  const lang = b.lang === 'en' ? 'en' : 'vi';
  const errors: string[] = [];
  if (name.length < 2) errors.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('email');
  if (!/^[+()\d\s.-]{7,30}$/.test(phone)) errors.push('phone');
  if (!PROJECT_TYPES.includes(projectType)) errors.push('projectType');
  if (message.length < 10) errors.push('message');
  if (errors.length) return json(422, { ok: false, error: 'validation', fields: errors });

  // Optional Cloudflare Turnstile
  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(b['cf-turnstile-response'], 4096);
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
    }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!(v as any).success) return json(400, { ok: false, error: 'captcha' });
  }

  const subject = `New enquiry — ${name} (${projectType})`;
  const html = `<h2>New website enquiry</h2><table cellpadding="6">
    <tr><td><b>Name</b></td><td>${esc(name)}</td></tr><tr><td><b>Email</b></td><td>${esc(email)}</td></tr>
    <tr><td><b>Phone</b></td><td>${esc(phone)}</td></tr><tr><td><b>Project type</b></td><td>${esc(projectType)}</td></tr>
    <tr><td><b>Budget</b></td><td>${esc(budget) || '—'}</td></tr><tr><td><b>Language</b></td><td>${lang}</td></tr></table>
    <p style="white-space:pre-wrap">${esc(message)}</p>`;

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
    if (!prod) { console.log('[contact:dev] RESEND_API_KEY not set — submission not emailed:', { name, email, phone, projectType, budget, message }); return json(200, { ok: true, dev: true }); }
    console.error('[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not configured');
    return json(500, { ok: false, error: 'not_configured' });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL || 'CASA VERA <onboarding@resend.dev>',
      to: env.CONTACT_TO_EMAIL.split(',').map((s) => s.trim()),
      reply_to: email, subject, html,
    }),
  });
  if (!res.ok) { console.error('[contact] provider error', res.status, await res.text()); return json(502, { ok: false, error: 'provider' }); }
  return json(200, { ok: true });
}
