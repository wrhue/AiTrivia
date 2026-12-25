export const speeds = [0.5, 0.75, 1, 1.5, 2, 3];

const key = 'ai-trivia-speed';

/** 前回選んだ速さ。保存がない、または使えないときは1倍 */
export function loadSpeed(): number {
	try {
		const saved = Number(localStorage.getItem(key));
		return speeds.includes(saved) ? saved : 1;
	} catch {
		return 1;
	}
}

export function saveSpeed(speed: number) {
	try {
		localStorage.setItem(key, String(speed));
	} catch {
		// 保存できない環境でも、開いている間は変えられる
	}
}
