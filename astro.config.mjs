import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lkrr1213.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => ['/', '/en/'].includes(new URL(page).pathname) })],
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
