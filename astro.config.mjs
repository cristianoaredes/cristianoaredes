import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aredes.me',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
