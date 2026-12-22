import type { StructureResolver } from 'sanity/structure';
import { CogIcon, HomeIcon, ImagesIcon, ThListIcon } from '@sanity/icons';
import { Preview } from './components/Preview';

export const SINGLETONS = ['siteSettings', 'homepage'];
const single = (S: any, id: string, title: string, icon: any) =>
  S.listItem().title(title).icon(icon).id(id).child(S.document().schemaType(id).documentId(id).title(title));

export const structure: StructureResolver = (S) =>
  S.list().title('CASA VERA').items([
    S.listItem().title('Projects').icon(ImagesIcon).child(
      S.list().title('Projects').items([
        S.listItem().title('All projects (drag to set order)').child(S.documentTypeList('project').title('Projects').defaultOrdering([{ field: 'order', direction: 'asc' }])),
        S.listItem().title('Featured').child(S.documentTypeList('project').title('Featured').filter('_type=="project" && featured==true')),
        S.listItem().title('Unpublished (hidden from site)').child(S.documentTypeList('project').title('Hidden').filter('_type=="project" && status!="published"')),
      ]),
    ),
    S.documentTypeListItem('service').title('Services').icon(ThListIcon),
    S.divider(),
    single(S, 'homepage', 'Homepage', HomeIcon),
    single(S, 'siteSettings', 'Site Settings', CogIcon),
  ]);

/** Adds a "Preview" tab to project documents (see components/Preview.tsx). */
export const projectViews = (S: any) => [S.view.form(), S.view.component(Preview).title('Preview')];

export const defaultDocumentNode = (S: any, { schemaType }: { schemaType: string }) =>
  schemaType === 'project' ? S.document().views(projectViews(S)) : S.document().views([S.view.form()]);
