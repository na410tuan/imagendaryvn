import { defineConfig } from 'astro/config';

// TODO: set `site` to the real domain once it is pointed at the hosting.
export default defineConfig({
  site: 'https://imagendary.vn',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
