// Build-time OG images for post feeds: /og/tag/<slug>.png
// One card per series/tag feed, mirroring /posts/tag/<slug> (src/pages/posts/[...slug].astro).
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import {
	bottomRow,
	canvas,
	el,
	pngResponse,
	renderPng,
	tagPill,
	text,
	titleSize,
	topRow,
	GRAY,
} from '../../../lib/og';
import { slugify } from '../../../lib/slug';

export const getStaticPaths = (async () => {
	const posts = await getCollection('posts');
	const feeds = [
		...new Set([
			...posts.map((post) => post.data.series),
			...posts.flatMap((post) => post.data.tags),
		]),
	];
	return feeds.map((tag) => ({
		params: { slug: slugify(tag) },
		props: {
			tag,
			count: posts.filter((post) => post.data.series === tag || post.data.tags.includes(tag)).length,
		},
	}));
}) satisfies GetStaticPaths;

function card(tag: string, count: number): ReturnType<typeof canvas> {
	return canvas([
		topRow('t3nk.com/posts'),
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
					{ fontWeight: 900, fontSize: titleSize(tag), letterSpacing: '-0.04em', lineHeight: 1 },
					tag.toUpperCase(),
				),
				text(
					{
						fontFamily: 'JetBrains Mono',
						fontSize: 24,
						color: GRAY,
						lineHeight: 1.5,
						maxWidth: '940px',
					},
					`${count} ${count === 1 ? 'post' : 'posts'} from T3NK's developers — advanced systems, optimization logs and shipping notes.`,
				),
			],
		),
		bottomRow([tagPill('POSTS')], `${count} ${count === 1 ? 'POST' : 'POSTS'}`),
	]);
}

export const GET: APIRoute = async ({ props }) => {
	const { tag, count } = props as { tag: string; count: number };
	return pngResponse(await renderPng(card(tag, count)));
};

export {};
