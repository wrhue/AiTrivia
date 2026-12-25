import data from '#data/trivia.json';

export type WhyLevel = 'supported' | 'hypothesis' | 'unknown';

export interface Trivia {
	id: string;
	star: boolean;
	title: string;
	text: string;
	why: string;
	whyLevel: WhyLevel;
	tip: string;
	note: string;
	source: { url: string; title: string; authors: string; year: number };
}

// 値の正しさは tools/build_trivia.py が点検している
export const trivia = data.items as Trivia[];
export const checkedAt = data.checkedAt;
/** 不採用も含めて、本文を取得して調べた論文の数 */
export const examined = (data as { examined?: number }).examined;

export const whyLabels: Record<WhyLevel, string> = {
	supported: '裏付けあり',
	hypothesis: '有力な説',
	unknown: '未解明'
};

export const groups = [
	{ key: 'A', name: 'すぐ使える' },
	{ key: 'B', name: 'AIの不思議' },
	{ key: 'C', name: '人とAI' }
].map((g) => ({ ...g, items: trivia.filter((t) => t.id.startsWith(g.key)) }));

export function shuffle<T>(list: readonly T[]): T[] {
	const a = [...list];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/** 本文と「なぜ」を読み終えて、次へ進むまでの時間（ミリ秒） */
export const readingMs = (t: Trivia) => 5000 + (t.text.length + t.why.length) * 110;
