<script lang="ts">
	import Scene from '#lib/Scene.svelte';
	import Sheet from '#lib/Sheet.svelte';
	import Stats from '#lib/Stats.svelte';
	import Walker from '#lib/Walker.svelte';
	import { loadFavorites, saveFavorites } from '#lib/favorites.ts';
	import { loadSpeed, saveSpeed, speeds } from '#lib/speed.ts';
	import { groups, readingMs, shuffle, trivia, whyLabels, type Trivia } from '#lib/trivia.ts';

	const deck = shuffle(trivia);
	let pos = $state(0);
	let elapsed = $state(0);
	// 動きを減らす設定の人には、自動で切り替えない
	let paused = $state(matchMedia('(prefers-reduced-motion: reduce)').matches);
	let sheet = $state<'detail' | 'list' | 'stats' | null>(null);

	let speed = $state(loadSpeed());
	let favorites = $state(loadFavorites());
	let saveFailed = $state(false);
	let query = $state('');

	const item = $derived(deck[pos]);
	const isFavorite = $derived(favorites.includes(item.id));
	const listGroups = $derived([
		{ key: 'favorites', name: 'お気に入り', items: favorites.flatMap((id) => trivia.find((t) => t.id === id) ?? []) },
		...groups
	]);
	const words = $derived(query.toLowerCase().split(/\s+/).filter(Boolean));
	const found = $derived(
		trivia.filter((t) => {
			const target = [t.title, t.text, t.why, t.source.title, t.source.authors, t.source.year].join(' ').toLowerCase();
			return words.every((w) => target.includes(w));
		})
	);
	const total = $derived(readingMs(item));
	const running = $derived(!paused && sheet === null);
	const percent = $derived(Math.min(100, (elapsed / total) * 100));

	$effect(() => {
		if (!running) return;
		let last = performance.now();
		let frame = requestAnimationFrame(function tick(now) {
			// 別のタブから戻ったとき、一気に進まないようにする
			elapsed += Math.min(Math.max(now - last, 0), 100) * speed;
			last = now;
			if (elapsed >= total) go(1);
			frame = requestAnimationFrame(tick);
		});
		return () => cancelAnimationFrame(frame);
	});

	function go(step: 1 | -1) {
		pos = (pos + step + deck.length) % deck.length;
		elapsed = 0;
	}

	function changeSpeed(step: 1 | -1) {
		speed = speeds[speeds.indexOf(speed) + step] ?? speed;
		saveSpeed(speed);
	}

	function toggleFavorite() {
		// 別のタブで付けた分を消さないよう、保存済みの内容を読み直してから変える
		const rest = (saveFailed ? favorites : loadFavorites()).filter((id) => id !== item.id);
		favorites = isFavorite ? rest : [item.id, ...rest];
		saveFailed = !saveFavorites(favorites);
	}

	function jump(id: string) {
		pos = deck.findIndex((t) => t.id === id);
		elapsed = 0;
		sheet = null;
	}

	function onkeydown(e: KeyboardEvent) {
		if (sheet || e.ctrlKey || e.metaKey || e.altKey) return;
		if (e.key === 'ArrowRight') go(1);
		else if (e.key === 'ArrowLeft') go(-1);
		else if (e.key === '+') changeSpeed(1);
		else if (e.key === '-') changeSpeed(-1);
		else if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) paused = !paused;
		else return;
		e.preventDefault();
	}
</script>

<svelte:head><title>AIトリビアのロード画面</title></svelte:head>
<svelte:window {onkeydown} />

