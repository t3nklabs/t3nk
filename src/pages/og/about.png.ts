// Build-time OG image for /about: /og/about.png
// ABOUT T3NK + the company one-liner; builders count as meta.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
	bottomRow,
	canvas,
	el,
	pngResponse,
	renderPng,
	tagPill,
	text,
	topRow,
	GRAY,
} from '../../lib/og';

export async function GET(): Promise<Response> {
	const total = (await getCollection('team')).length;
	return pngResponse(await renderPng(card(total)));
}

function card(total: number): ReturnType<typeof canvas> {
	return canvas([
		topRow('t3nk.com/about'),
		el(
			'div',
			{
				display: 'flex',
				flex: '1',
				flexDirection: 'column',
				justifyContent: 'center',
				margin: '0 64px',
				gap: 40,
			},
			[
				text(
					{ fontWeight: 900, fontSize: 110, letterSpacing: '-0.04em', lineHeight: 1 },
					'ABOUT T3NK',
				),
				text(
					{
						fontFamily: 'JetBrains Mono',
						fontSize: 24,
						color: GRAY,
						lineHeight: 1.5,
						maxWidth: '940px',
					},
					'Expert software developers since 2013. Advanced systems, optimized to the extreme.',
				),
			],
		),
		bottomRow([tagPill('THE BUILDERS')], `${total} ${total === 1 ? 'PERSON' : 'PEOPLE'} · SINCE 2013`),
	]);
}

export {};
