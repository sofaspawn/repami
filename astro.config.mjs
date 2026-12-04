import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.PAGES_SITE_URL || 'https://sofaspawn.github.io',
  base: process.env.PAGES_BASE_PATH || '/',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
