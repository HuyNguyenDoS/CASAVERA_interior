import { defineType, defineField } from 'sanity';
export const service = defineType({
  name: 'service', title: 'Service', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Service title', type: 'localizedString', validation: (R) => R.required() }),
    defineField({ name: 'description', title: 'Description', type: 'localizedText' }),
    defineField({ name: 'coverImage', title: 'Cover image', type: 'richImage', validation: (R) => R.required() }),
    defineField({ name: 'images', title: 'Supporting photographs', type: 'array', of: [{ type: 'richImage' }], options: { layout: 'grid' } }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.en', media: 'coverImage', subtitle: 'order' } },
});
