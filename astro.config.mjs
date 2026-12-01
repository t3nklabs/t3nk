// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://t3nk.com',
	integrations: [mdx(), sitemap()],
	// Allow tunneling the dev server (e.g. cloudflared quick tunnels).
	server: {
		host: '0.0.0.0',
		allowedHosts: ['.trycloudflare.com'],
	},
});
