import { defineType, defineField } from 'sanity';

const make = (name: string, title: string, inner: 'string' | 'text', rows?: number) =>
  defineType({
    name, title, type: 'object',
    fieldsets: [{ name: 'vi', title: 'Tiếng Việt', options: { collapsible: true, collapsed: false } }],
    fields: [
      defineField({ name: 'en', title: 'English', type: inner, ...(rows ? { rows } : {}) }),
      defineField({ name: 'vi', title: 'Tiếng Việt', type: inner, ...(rows ? { rows } : {}) }),
    ],
  });

export const localizedString = make('localizedString', 'Localized text', 'string');
export const localizedText = make('localizedText', 'Localized long text', 'text', 5);
