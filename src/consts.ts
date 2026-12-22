// Global site constants + tiny URL helpers.
// Everything internal should build links through `url()` / `asset()` so the
// site keeps working under the GitHub Pages base path (repo deployed at
// https://t3nklabs.github.io/t3nk/).

export const SITE_TITLE = 'T3NK — Systems engineering & software optimization';
export const CONTACT_EMAIL = 'mail@t3nk.com';
export const SITE_DESCRIPTION =
	'T3NK is a small engineering team based in Kathua. We build custom software systems, speed up slow ones, and back early-stage teams with our own money and hands-on code.';

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Path inside the site ("" for home, "about", "contact"...). */
export const url = (path: string = '') => {
	if (path.startsWith('/')) return `${BASE}${path === '/' ? '' : path}`;
	return path ? `${BASE}/${path}` : `${BASE}/`;
};

/** Path inside /public ("" defaults: "/banner.png"). */
export const asset = (path: string) => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
