// Build-time OG image for the landing page: /og/home.png
// The contact section as a share card: two-tone "HARD SOFTWARE? TALK TO US."
// headline over the pitch lines. Pages pass it explicitly from index.astro.
import type { APIRoute } from 'astro';
import {
	bottomRow,
	canvas,
	el,
	kindPill,
	pngResponse,
	renderPng,
	tagPill,
	text,
	topRow,
	GRAY,
} from '../../lib/og';

/** One pitch stat: big numeric value + small mono label. */
function stat(value: string, label: string): ReturnType<typeof text> {
	return el('div', { display: 'flex', flexDirection: 'column', gap: 8 }, [
		text({ fontWeight: 900, fontSize: 72, letterSpacing: '-0.03em', lineHeight: 1 }, value),
		text(
			{ fontFamily: 'JetBrains Mono', fontSize: 16, color: GRAY, letterSpacing: '0.1em' },
			label.toUpperCase(),
		),
	]);
}

function card(): ReturnType<typeof canvas> {
	return canvas([
		topRow('t3nk.com'),
		el(
			'div',
			{
				display: 'flex',
				flex: '1',
				flexDirection: 'column',
				justifyContent: 'center',
				margin: '0 64px',
				gap: 44,
			},
			[
				// Deer-style two-tone headline: ink first line, gray second line.
				el('div', { display: 'flex', flexDirection: 'column', gap: 4 }, [
					text(
						{ fontWeight: 900, fontSize: 92, letterSpacing: '-0.04em', lineHeight: 1 },
						'HARD SOFTWARE?',
					),
					text(
						{
							fontWeight: 900,
							fontSize: 92,
							letterSpacing: '-0.04em',
							lineHeight: 1,
							color: GRAY,
						},
						'TALK TO US.',
					),
				]),
				el('div', { display: 'flex', flexDirection: 'column', gap: 18 }, [
					text({ fontFamily: 'JetBrains Mono', fontSize: 22, letterSpacing: '0.06em' }, 'EXPERT SOFTWARE DEVELOPERS'),
					text(
						{ fontFamily: 'JetBrains Mono', fontSize: 22, color: GRAY, letterSpacing: '0.06em' },
						'ADVANCED SYSTEMS. OPTIMIZED TO THE EXTREME.',
					),
				]),
			],
		),
		bottomRow([kindPill('PITCH US'), tagPill('ADVANCED SYSTEMS')], 'MAIL@T3NK.COM'),
	]);
}

export const GET: APIRoute = async () => pngResponse(await renderPng(card()));
