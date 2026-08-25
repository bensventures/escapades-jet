// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://escapadesjetprive.fr',
  output: 'static',
  integrations: [
    sitemap({
      // /resultats is noindex — listing it in the sitemap would contradict that.
      filter: (page) => !page.includes('/resultats'),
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
