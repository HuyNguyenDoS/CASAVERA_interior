import type { Img } from './types';
export type Row = { kind: 'full' | 'pair' | 'single'; items: Img[]; flip: boolean };
const ratio = (i: Img) => i.w / i.h;

/** Turn a flat image list into an editorial rhythm: wide frames run full-bleed, portraits pair with landscapes asymmetrically. */
export function layoutGallery(images: Img[]): Row[] {
  const rows: Row[] = [];
  let i = 0;
  while (i < images.length) {
    const img = images[i];
    const wide = ratio(img) >= 1.25;
    if (wide && (rows.length % 2 === 0 || i === images.length - 1)) {
      rows.push({ kind: 'full', items: [img], flip: false }); i += 1;
    } else if (i + 1 < images.length) {
      // keep the portrait on the narrow side
      const pair = [img, images[i + 1]];
      rows.push({ kind: 'pair', items: pair, flip: rows.length % 3 === 1 }); i += 2;
    } else {
      rows.push({ kind: 'single', items: [img], flip: rows.length % 2 === 0 }); i += 1;
    }
  }
  return rows;
}
