# Architecture

## Static generation + CMS publishing
```
Editor ── Sanity Studio ──publish──▶ Sanity Content Lake
                                        │ webhook (create/update/delete)
                                        ▼
                                Vercel Deploy Hook ──▶ `astro build`
                                        │  getStaticPaths() fetches published content (GROQ, build time only)
                                        ▼
                      Static HTML in /en/… and /vi/… on the CDN  (+ /api/contact function)
```
The website never talks to the CMS at runtime and holds no CMS credentials beyond an optional read-only token for private datasets. The Studio is a separate app/host.

## Content model (studio/schemaTypes)
| Type | Notes |
|---|---|
| `project` | title (L), slug, short/full description (L), location (L), category, designStyle/materials/palette/challenges/features (L), area, completionYear, coverImage, gallery[], status, featured, order, seoTitle/Description (L) |
| `service` | title, description, coverImage, images[], order |
| `homepage` (singleton) | hero image/headline/description, featuredProjects[ref] |
| `siteSettings` (singleton) | SEO defaults, logo, contact, map, socials, nav-label overrides |
| `localizedString/Text` | `{en, vi}` objects; frontend falls back to the other language when a field is empty |
| `richImage` | hotspot-enabled image + localized alt + caption; upload validation |

"Publication status": Sanity's draft → **Publish** flow is the primary mechanism (drafts never reach the build, which queries the `published` perspective); the extra `status` field lets editors hide a published project without deleting it.

## Frontend (site/src)
- `lib/content.ts` — single data layer (Sanity or demo seed), memoised per build; image URL helpers.
- `pages/[lang]/…` — `getStaticPaths` over `['en','vi']`; project pages generated per slug × language. `/` redirects to `/vi/` (Vietnamese is the default language).
- Language switch keeps the current page (slugs are shared across languages).
- `components/` — Header (transparent→ivory, mobile overlay menu), Footer, Pic (responsive `<img>` with hotspot focal point), ProjectCard.
- `lib/gallery.ts` — turns an ordered image list into the editorial rhythm (full-bleed landscapes, asymmetric portrait/landscape pairs).
- `styles/global.css` — Tailwind v4 theme with the brand palette, Cormorant (headlines, Vietnamese-capable) + Inter, motion primitives.
- `server/contact-handler.ts` — framework-agnostic `Request → Response`; used by `api/contact.ts` (Vercel) and the dev middleware.
