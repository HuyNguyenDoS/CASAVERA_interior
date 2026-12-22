export type Lang = 'en' | 'vi';
export type L = { en?: string; vi?: string } | null | undefined;

export interface Img {
  src: string; // absolute CDN url without transforms
  w: number;
  h: number;
  alt?: L;
  caption?: L;
  focal?: { x: number; y: number }; // 0..1
}

export type Category = 'apartment' | 'townhouse' | 'villa' | 'commercial' | 'other';

export interface Project {
  id: string;
  slug: string;
  title: L;
  shortDescription: L;
  description: L;
  location: L;
  category: Category;
  designStyle?: L;
  area?: number;
  year: number;
  cover: Img;
  gallery: Img[];
  materials?: L;
  colorPalette?: L;
  designChallenges?: L;
  specialFeatures?: L;
  featured: boolean;
  order: number;
  seoTitle?: L;
  seoDescription?: L;
}

export interface Service {
  id: string;
  title: L;
  description: L;
  cover: Img;
  images?: Img[];
  order: number;
}

export interface Settings {
  siteTitle: L;
  siteDescription: L;
  email: string;
  phone: string;
  address: L;
  mapEmbedUrl?: string;
  social: { facebook?: string; instagram?: string; tiktok?: string };
  nav?: Partial<Record<'home' | 'projects' | 'services' | 'contact', L>>;
  ogImage?: Img;
}

export interface Home {
  heroImage: Img;
  heroHeadline: L;
  heroDescription: L;
  featuredProjectIds: string[];
}

