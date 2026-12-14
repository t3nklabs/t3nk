// Global site constants + tiny URL helpers.
// Everything internal should build links through `url()` / `asset()` so the
// site keeps working under the GitHub Pages base path (repo deployed at
// https://t3nklabs.github.io/t3nk/).

export const SITE_TITLE = 'T3NK — Advanced Systems. Optimized to the Extreme.';
export const CONTACT_EMAIL = 'mail@t3nk.com';
export const SITE_DESCRIPTION =
	'T3NK is a team of expert software developers. We build advanced, unique, highly efficient systems and optimize software to the extreme. We also fund early-stage software and help funded teams build, fix bugs, and ship.';

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Path inside the site ("" for home, "about", "contact"...). */
export const url = (path: string = '') => {
	if (path.startsWith('/')) return `${BASE}${path === '/' ? '' : path}`;
	return path ? `${BASE}/${path}` : `${BASE}/`;
};

/** Path inside /public ("" defaults: "/banner.png"). */
export const asset = (path: string) => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
