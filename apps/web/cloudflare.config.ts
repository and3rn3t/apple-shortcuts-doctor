// Deploy settings for the cf command (`cf deploy dist`, which uploads the built files as they are).
// There is no server code: Cloudflare serves the files, with the headers in public/_headers.
import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'shortcuts-doctor',
    compatibilityDate: '2026-10-01',
    // An address with no file gets index.html.
    assets: { notFoundHandling: 'single-page-application' },
    domains: ['shortcuts.andernet.dev'],
  },
});
