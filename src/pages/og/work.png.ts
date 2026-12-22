// Build-time OG image for /work: /og/work.png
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
	const items = await getCollection('work');
	const backed = items.filter((w) => w.data.grant).length;
	return pngResponse(await renderPng(card(items.length, backed)));
}

function card(total: number, backed: number): ReturnType<typeof canvas> {
	return canvas([
		topRow('t3nk.com/work'),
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
					{ fontWeight: 900, fontSize: 120, letterSpacing: '-0.04em', lineHeight: 1 },
					'WORK',
				),
				text(
					{
						fontFamily: 'JetBrains Mono',
						fontSize: 24,
						color: GRAY,
						lineHeight: 1.5,
						maxWidth: '940px',
					},
					'Software we built, projects we backed with grants, and open-source tools we contribute to.',
				),
			],
		),
		bottomRow(
			[tagPill('BUILT'), tagPill(`${backed} BACKED`), tagPill('OPEN SOURCE')],
			`${total} PROJECTS`,
		),
	]);
}

export {};
