import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';
import { structure, defaultDocumentNode, SINGLETONS } from './structure';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'missing-project-id';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

export default defineConfig({
  name: 'casa-vera',
  title: 'CASA VERA — Studio CMS',
  projectId,
  dataset,
  // Authentication is handled by Sanity: only users invited to the project (Manage → Members) can sign in.
  plugins: [structureTool({ structure, defaultDocumentNode }), visionTool({ defaultApiVersion: '2025-01-01' })],
  schema: {
    types: schemaTypes,
    // Singletons (Homepage, Site Settings) cannot be created twice or deleted.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (input, { schemaType }) => (SINGLETONS.includes(schemaType) ? input.filter(({ action }) => action && !['unpublish', 'delete', 'duplicate'].includes(action)) : input),
    newDocumentOptions: (prev, { creationContext }) => (creationContext.type === 'global' ? prev.filter((t) => !SINGLETONS.includes(t.templateId)) : prev),
  },
});
