# CASA VERA — Interior Design & Build portfolio

Static, bilingual (EN/VI) portfolio site (**Astro + Tailwind**) managed through **Sanity Studio**.

```
web/
├─ site/      Public website (Astro, SSG)  → deploy to Vercel
│  ├─ api/contact.ts            Vercel Function: contact form backend (Resend email)
│  └─ src/{pages,components,layouts,lib,i18n,data,server,scripts,styles}
├─ studio/    Admin CMS (Sanity Studio v3) → deploy to Sanity's hosting (`sanity deploy`)
└─ docs/ARCHITECTURE.md   Design decisions, schemas, rebuild flow
```

Until Sanity is connected the site builds with clearly-labelled **demo content and stock placeholder photos** (`site/src/data/seed.ts`). No fake CASA VERA projects or testimonials exist; the demo disappears as soon as `SANITY_PROJECT_ID` is set.

## 1. Local setup
Requires Node 20+.
```bash
cd site   && npm install && cp .env.example .env && npm run dev      # http://localhost:4321  (→ /vi/)
cd studio && npm install --legacy-peer-deps && cp .env.example .env && npm run dev   # http://localhost:3333
```
`--legacy-peer-deps` is needed for the Studio because of Sanity v3 / React 19 peer ranges.

## 2. Create the CMS (once)
1. `cd studio && npx sanity login && npx sanity init --env` → create a project, dataset `production`, **public** dataset (the site only reads published content). Put the project ID in `studio/.env` (`SANITY_STUDIO_PROJECT_ID`) and `site/.env` (`SANITY_PROJECT_ID`).
2. `npm run dev` and open the Studio. Fill **Site Settings**, **Homepage**, add **Services** and **Projects**, press **Publish**.
3. `npm run deploy` publishes the Studio to `https://<name>.sanity.studio` (independent from the website).
4. **Admins**: sanity.io/manage → project → *Members* → invite by email (roles: Administrator / Editor). Only invited members can sign in; there are no public write endpoints. CORS: add the Studio URL and `http://localhost:3333` (credentials allowed) under *API → CORS origins*.

## 3. Deploy the website (Vercel)
1. Import the repo, **Root Directory = `site`**, framework Astro (auto).
2. Environment variables (see `site/.env.example`): `PUBLIC_SITE_URL`, `SANITY_PROJECT_ID`, `SANITY_DATASET`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, optional `PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`. **Never** add a Sanity write token.
3. Update the sitemap line in `site/public/robots.txt` to your real domain.
4. Auto-rebuild on publish: Vercel → *Settings → Git → Deploy Hooks* → create a hook, copy the URL. Sanity → *API → Webhooks → Create*: URL = hook URL, method **POST**, trigger on **Create / Update / Delete**, filter `_type in ["project","service","homepage","siteSettings"]`, dataset `production`, *Drafts*: off. Every publish/unpublish/delete now rebuilds the site (~1 min).

Netlify works too: use a Netlify build hook for the webhook; move `api/contact.ts` into a Netlify Function (the logic lives in `site/src/server/contact-handler.ts`).

## 4. Everyday editing (no code)
- **New project**: Studio → Projects → *+* → fill title (EN + VI), location, category, year, cover, drop gallery images (bulk upload, drag to reorder, per-image caption/alt) → **Publish**. Slug is auto-generated.
- **Hide a project**: set *Publication status* to **Hidden** and publish (or use the document menu → *Unpublish*). **Delete**: document menu → Delete (asks for confirmation).
- **Featured**: toggle *Featured on homepage*, or pick/order them in *Homepage → Featured projects*.
- **Order**: *Display order* number (1 = first).
- **Preview**: the *Preview* tab shows the live page for the last published version.

## 5. Contact form
`POST /api/contact` → validates, honeypot + time trap, same-origin check, 5 requests / 10 min / IP (per serverless instance), optional Cloudflare Turnstile → emails via [Resend](https://resend.com). For strict global rate limiting add Vercel WAF rules or Upstash Ratelimit. Without `RESEND_API_KEY` the form logs to the console in dev and returns an error in production (never a fake success).

## 6. Quality & security notes
- Images are served from Sanity's CDN resized with `srcset` and `auto=format` (WebP/AVIF); hero is eager + `fetchpriority=high`, everything else lazy.
- JS is limited to a ~2 KB shared script, plus the lightbox on project pages and the filter on `/projects`. Page transitions use native CSS `@view-transition`. `prefers-reduced-motion` disables animation.
- SEO: per-page title/description, canonical + `hreflang`, Open Graph, JSON-LD, `sitemap-index.xml`, `robots.txt`.
- Public images can always be saved by visitors; delivery URLs are CDN-resized variants, not originals, and no claim of download prevention is made.
- Sanity uploads are validated in the Studio (JPG/PNG/WebP/AVIF, ≤ 25 MB, warning under 1600 px).
- `npm audit` reports advisories in transitive dev dependencies of Sanity/Astro tooling; review before launch.

## 7. Adding a language later
Add the code to `languages` in `site/src/i18n/ui.ts`, a dictionary in `ui`, a field in `studio/schemaTypes/localized.ts`, and to `sitemap` i18n + `Lang` type.
