// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://desertcrownroofing.com',
  trailingSlash: 'always',
  // Keep in sync with pages that pass `noindex` to Base (no real content yet).
  integrations: [preact({ compat: true }), sitemap({ filter: (page) => !['/reviews/', '/projects/'].some((p) => page.endsWith(p)) })],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'always' },
  redirects: { '/areas/': '/service-areas/' },
});
