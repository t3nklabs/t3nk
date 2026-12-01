// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://t3nk.com',
	integrations: [mdx(), sitemap()],
	// The /work section folded into /posts (same slugs, PROJECTS tag). Keep the
	// old URLs alive as meta-refresh pages instead of 404s.
	redirects: {
		'/pitch': '/contact',
		'/work': '/posts/tag/projects',
		'/work/projects': '/posts/tag/projects',
		'/work/updates': '/posts',
		'/work/0xchat': '/posts/0xchat',
		'/work/debian': '/posts/debian',
		'/work/gupt': '/posts/gupt',
		'/work/nostrpress': '/posts/nostrpress',
		'/work/onionhop': '/posts/onionhop',
		'/work/openchamber': '/posts/openchamber',
		'/work/opencode': '/posts/opencode',
		'/work/originless': '/posts/originless',
		'/work/outline-apps': '/posts/outline-apps',
		'/work/yantra': '/posts/yantra',
		'/work/zeronote': '/posts/zeronote',
	},
	// Allow tunneling the dev server (e.g. cloudflared quick tunnels).
	server: {
		host: '0.0.0.0',
		allowedHosts: ['.trycloudflare.com'],
	},
});
