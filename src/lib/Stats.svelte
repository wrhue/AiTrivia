<script lang="ts">
	import { downloadData } from '#lib/download.ts';
	import { checkedAt, examined, groups, trivia, whyLabels, type WhyLevel } from '#lib/trivia.ts';

	const years = trivia.map((t) => t.source.year);
	const first = Math.min(...years);
	const last = Math.max(...years);
	const papers = new Set(trivia.map((t) => t.source.url)).size;
	const levels = Object.keys(whyLabels) as WhyLevel[];

	const charts = [
		{
			name: '分野',
			rows: groups.map((g) => ({ label: g.name, count: g.items.length }))
		},
		{
			name: '「なぜ？」の確かさ',
			rows: levels.map((l) => ({ label: whyLabels[l], count: trivia.filter((t) => t.whyLevel === l).length }))
		},
		{
			name: '論文の発表年',
			rows: Array.from({ length: last - first + 1 }, (_, i) => ({
				label: `${last - i}年`,
				count: years.filter((y) => y === last - i).length
			})).filter((r) => r.count > 0)
		}
	].map((c) => ({ ...c, max: Math.max(...c.rows.map((r) => r.count)) }));
</script>

<dl class="totals">
	<div><dt>トリビア</dt><dd>{trivia.length}<small>件</small></dd></div>
	<div><dt>出典の論文</dt><dd>{papers}<small>本</small></dd></div>
	{#if examined}<div><dt>本文を取り寄せた論文</dt><dd>{examined}<small>本</small></dd></div>{/if}
</dl>

{#each charts as c (c.name)}
	<table>
		<caption>{c.name}</caption>
		<tbody>
			{#each c.rows as r (r.label)}
				<tr>
					<th scope="row">{r.label}</th>
					<td class="plot"><div style:width="{(r.count / c.max) * 100}%"></div></td>
					<td class="count">{r.count}件</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/each}
<div class="download">
	<button type="button" onclick={downloadData}>生データをダウンロード（JSON）</button>
	<p>MITライセンス。自由に使えます。論文そのものは含みません。</p>
</div>
<p class="date">最終確認日：{checkedAt}。発表年はarXivでの初公開年。</p>

<style>
	.totals {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 36px;
		margin-top: 8px;
	}
	dt {
		font-weight: 700;
		color: var(--teal);
	}
	dd {
		font: 400 44px/1.2 'Dela Gothic One', sans-serif;
	}
	small {
		margin-left: 4px;
		font-size: 18px;
	}
	table {
		width: 100%;
		margin-top: 24px;
		border-spacing: 0;
	}
	caption {
		padding-bottom: 4px;
		font-weight: 700;
		text-align: left;
		color: var(--teal);
	}
	th {
		width: 7.5em;
		font-weight: 500;
		text-align: left;
		white-space: nowrap;
	}
	.plot div {
		height: 14px;
		min-width: 3px;
		border-radius: 0 4px 4px 0;
		background: var(--teal);
	}
	.count {
		width: 4.5em;
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	.download {
		margin-top: 28px;
	}
	.download button {
		padding: 0 20px;
		border-radius: 22px;
		background: var(--ink);
		color: #fff;
	}
	.download p {
		margin-top: 8px;
		font-size: 14px;
	}
	.date {
		margin-top: 20px;
		font-size: 14px;
	}
</style>
