// Post-build audit of dist/: internal links, in-page anchors, OG images,
// image alts, and per-page invariants (title, meta description, lang, one
// h1). Deterministic and dependency-free — no browser needed in CI.
// Run after `npm run build`; exits non-zero and lists every problem found.
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE_ORIGIN = 'https://t3nk.com';

const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

async function htmlFiles(dir) {
	const out = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
		else if (entry.name.endsWith('.html')) out.push(full);
	}
	return out;
}

const unescape = (s) => s.replace(/&amp;/g, '&');

function safeDecode(s) {
	try {
		return decodeURIComponent(s);
	} catch {
		return s;
	}
}

/* Resolve an internal URL path to a file inside dist, or null. */
function resolveFile(urlPath) {
	const clean = safeDecode(urlPath).replace(/^\/+/, '');
	if (clean === '' || clean === '/') return path.join(dist, 'index.html');
	const direct = path.join(dist, clean);
	const trimmed = direct.replace(/\/+$/, '');
	// Extensionless routes resolve directory-style (/posts → posts/index.html)
	// or flat-file style (/404 → 404.html).
	const lastSegment = clean.replace(/\/+$/, '').split('/').pop() ?? '';
	if (!lastSegment.includes('.')) {
		for (const candidate of [path.join(trimmed, 'index.html'), `${trimmed}.html`]) {
			if (existsSync(candidate)) return candidate;
		}
	}
	return existsSync(direct) ? direct : null;
}

const files = await htmlFiles(dist);
const idsByRel = new Map();
const docs = new Map();

for (const file of files) {
	const rel = path.relative(dist, file).split(path.sep).join('/');
	const html = await readFile(file, 'utf8');
	docs.set(rel, html);
	idsByRel.set(rel, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));

	// Astro redirect stubs (meta refresh, e.g. /team → /about#team) are not
	// documents: no lang, description, or <h1> to audit.
	const isRedirect = /http-equiv="refresh"/i.test(html);
	if (!isRedirect) {
		const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
		if (!title) fail(rel, 'missing or empty <title>');

		const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
		if (!description) fail(rel, 'missing meta description');

		if (!/<html[^>]*\blang="/.test(html)) fail(rel, 'missing lang attribute on <html>');

		const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
		if (h1Count !== 1) fail(rel, `expected exactly one <h1>, found ${h1Count}`);
	}

	for (const img of html.matchAll(/<img\b[^>]*>/g)) {
		if (!/\balt\s*=/.test(img[0])) fail(rel, `img without alt attribute: ${img[0].slice(0, 120)}`);
	}
}

function checkRef(fromRel, rawRef, kind) {
	const ref = unescape(rawRef).trim();
	if (!ref || ref === '#') return;
	if (/^(mailto|tel|data|javascript):/i.test(ref)) return;
	if (/^(https?:)?\/\//i.test(ref) && !ref.startsWith(`${SITE_ORIGIN}/`) && ref !== SITE_ORIGIN) return;

	const internal = ref.startsWith(SITE_ORIGIN) ? ref.slice(SITE_ORIGIN.length) : ref;
	const [urlPath, fragment] = internal.split('#');
	const targetFile = urlPath === '' ? path.join(dist, fromRel) : resolveFile(urlPath);
	if (!targetFile || !existsSync(targetFile)) {
		fail(fromRel, `${kind} points to missing file: ${rawRef}`);
		return;
	}
	if (fragment) {
		const targetRel = path.relative(dist, targetFile).split(path.sep).join('/');
		const ids = idsByRel.get(targetRel);
		if (ids && !ids.has(safeDecode(fragment))) {
			fail(fromRel, `${kind} anchor #${fragment} not found in ${targetRel}`);
		}
	}
}

for (const [rel, html] of docs) {
	for (const m of html.matchAll(/\bhref="([^"]+)"/g)) checkRef(rel, m[1], 'href');
	for (const m of html.matchAll(/\bsrc="([^"]+)"/g)) checkRef(rel, m[1], 'src');
	for (const m of html.matchAll(/<meta[^>]*(?:property|name)="(?:og:image|twitter:image)"[^>]*\bcontent="([^"]+)"/g)) {
		checkRef(rel, m[1], 'og:image');
	}
}

if (errors.length > 0) {
	console.error(`check-links: ${errors.length} problem(s) in dist/:\n`);
	for (const e of errors) console.error(`  ${e}`);
	process.exit(1);
}
console.log(`check-links: OK — ${files.length} pages, all internal links, anchors, OG images and alts resolve.`);
