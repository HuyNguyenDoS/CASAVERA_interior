import { defineType, defineField } from 'sanity';
import { ImagesIcon } from '@sanity/icons';

export const project = defineType({
  name: 'project', title: 'Project', type: 'document', icon: ImagesIcon,
  groups: [
    { name: 'content', title: 'Content', default: true }, { name: 'media', title: 'Images' },
    { name: 'details', title: 'Details' }, { name: 'publish', title: 'Publishing & SEO' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Project title', type: 'localizedString', group: 'content', validation: (R) => R.required() }),
    defineField({
      name: 'slug', title: 'Slug (URL)', type: 'slug', group: 'content',
      description: 'Generated from the English title. Changing it later changes the project URL.',
      options: { source: 'title.en', maxLength: 80, slugify: (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 80) },
      validation: (R) => R.required(),
    }),
    defineField({ name: 'shortDescription', title: 'Short description', type: 'localizedText', group: 'content', description: 'One or two sentences. Used for SEO and previews.' }),
    defineField({ name: 'description', title: 'Full description / design concept', type: 'localizedText', group: 'content', description: 'Separate paragraphs with a blank line.' }),
    defineField({ name: 'location', title: 'Location', type: 'localizedString', group: 'content', validation: (R) => R.required() }),
    defineField({
      name: 'category', title: 'Project category', type: 'string', group: 'content', validation: (R) => R.required(),
      options: { layout: 'radio', list: [{ title: 'Apartment', value: 'apartment' }, { title: 'Townhouse', value: 'townhouse' }, { title: 'Villa', value: 'villa' }, { title: 'Commercial', value: 'commercial' }, { title: 'Other', value: 'other' }] },
    }),
    defineField({ name: 'completionYear', title: 'Completion year', type: 'number', group: 'content', validation: (R) => R.required().integer().min(1990).max(2100) }),
    defineField({ name: 'area', title: 'Area (m²) — optional', type: 'number', group: 'content', validation: (R) => R.positive() }),

    defineField({ name: 'coverImage', title: 'Cover image', type: 'richImage', group: 'media', description: 'The hero of the project page and its tile in the portfolio.', validation: (R) => R.required() }),
    defineField({
      name: 'gallery', title: 'Image gallery', type: 'array', group: 'media',
      description: 'Drag to reorder. Drop several files at once to upload in bulk. Portrait, landscape and square all work.',
      of: [{ type: 'richImage' }], options: { layout: 'grid' },
    }),

    defineField({ name: 'designStyle', title: 'Design style', type: 'localizedString', group: 'details' }),
    defineField({ name: 'materials', title: 'Materials', type: 'localizedString', group: 'details' }),
    defineField({ name: 'colorPalette', title: 'Color palette', type: 'localizedString', group: 'details' }),
    defineField({ name: 'designChallenges', title: 'Design challenges', type: 'localizedText', group: 'details' }),
    defineField({ name: 'specialFeatures', title: 'Special features', type: 'localizedText', group: 'details' }),

    defineField({
      name: 'status', title: 'Publication status', type: 'string', group: 'publish', initialValue: 'published',
      description: 'Use the Publish button to save changes live. Set to "Hidden" to take a project off the website without deleting it.',
      options: { layout: 'radio', list: [{ title: 'Visible on website', value: 'published' }, { title: 'Hidden', value: 'unpublished' }] },
    }),
    defineField({ name: 'featured', title: 'Featured on homepage', type: 'boolean', group: 'publish', initialValue: false }),
    defineField({ name: 'order', title: 'Display order (1 = first)', type: 'number', group: 'publish', initialValue: 100 }),
    defineField({ name: 'seoTitle', title: 'SEO title', type: 'localizedString', group: 'publish', description: 'Optional. Defaults to the project title. ≤ 60 characters.' }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'localizedText', group: 'publish', description: '≤ 160 characters.' }),
  ],
  orderings: [
    { title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Year, newest', name: 'year', by: [{ field: 'completionYear', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title.en', media: 'coverImage', loc: 'location.en', year: 'completionYear', status: 'status', featured: 'featured' },
    prepare: ({ title, media, loc, year, status, featured }: any) => ({
      title: title || 'Untitled', media,
      subtitle: [loc, year, featured && '★ featured', status !== 'published' && 'HIDDEN'].filter(Boolean).join(' · '),
    }),
  },
});
