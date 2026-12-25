<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, onclose, children }: { title: string; onclose: () => void; children: Snippet } = $props();

	// 片付けでclose()は呼ばない。遅れて届くcloseイベントが、次に開いたパネルまで閉じてしまうため
	function open(node: HTMLDialogElement) {
		node.showModal();
	}
</script>

<dialog
	{@attach open}
	aria-labelledby="sheet-title"
	{onclose}
	onclick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
>
	<div class="inner">
		<header>
			<h2 id="sheet-title">{title}</h2>
			<button type="button" onclick={(e) => e.currentTarget.closest('dialog')?.close()}>閉じる</button>
		</header>
		{@render children()}
	</div>
</dialog>

<style>
	dialog {
		width: min(680px, 100%);
		max-width: none;
		max-height: 85dvh;
		margin: auto auto 0;
		padding: 0;
		border: 0;
		border-radius: 20px 20px 0 0;
		background: #fff;
		color: var(--ink);
		overflow-y: auto;
		overscroll-behavior: contain;
	}
	dialog::backdrop {
		background: rgb(42 15 36 / 0.6);
	}
	.inner {
		padding: 0 clamp(16px, 5vw, 36px) 32px;
	}
	header {
		position: sticky;
		top: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding-block: 18px 12px;
		background: #fff;
	}
	h2 {
		font: 400 24px/1.3 'Dela Gothic One', sans-serif;
	}
	button {
		flex: none;
		padding: 0 18px;
		border-radius: 22px;
		background: var(--ink);
		color: #fff;
	}
</style>
