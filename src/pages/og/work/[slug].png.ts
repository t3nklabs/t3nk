// Build-time OG image per work item: /og/work/<slug>.png
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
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
} from '../../../lib/og';

export async function getStaticPaths() {
	const items = await getCollection('work');
	return items.map((item) => ({ params: { slug: item.id }, props: { item } }));
}

function card(item: CollectionEntry<'work'>): ReturnType<typeof canvas> {
	const d = item.data;
	const chips = [kindPill(d.role.toUpperCase()), tagPill(d.category.toUpperCase())];
	if (d.grant) chips.push(tagPill(d.grant.amount));
	return canvas([
		topRow(`t3nk.com/work/${item.id}`),
		el(
			'div',
			{
				display: 'flex',
				flex: '1',
				flexDirection: 'column',
				justifyContent: 'center',
				margin: '0 64px',
				gap: 32,
			},
			[
				text(
					{ fontWeight: 900, fontSize: 78, letterSpacing: '-0.03em', lineHeight: 1.05 },
					d.name,
				),
				text(
					{
						fontFamily: 'JetBrains Mono',
						fontSize: 22,
						color: GRAY,
						lineHeight: 1.5,
						maxWidth: '940px',
					},
					d.desc,
				),
			],
		),
		bottomRow(chips, d.date.getUTCFullYear().toString()),
	]);
}

export const GET: APIRoute = async ({ props }) =>
	pngResponse(await renderPng(card((props as { item: CollectionEntry<'work'> }).item)));
