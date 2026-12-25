import { trivia } from '#lib/trivia.ts';

const key = 'ai-trivia-favorites';

/** 保存したお気に入りのID。新しく付けたものが先頭 */
export function loadFavorites(): string[] {
	try {
		const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
		// 削除されたトリビアや、壊れた値は読み飛ばす
		return Array.isArray(saved) ? [...new Set(saved)].filter((id) => trivia.some((t) => t.id === id)) : [];
	} catch {
		return [];
	}
}

/** 保存できたかどうかを返す */
export function saveFavorites(ids: string[]): boolean {
	try {
		localStorage.setItem(key, JSON.stringify(ids));
		return true;
	} catch {
		return false;
	}
}
