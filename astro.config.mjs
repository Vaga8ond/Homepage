import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vagab0nd.site',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
