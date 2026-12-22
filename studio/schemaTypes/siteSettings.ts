import { defineType, defineField } from 'sanity';
const nav = (name: string, title: string) => defineField({ name, title, type: 'localizedString' });
export const siteSettings = defineType({
  name: 'siteSettings', title: 'Site Settings', type: 'document',
  fields: [
    defineField({ name: 'siteTitle', title: 'Default site title (SEO)', type: 'localizedString' }),
    defineField({ name: 'siteDescription', title: 'Default site description (SEO)', type: 'localizedText' }),
    defineField({ name: 'logo', title: 'Logo (optional — wordmark "CASA VERA" is used by default)', type: 'image' }),
    defineField({ name: 'ogImage', title: 'Default social-sharing image', type: 'richImage' }),
    defineField({ name: 'email', title: 'Email', type: 'string', validation: (R) => R.email() }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'localizedString' }),
    defineField({ name: 'mapEmbedUrl', title: 'Google Maps embed URL', type: 'url', description: 'Google Maps → Share → Embed a map → copy the src="…" URL.', validation: (R) => R.uri({ scheme: ['https'] }) }),
    defineField({ name: 'facebook', title: 'Facebook URL', type: 'url' }),
    defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
    defineField({ name: 'tiktok', title: 'TikTok URL', type: 'url' }),
    defineField({
      name: 'navLabels', title: 'Navigation labels (optional overrides)', type: 'object', options: { collapsible: true, collapsed: true },
      fields: [nav('home', 'Home'), nav('projects', 'Projects'), nav('services', 'Services'), nav('contact', 'Contact')],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
});
