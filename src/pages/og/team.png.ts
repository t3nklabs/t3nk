// Build-time OG image for /team: /og/team.png
// THE TEAM + the section one-liner; live member count as meta.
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
		topRow('t3nk.com/team'),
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
					'THE TEAM',
				),
				text(
					{
						fontFamily: 'JetBrains Mono',
						fontSize: 24,
						color: GRAY,
						lineHeight: 1.5,
						maxWidth: '940px',
					},
					'The engineers and operators behind T3NK. We work inside the companies we back.',
				),
			],
		),
		bottomRow([tagPill('THE BUILDERS')], `${total} ${total === 1 ? 'PERSON' : 'PEOPLE'}`),
	]);
}

export {};
