<script lang="ts">
	let { walking }: { walking: boolean } = $props();
</script>

<!-- 5本脚の動物(B08) -->
<svg viewBox="0 0 120 84" class={{ walking }} aria-hidden="true">
	<path class="tail" d="M20 36Q2 30 6 10" fill="none" stroke="#ffe3c7" stroke-width="8" stroke-linecap="round" />
	{#each [26, 39, 52, 65, 78] as x, i}
		<rect class={["leg", i % 2 && "odd"]} {x} y="46" width="8" height="36" rx="4" fill={i % 2 ? '#e9b993' : '#ffe3c7'} />
	{/each}
	<rect x="16" y="26" width="76" height="32" rx="16" fill="#ffe3c7" />
	<path d="M24 52h60q-8 6-20 6H32q-6 0-8-6z" fill="#e9b993" />
	<path d="M76 40V16l9 7h12l7-8 2 12q12 3 12 10 0 8-13 8H92z" fill="#ffe3c7" />
	<circle cx="97" cy="30" r="2.8" fill="#2a0f24" /><circle cx="115" cy="34" r="3" fill="#2a0f24" />
	<path d="M76 42h18v7H76z" fill="#146b6b" />
</svg>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.leg {
		transform-box: fill-box;
		transform-origin: 50% 0;
		animation: step 0.7s ease-in-out infinite alternate paused;
	}
	.leg.odd {
		animation-direction: alternate-reverse;
	}
	.walking .leg {
		animation-play-state: running;
	}
	@keyframes step {
		from { transform: rotate(9deg); }
		to { transform: rotate(-9deg); }
	}
	@media (prefers-reduced-motion: reduce) {
		.leg { animation: none; }
	}
</style>
