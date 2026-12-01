// Shared slug helper for tag feeds (TOOL -> tool, AI/ML -> ai-ml).

export const slugify = (tag: string): string =>
	tag
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
