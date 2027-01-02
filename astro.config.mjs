import { defineConfig } from 'astro/config';
import remarkAside from './src/plugins/remark-aside.mjs';

// For a repo named <username>.github.io, the site lives at the root.
export default defineConfig({
  site: 'https://BTharunKumar1919.github.io',
  markdown: { remarkPlugins: [remarkAside] },
});
