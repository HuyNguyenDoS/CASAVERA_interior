import { defineType, defineField } from 'sanity';
export const homepage = defineType({
  name: 'homepage', title: 'Homepage', type: 'document',
  fields: [
    defineField({ name: 'heroImage', title: 'Hero image', type: 'richImage', validation: (R) => R.required() }),
    defineField({ name: 'heroHeadline', title: 'Hero headline', type: 'localizedString' }),
    defineField({ name: 'heroDescription', title: 'Hero description', type: 'localizedText' }),
    defineField({
      name: 'featuredProjects', title: 'Featured projects (4–6, drag to reorder)', type: 'array', validation: (R) => R.max(6),
      description: 'If empty, projects marked "Featured" are used.',
      of: [{ type: 'reference', to: [{ type: 'project' }], options: { filter: 'status=="published"' } }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Homepage' }) },
});
