import { defineType, defineField } from 'sanity';

/** Image with hotspot/crop + localized alt text and caption. Validates file type/size on upload. */
export const richImage = defineType({
  name: 'richImage', title: 'Image', type: 'image',
  options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp,image/avif' },
  fields: [
    defineField({ name: 'alt', title: 'Alt text (accessibility & SEO)', type: 'localizedString' }),
    defineField({ name: 'caption', title: 'Caption (optional, shown under the image)', type: 'localizedString' }),
  ],
  validation: (Rule) => Rule.custom(async (v: any, ctx) => {
    if (!v?.asset?._ref) return true;
    const asset: any = await ctx.getClient({ apiVersion: '2025-01-01' }).fetch('*[_id==$id][0]{size,mimeType,metadata{dimensions}}', { id: v.asset._ref });
    if (!asset) return true;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(asset.mimeType)) return 'Use JPG, PNG, WebP or AVIF.';
    if (asset.size > 25 * 1024 * 1024) return 'Image is over 25 MB — please export a smaller file.';
    if (asset.metadata?.dimensions?.width < 1600) return 'Low resolution: use at least 1600 px wide for sharp display.';
    return true;
  }).warning(),
  preview: { select: { media: '.', title: 'caption.en', subtitle: 'alt.en' }, prepare: ({ media, title, subtitle }: any) => ({ media, title: title || subtitle || 'Image' }) },
});
