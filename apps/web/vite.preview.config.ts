// Serves the built site on this computer as Cloudflare would, `_headers` included. `pnpm serve:built` uses it for the
// end-to-end tests. It is apart from vite.config.ts because this plugin would move the build out of dist/.
import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [cloudflare()] });
