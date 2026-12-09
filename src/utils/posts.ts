import { type CollectionEntry, getCollection } from 'astro:content';
import { analyzeContent } from './readingTime';

export interface EnrichedPost {
	entry: CollectionEntry<'blog'>;
	chars: number;
	minutes: number;
	category: string;
	tags: string[];
}

export interface CategorySummary {
	name: string;
	count: number;
	percent: number;
	colorVar: string;
}

const CAT_COLORS = ['var(--cat-0)', 'var(--cat-1)', 'var(--cat-2)', 'var(--cat-3)', 'var(--cat-4)'];

/**
 * Fetch all blog posts sorted newest-first with derived character count and reading time.
 */
export async function getEnrichedPosts(): Promise<EnrichedPost[]> {
	const raw = await getCollection('blog');
	return raw
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
		.map((entry) => {
			const { chars, minutes } = analyzeContent(entry.body);
			return {
				entry,
				chars,
				minutes,
				category: entry.data.category || '随笔',
				tags: entry.data.tags || [],
			};
		});
}

/**
 * Summarize category counts and unique tags across all posts.
 */
export function summarizeBlog(posts: EnrichedPost[]) {
	const totalChars = posts.reduce((sum, p) => sum + p.chars, 0);
	const totalMinutes = posts.reduce((sum, p) => sum + p.minutes, 0);

	const catMap = new Map<string, number>();
	const tagMap = new Map<string, number>();

	for (const p of posts) {
		catMap.set(p.category, (catMap.get(p.category) || 0) + 1);
		for (const t of p.tags) {
			tagMap.set(t, (tagMap.get(t) || 0) + 1);
		}
	}

	const total = posts.length || 1;
	const categories: CategorySummary[] = [...catMap.entries()]
		.sort((a, b) => b[1] - a[1])
		.map(([name, count], idx) => ({
			name,
			count,
			percent: Math.round((count / total) * 1000) / 10,
			colorVar: CAT_COLORS[idx % CAT_COLORS.length],
		}));

	const tags = [...tagMap.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'));

	return {
		totalPosts: posts.length,
		totalChars,
		totalMinutes,
		totalTags: tagMap.size,
		categories,
		tags,
	};
}
