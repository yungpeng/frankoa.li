import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// true: https://frankoa.li. false: https://yungpeng.github.io/frankoa.li
const CUSTOM_DOMAIN = true;

export default defineConfig({
  site: CUSTOM_DOMAIN ? 'https://frankoa.li' : 'https://yungpeng.github.io',
  base: CUSTOM_DOMAIN ? '/' : '/frankoa.li',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
