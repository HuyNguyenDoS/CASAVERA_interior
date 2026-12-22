import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

// Make non-PUBLIC vars (RESEND_API_KEY …) visible to the dev-only contact endpoint.
for (const [k, v] of Object.entries(loadEnv('development', process.cwd(), ''))) process.env[k] ??= v;

const site = process.env.PUBLIC_SITE_URL || 'https://casavera.example';

/** Dev-only: serve /api/contact locally so the form works under `astro dev`. In production Vercel runs /api/contact.ts. */
function devContactApi() {
  return {
    name: 'casa-vera-dev-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        const { handleContact } = await server.ssrLoadModule('/src/server/contact-handler.ts');
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const request = new Request(`http://localhost${req.url}`, {
          method: req.method,
          headers: req.headers,
          body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks),
        });
        const out = await handleContact(request);
        res.statusCode = out.status;
        out.headers.forEach((v, k) => res.setHeader(k, v));
        res.end(await out.text());
      });
    },
  };
}

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  redirects: { '/': { status: 302, destination: '/vi/' } },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'vi', locales: { en: 'en', vi: 'vi' } },
    }),
  ],
  vite: { plugins: [tailwindcss(), devContactApi()] },
  image: { domains: ['cdn.sanity.io', 'images.unsplash.com'] },
});
