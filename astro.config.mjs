import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://thiagohenriquesantos.github.io',
  base: '/',
  devToolbar: { enabled: false },
  integrations: [react()],
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: { theme: 'github-dark-default' },
  },
});