{#snippet paper()}
	<a href={item.source.url} target="_blank" rel="noreferrer">{item.source.title}</a>
	<span class="by">{item.source.authors}, {item.source.year}</span>
{/snippet}

{#snippet titles(items: Trivia[])}
	<ul>
		{#each items as t (t.id)}
			<li>
				<button type="button" aria-current={t.id === item.id} onclick={() => jump(t.id)}>{t.title}</button>
			</li>
		{/each}
	</ul>
{/snippet}

<div class="screen">
	<header>
		<h1>AIトリビア</h1>
		<nav>
			<button type="button" onclick={() => (sheet = 'stats')}>資料の数</button>
			<button type="button" onclick={() => (sheet = 'list')}>一覧（{trivia.length}件）</button>
		</nav>
	</header>

	<main aria-live={paused ? 'polite' : 'off'}>
		{#key item.id}
			<article>
				<div class="heading">
					<h2>{item.title}</h2>
					<button
						type="button"
						class="bookmark"
						aria-label="お気に入り"
						aria-pressed={isFavorite}
						title={isFavorite ? 'お気に入りから外す' : 'お気に入りに保存'}
						onclick={toggleFavorite}
					>
						<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
							<path d="M6 3h12v18l-6-5-6 5z" />
						</svg>
					</button>
				</div>
				{#if saveFailed}<p class="failed" role="alert">このブラウザには保存できませんでした。</p>{/if}
				<p class="text">{item.text}</p>
				<div class="why">
					<h3>なぜ？<span>{whyLabels[item.whyLevel]}</span></h3>
					<p>{item.why}</p>
					<p class="source">出典：{@render paper()}</p>
				</div>
			</article>
		{/key}
	</main>

	<div class="scene">
		<Scene />
		<div class="walker" style:left="{percent}%" style:translate="{-percent}% 0">
			<Walker walking={running} />
		</div>
	</div>

	<footer>
		<div
			class="bar"
			role="progressbar"
			aria-label="次のトリビアまで"
			aria-valuemin="0"
			aria-valuemax="100"
			aria-valuenow={Math.round(percent)}
		>
			<div style:width="{percent}%"></div>
		</div>
		<div class="controls">
			<div>
				<button type="button" onclick={() => go(-1)}>前へ</button>
				<button type="button" onclick={() => (paused = !paused)}>{paused ? '再生' : '一時停止'}</button>
				<button type="button" onclick={() => (sheet = 'detail')}>詳しく</button>
			</div>
			<div class="speed" role="group" aria-label="切り替わる速さ">
				<button type="button" aria-label="遅くする" disabled={speed === speeds[0]} onclick={() => changeSpeed(-1)}>−</button>
				<output>速さ {speed}倍</output>
				<button type="button" aria-label="速くする" disabled={speed === speeds.at(-1)} onclick={() => changeSpeed(1)}>＋</button>
			</div>
			<button type="button" class="primary" onclick={() => go(1)}>次のトリビア</button>
		</div>
	</footer>
</div>

{#if sheet === 'detail'}
	<Sheet title={item.title} onclose={() => (sheet = null)}>
		<dl>
			<dt>トリビア</dt>
			<dd>{item.text}</dd>
			<dt>なぜ？（{whyLabels[item.whyLevel]}）</dt>
			<dd>{item.why}</dd>
			{#if item.tip}<dt>使いどころ</dt><dd>{item.tip}</dd>{/if}
			{#if item.note}<dt>補足</dt><dd>{item.note}</dd>{/if}
			<dt>出典</dt>
			<dd>{@render paper()}</dd>
		</dl>
	</Sheet>
{:else if sheet === 'stats'}
	<Sheet title="資料の数" onclose={() => (sheet = null)}><Stats /></Sheet>
{:else if sheet === 'list'}
	<Sheet title="トリビア一覧" onclose={() => (sheet = null)}>
		<label class="search">
			<span>探す</span>
			<input type="search" bind:value={query} placeholder="例：猫、会話、2025" />
		</label>
		{#if words.length}
			<p role="status">{found.length}件</p>
			{@render titles(found)}
		{:else}
			{#each listGroups as g (g.key)}
				<h3 class="group">{g.name}（{g.items.length}）</h3>
				{#if g.items.length === 0}<p>題名の横のしおりを押すと、ここに並びます。</p>{/if}
				{@render titles(g.items)}
			{/each}
		{/if}
	</Sheet>
{/if}

<style>
	.screen {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
		background: linear-gradient(var(--sky), var(--haze) 75%);
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px var(--gutter) 0;
	}
	h1 {
		font: 400 18px/1.3 'Dela Gothic One', sans-serif;
	}
	nav {
		display: flex;
		gap: 12px;
	}
	header button {
		padding: 0 4px;
		background: none;
		text-decoration: underline;
		text-underline-offset: 5px;
	}
	main {
		flex: 1 0 auto;
		display: grid;
		align-items: center;
		padding: 16px var(--gutter);
	}
	article {
		width: min(100%, 860px);
		margin-inline: auto;
		word-break: auto-phrase;
		animation: enter 0.35s ease-out;
	}
	.heading {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 8px;
	}
	.bookmark {
		flex: none;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-right: -8px;
		padding: 0;
		background: none;
		color: inherit;
	}
	.bookmark path {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linejoin: round;
	}
	.bookmark[aria-pressed='true'] path {
		fill: currentColor;
	}
	.failed {
		margin-top: 8px;
		font-weight: 700;
	}
	h2 {
		font: 400 clamp(32px, 6vw, 56px)/1.15 'Dela Gothic One', sans-serif;
	}
	.text {
		margin-top: 16px;
		font-size: clamp(19px, 2.7vw, 28px);
		font-weight: 700;
		line-height: 1.6;
	}
	.why {
		margin-top: 20px;
		font-size: clamp(16px, 1.8vw, 19px);
		/* 本文から一拍おいて出す。場所は先に確保されるので、画面は動かない */
		animation: fade 0.8s ease-out 1.2s backwards;
	}
	.why h3 {
		font: 400 1.15em/1.5 'Dela Gothic One', sans-serif;
	}
	.source {
		margin-top: 12px;
		font-size: 14px;
		line-height: 1.5;
	}
	.source a {
		color: inherit;
	}
	.by {
		display: inline-block;
		margin-left: 4px;
	}
	.why h3 span {
		margin-left: 12px;
		font: 700 14px 'Zen Maru Gothic', sans-serif;
	}
	.scene {
		position: relative;
		/* 余白を優先して使い、文章が長いときは縮む */
		flex: 100 0 110px;
		max-height: min(38dvh, 440px);
		overflow: hidden;
	}
	.walker {
		position: absolute;
		bottom: -2px;
		width: clamp(80px, 8vw, 104px);
	}
	footer {
		position: sticky;
		bottom: 0;
		background: var(--ink);
		color: #fff;
	}
	.bar {
		position: relative;
		height: 10px;
		background: #5a2c50;
	}
	.bar div {
		height: 100%;
		background: var(--mint);
	}
	.controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		padding: 14px var(--gutter) max(14px, env(safe-area-inset-bottom));
	}
	.controls > div {
		display: flex;
		gap: clamp(12px, 3vw, 28px);
	}
	.controls .speed {
		align-items: center;
		gap: 4px;
		margin-left: auto;
	}
	.speed output {
		min-width: 6em;
		text-align: center;
		white-space: nowrap;
	}
	.controls .speed button {
		width: 44px;
		font-size: 22px;
	}
	.speed button:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.controls button {
		flex: none;
		padding: 0;
		background: none;
		white-space: nowrap;
	}
	.controls .primary {
		min-width: 8.5em;
		padding: 0 16px;
		border-radius: 22px;
		background: var(--haze);
		color: var(--ink);
	}
	dt {
		margin-top: 16px;
		font-weight: 700;
		color: var(--teal);
	}
	dd {
		word-break: auto-phrase;
	}
	a {
		color: var(--teal);
		overflow-wrap: anywhere;
	}
	.search {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 8px;
		font-weight: 700;
	}
	.search input {
		flex: 1;
		min-width: 0;
		height: 44px;
		padding: 0 12px;
		border: 2px solid var(--ink);
		border-radius: 8px;
		background: #fff;
		color: inherit;
		font: inherit;
	}
	.group {
		margin-top: 16px;
		font-size: 16px;
		color: var(--teal);
	}
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr));
		column-gap: 16px;
		list-style: none;
	}
	li button {
		width: 100%;
		padding: 0;
		background: none;
		text-align: left;
	}
	li button:hover,
	li button[aria-current='true'] {
		text-decoration: underline;
		text-decoration-thickness: 3px;
		text-underline-offset: 5px;
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
	@media (max-width: 600px) {
		.scene {
			max-height: 30dvh;
		}
		.controls {
			flex-wrap: wrap;
			padding-top: 6px;
		}
		.controls .speed {
			order: -1;
			width: 100%;
			justify-content: center;
		}
	}
	@keyframes enter {
		from {
			opacity: 0;
			translate: 0 10px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		article,
		.why {
			animation: none;
		}
	}
</style>
