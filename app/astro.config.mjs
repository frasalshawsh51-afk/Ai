// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

// Static site: `npm run build` writes plain files to dist/ (no server runtime).
// See ../ARCHITECTURE.md for the decision record.
export default defineConfig({
  output: 'static',
  // Every page is a folder with index.html, so any static host serves /learn/x/.
  build: { format: 'directory' },
  trailingSlash: 'always',
  // `site` stays unset while the project is private. Set it at publication time
  // (it enables absolute canonical URLs and a sitemap).
  integrations: [react(), mdx()],
  devToolbar: { enabled: false },
});
