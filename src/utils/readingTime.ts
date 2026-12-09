export interface ContentStats {
	chars: number;
	minutes: number;
}

/**
 * Count readable CJK characters and Latin words from Markdown content,
 * and estimate reading time in minutes.
 */
export function analyzeContent(markdown: string | undefined): ContentStats {
	if (!markdown) return { chars: 0, minutes: 1 };
	const plain = markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/[#>*`~_-]/g, ' ');

	const cjkChars = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
	const latinWords = (
		plain.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[A-Za-z0-9_]+/g) || []
	).length;

	const chars = cjkChars + latinWords;
	const minutes = Math.max(1, Math.ceil(cjkChars / 380 + latinWords / 200));
	return { chars, minutes };
}

/**
 * Format total character/word count concisely for Chinese ledger KPIs.
 */
export function formatCharCount(total: number): { value: string; unit: string } {
	if (total >= 10000) {
		return { value: (total / 10000).toFixed(1), unit: '万字' };
	}
	return { value: total.toLocaleString('en-US'), unit: '字' };
}
