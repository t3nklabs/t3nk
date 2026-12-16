// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://t3nk.com',
	integrations: [mdx(), sitemap()],
	// The team grid lives on /about now; keep old /team links landing on it.
	// Individual profiles stay at /team/<person>.
	redirects: {
		'/team': '/about#team',
	},
	// Allow tunneling the dev server (e.g. cloudflared quick tunnels).
	server: {
		host: '0.0.0.0',
		allowedHosts: ['.trycloudflare.com'],
	},
});
