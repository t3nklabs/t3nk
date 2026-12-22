// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://t3nk.com',
	integrations: [mdx(), sitemap()],
	// The team grid lives on /about now; keep old /team links landing on it.
	// Individual profiles stay at /team/<person>. Projects moved to /work.
	redirects: {
		'/team': '/about#team',
		'/posts/tag/projects': '/work',
		'/posts/tag/grants': '/work',
		'/posts/gupt-grant': '/work/gupt',
		'/posts/rabta-relay-grant': '/work/rabta-relay',
		'/posts/yantr-grant': '/work/yantra',
		'/posts/0xchat': '/work/0xchat',
		'/posts/debian': '/work/debian',
		'/posts/gupt': '/work/gupt',
		'/posts/nostrpress': '/work/nostrpress',
		'/posts/onionhop': '/work/onionhop',
		'/posts/openchamber': '/work/openchamber',
		'/posts/opencode': '/work/opencode',
		'/posts/originless': '/work/originless',
		'/posts/outline-apps': '/work/outline-apps',
		'/posts/rabta-relay': '/work/rabta-relay',
		'/posts/yantra': '/work/yantra',
		'/posts/zeronote': '/work/zeronote',
	},
	// Allow tunneling the dev server (e.g. cloudflared quick tunnels).
	server: {
		host: '0.0.0.0',
		allowedHosts: ['.trycloudflare.com'],
	},
});
