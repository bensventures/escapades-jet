// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://escapadesjetprive.fr',
  output: 'static',
  integrations: [
    sitemap({
      // Keep the sitemap consistent with the pages' own robots meta: anything
      // marked noindex must not be advertised here.
      filter: (page) =>
        !['/resultats', '/mentions-legales', '/404'].some((chemin) => page.includes(chemin)),
    }),
  ],
  // Output format and trailing slash are left at Astro's defaults ('directory'
  // and 'ignore') on purpose. 'directory' emits /resultats/index.html, and
  // directory-index resolution works on every static host with no config;
  // 'file' emits /resultats.html, which only answers to a bare /resultats if
  // the host happens to try the .html extension — that is what made
  // /resultats?… 404. 'ignore' additionally accepts the URL with or without a
  // trailing slash. Vercel normalises the canonical form (see vercel.json).
  image: {
    // Destination photography is heavy; let Astro emit modern formats.
    responsiveStyles: true,
  },
  vite: {
    build: {
      // The whole site is a handful of pages — inline the small CSS rather than
      // paying for extra round trips.
      assetsInlineLimit: 2048,
    },
  },
});
