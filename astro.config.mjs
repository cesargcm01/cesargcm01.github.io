import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cesargcm01.github.io',
  integrations: [mdx()],
});
