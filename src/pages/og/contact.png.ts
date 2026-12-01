// Build-time OG image for /contact: /og/contact.png
import type { APIRoute } from 'astro';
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

function card(): ReturnType<typeof canvas> {
	return canvas([
		topRow('t3nk.com/contact'),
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
					'CONTACT',
				),
				text(
					{
						fontFamily: 'JetBrains Mono',
						fontSize: 24,
						color: GRAY,
						lineHeight: 1.5,
						maxWidth: '940px',
					},
					'Two inboxes. No forms, no portals. Pitch at vc@t3nk.com, everything else at in@t3nk.com.',
				),
			],
		),
		bottomRow([tagPill('REPLIES IN DAYS')], 'IN@T3NK.COM'),
	]);
}

export const GET: APIRoute = async () => pngResponse(await renderPng(card()));

export {};
