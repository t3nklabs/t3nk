import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// POSTS — the writing feed (the thing that isn't called a blog).
// One markdown file per post, newest first by date. `series` is the one bucket
// the tab bar filters by; `tags` are free-form topics shown as chips.
const posts = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
	schema: z.object({
		title: z.string(),
		desc: z.string(),
		date: z.coerce.date(),
		series: z.string(),
		tags: z.array(z.string()).default([]),
	}),
});

// TEAM — one markdown file per person. The body is their personal-page bio;
// `desc` is the short card copy shown on /about; `hobbies` are emoji+title
// chips shown off the clock on the profile page.
const team = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
	schema: z.object({
		name: z.string(),
		role: z.string(),
		desc: z.string(),
		photo: z.string().optional(), // path under /team/ (public dir), e.g. "/team/kevin-sterling.png"; omit until a photo exists — UI shows an initials fallback
		links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
		order: z.number().optional(),
		hobbies: z.array(z.object({ emoji: z.string(), title: z.string() })).default([]),
	}),
});

// WORK — shipped software, open-source contributions, and backed projects.
// Separate from /posts with structured project metadata (role, status,
// category, stack, platforms, links, grant details).
const work = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
	schema: z.object({
		name: z.string(),
		title: z.string(),
		desc: z.string(),
		date: z.coerce.date(),
		role: z.enum(['Built', 'Backed', 'Contributor']),
		status: z.enum(['Active', 'Maintained', 'Archived']).default('Active'),
		category: z.enum(['Privacy', 'Self-hosting', 'Tools', 'Web3', 'Open source']),
		stack: z.array(z.string()).default([]),
		platforms: z.array(z.string()).default([]),
		repo: z.string().url().optional(),
		website: z.string().url().optional(),
		icon: z.string().optional(),
		grant: z
			.object({
				amount: z.string(),
				date: z.string(),
				post: z.string().optional(),
			})
			.optional(),
		relatedPosts: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
	}),
});

export const collections = { posts, team, work };
