import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set to true once frankoa.li is connected in GitHub Pages and Namecheap.
const CUSTOM_DOMAIN = false;

export default defineConfig({
  site: CUSTOM_DOMAIN ? 'https://frankoa.li' : 'https://yungpeng.github.io',
  base: CUSTOM_DOMAIN ? '/' : '/frankoa.li',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
