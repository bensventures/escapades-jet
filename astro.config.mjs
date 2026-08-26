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
  build: {
    // Trailing-slash-free URLs, so /resultats stays clean when we append query params.
    format: 'file',
  },
  trailingSlash: 'never',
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
