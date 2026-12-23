import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://botchan.tech',
  integrations: [sitemap()],
  // Without a target the build writes (aspect-ratio<=9/10), which iPhones before iOS 16.4 ignore: they would get the desktop layout
  vite: { build: { cssTarget: ['safari14', 'chrome87', 'firefox78'] } },
});
