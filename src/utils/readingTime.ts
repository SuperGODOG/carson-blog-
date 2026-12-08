/**
 * Estimate reading time in minutes for mixed Chinese and English Markdown text.
 */
export function estimateReadingMinutes(markdown: string | undefined): number {
	if (!markdown) return 1;
	const plain = markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/[#>*`~_-]/g, ' ');

	const cjkChars = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
	const latinWords = (plain.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;

	const minutes = Math.ceil(cjkChars / 380 + latinWords / 200);
	return Math.max(1, minutes);
}
