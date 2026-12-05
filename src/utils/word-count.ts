/**
 * 统计文章字数。
 *
 * 规则：
 *   · 一个汉字算 1 字
 *   · 一个西文单词（连续的字母/数字）算 1 字
 *   · 代码块、行内代码、图片地址、HTML 标签不算
 *   · 链接只算显示的文字
 *
 * 数字先按"词"算，不再逐位计数——`2026` 算 1 字，和中文博客的习惯一致。
 */

const CJK = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g;

export function wordCount(body: string): number {
	const text = body
		.replace(/```[\s\S]*?```/g, ' ') // 代码块
		.replace(/~~~[\s\S]*?~~~/g, ' ')
		.replace(/`[^`]*`/g, ' ') // 行内代码
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // 图片
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // 链接只留文字
		.replace(/<[^>]+>/g, ' ') // HTML 标签
		.replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, ' ') // 行首的 Markdown 记号
		.replace(/[|*_~`>#-]/g, ' '); // 剩下的强调符号

	const cjk = text.match(CJK)?.length ?? 0;
	const latin = text.replace(CJK, ' ').match(/[A-Za-z0-9]+/g)?.length ?? 0;

	return cjk + latin;
}
