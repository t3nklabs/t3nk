import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
	const posts = await getCollection('posts');

	const items = [...posts]
		.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
		.map((post) => ({
			title: post.data.title,
			description: post.data.desc,
			link: `posts/${post.id}/`,
			pubDate: post.data.date,
			categories: ['POSTS', post.data.series, ...post.data.tags],
		}));

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items,
	});
}
