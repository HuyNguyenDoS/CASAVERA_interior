import { createClient } from '@sanity/client';
import type { Category, Home, Img, Project, Service, Settings } from './types';
import { seedHome, seedProjects, seedServices, seedSettings } from '~/data/seed';

const projectId = import.meta.env.SANITY_PROJECT_ID;
export const usingSeed = !projectId;

const client = projectId
  ? createClient({
      projectId,
      dataset: import.meta.env.SANITY_DATASET || 'production',
      apiVersion: '2025-01-01',
      useCdn: false, // build-time fetch must always see the latest published content
      token: import.meta.env.SANITY_READ_TOKEN || undefined, // read-only; only needed for private datasets
      perspective: 'published',
    })
  : null;

const IMG = `{ "src": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height,
  alt, caption, "focal": select(defined(hotspot) => { "x": hotspot.x, "y": hotspot.y }) }`;
const toImg = (i: any): Img | undefined => (i?.src ? { src: i.src, w: i.w || 2000, h: i.h || 1333, alt: i.alt, caption: i.caption, focal: i.focal || undefined } : undefined);
const cleanGallery = (arr: any[] | null | undefined): Img[] => (arr || []).map(toImg).filter(Boolean) as Img[];

// Memoised per build so every page shares a single round-trip.
const memo = new Map<string, Promise<any>>();
const once = <T>(key: string, fn: () => Promise<T>): Promise<T> => {
  if (!memo.has(key)) memo.set(key, fn());
  return memo.get(key)!;
};

export const getProjects = () =>
  once<Project[]>('projects', async () => {
    if (!client) return seedProjects;
    const rows = await client.fetch(`*[_type=="project" && status=="published" && defined(slug.current) && defined(coverImage.asset)]
      | order(order asc, year desc){
        "id": _id, "slug": slug.current, title, shortDescription, description, location, category, designStyle, area,
        "year": completionYear, "cover": coverImage${IMG}, "gallery": gallery[]${IMG},
        materials, colorPalette, designChallenges, specialFeatures,
        "featured": coalesce(featured, false), "order": coalesce(order, 999), seoTitle, seoDescription }`);
    return rows.map((r: any) => ({ ...r, category: (r.category || 'other') as Category, cover: toImg(r.cover)!, gallery: cleanGallery(r.gallery) }));
  });

export const getServices = () =>
  once<Service[]>('services', async () => {
    if (!client) return seedServices;
    const rows = await client.fetch(`*[_type=="service"] | order(order asc){ "id": _id, title, description, "cover": coverImage${IMG}, "images": images[]${IMG}, "order": coalesce(order, 999) }`);
    const out = rows.filter((r: any) => r.cover?.src).map((r: any) => ({ ...r, cover: toImg(r.cover)!, images: cleanGallery(r.images) }));
    return out.length ? out : seedServices;
  });

export const getSettings = () =>
  once<Settings>('settings', async () => {
    if (!client) return seedSettings;
    const s = await client.fetch(`*[_id=="siteSettings"][0]{ siteTitle, siteDescription, email, phone, address, mapEmbedUrl,
      "social": { "facebook": facebook, "instagram": instagram, "tiktok": tiktok }, "nav": navLabels, "ogImage": ogImage${IMG} }`);
    return { ...seedSettings, ...(s || {}), social: { ...seedSettings.social, ...(s?.social || {}) }, ogImage: toImg(s?.ogImage) } as Settings;
  });

export const getHome = () =>
  once<Home>('home', async () => {
    if (!client) return seedHome;
    const h = await client.fetch(`*[_id=="homepage"][0]{ "heroImage": heroImage${IMG}, heroHeadline, heroDescription,
      "featuredProjectIds": featuredProjects[]->_id, }`);
    return {
      ...seedHome, ...(h || {}),
      heroImage: toImg(h?.heroImage) || seedHome.heroImage,
      featuredProjectIds: h?.featuredProjectIds || [],
    } as Home;
  });

/** Featured projects: the Homepage document's picks, else projects flagged "featured", else the first 5. Max 6. */
export async function getFeatured(): Promise<Project[]> {
  const [all, home] = await Promise.all([getProjects(), getHome()]);
  let picks = home.featuredProjectIds.map((id) => all.find((p) => p.id === id)).filter(Boolean) as Project[];
  if (!picks.length) picks = all.filter((p) => p.featured);
  if (!picks.length) picks = all.slice(0, 5);
  return picks.slice(0, 6);
}

// ---- Image helpers --------------------------------------------------------
/** Resize through the image CDN (Sanity & Unsplash both accept w/q/auto=format → WebP/AVIF). */
export function imgUrl(src: string, w: number, q = 78): string {
  if (src.startsWith('/')) return src; // local file in /public: served as-is
  const u = new URL(src);
  u.searchParams.set('w', String(w));
  u.searchParams.set('q', String(q));
  u.searchParams.set('auto', 'format');
  if (u.hostname.includes('unsplash')) u.searchParams.set('fit', 'crop');
  return u.toString();
}
export const srcset = (src: string, widths: number[], maxW = Infinity) => {
  if (src.startsWith('/')) return `${src} ${maxW}w`;
  const ws = widths.filter((w) => w <= maxW * 1.05);
  return (ws.length ? ws : [widths[0]]).map((w) => `${imgUrl(src, w)} ${w}w`).join(', ');
};
