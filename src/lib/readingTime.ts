// Reading-time estimate for a post, from its raw markdown body.
// ~200 words per minute (average adult silent reading), minimum 1 minute.
export function readingMinutes(body: string | undefined | null): number {
	if (!body) return 1;
	const words = body
		.replace(/```[\s\S]*?```/g, ' ') // code blocks: count as one breath, roughly
		.replace(/[#>*`_[\]()!|-]/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}

export const readingLabel = (mins: number) => `${mins} min read`;
