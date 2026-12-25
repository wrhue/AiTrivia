import license from '#data/LICENSE?raw';
import data from '#data/trivia.json';

/** MITの条件を満たすよう、許諾文も同じファイルに入れて保存する */
export function downloadData() {
	const file = {
		name: 'AIトリビア',
		license: 'MIT',
		licenseText: license,
		notice:
			'MITの対象はトリビアの文章とデータ構成。論文の題名・著者・年・URLはarXivのメタデータ（CC0 1.0）による。論文そのものの権利は、各権利者にある。Thank you to arXiv for use of its open access interoperability.',
		...data
	};
	const url = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: 'application/json' }));
	const a = document.createElement('a');
	a.href = url;
	a.download = `ai-trivia-${data.checkedAt}.json`;
	a.click();
	setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
