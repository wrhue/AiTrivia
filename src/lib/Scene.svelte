<!-- 背景の挿絵。フクロウ(B01)、読めない時計(B07)、猫と貯金(A08)が住んでいる -->
<!-- 高さに合わせて拡大し、丘は左右へ長く伸ばして、どの画面幅でも途切れないようにする -->
<svg viewBox="0 0 1200 420" aria-hidden="true">
	<defs>
		<linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stop-color="#e57860" /><stop offset="1" stop-color="#ec8f70" />
		</linearGradient>
		<linearGradient id="mid" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stop-color="#b8434f" /><stop offset="1" stop-color="#cc5a55" />
		</linearGradient>
	</defs>
	<circle cx="700" cy="215" r="150" fill="#ffe3c7" />
	<path d="M-2400 200Q-2000 300 -1500 220T-700 230T0 250Q130 170 270 225T560 215T860 235T1200 190T1900 220T2700 190T3600 230V420H-2400z" fill="url(#far)" />
	<path d="M-2400 280Q-1900 330 -1400 270T-600 290T0 310Q180 235 390 295T760 290T1200 270T2000 300T2800 270T3600 300V420H-2400z" fill="url(#mid)" />

	<!-- 時計塔 -->
	<path d="M806 390V150l44-46 44 46v240z" fill="#6b1f45" />
	<path d="M850 104l44 46v240h-26V150z" fill="#531538" />
	<circle cx="846" cy="186" r="30" fill="#ffe3c7" />
	<path d="M846 186l-17-10M846 186l6 21" stroke="#2a0f24" stroke-width="5" stroke-linecap="round" />
	<path d="M846 160v6M846 206v6M820 186h6M866 186h6" stroke="#6b1f45" stroke-width="3" />

	<path d="M-2400 340Q-1800 380 -1200 335T0 362Q260 305 560 345T1200 335T2200 345T3600 340V420H-2400z" fill="#6b1f45" />

	<!-- 木とフクロウ -->
	<path d="M322 420Q340 300 326 150Q322 90 296 40L330 60Q352 110 356 170Q410 166 470 140Q420 186 360 200Q356 320 382 420z" fill="#2a0f24" />
	<path d="M330 214Q290 200 246 206Q296 186 330 190z" fill="#2a0f24" />
	<g transform="translate(0 18)">
		<g fill="#8a2d4d">
			<ellipse cx="300" cy="42" rx="92" ry="44" /><ellipse cx="366" cy="26" rx="70" ry="40" />
		</g>
		<path d="M212 52Q250 96 330 84Q250 78 226 34z" fill="#6b1f45" />
	</g>
	<path d="M388 92l16 10h26l16-10v42a29 29 0 0 1-58 0z" fill="#146b6b" />
	<path d="M430 102l16-10v42a29 29 0 0 1-29 29q16-22 13-61z" fill="#0d5054" />
	<circle cx="405" cy="120" r="11" fill="#ffe3c7" /><circle cx="429" cy="120" r="11" fill="#ffe3c7" />
	<circle cx="407" cy="120" r="5" fill="#2a0f24" /><circle cx="427" cy="120" r="5" fill="#2a0f24" />
	<path d="M412 129h10l-5 9z" fill="#f39a7c" />
	<path d="M402 162v9M410 163v7M424 163v7M432 160v8" stroke="#ffd0a8" stroke-width="4" stroke-linecap="round" />

	<!-- 貯金の上で眠る猫 -->
	<g transform="translate(-10 -32)">
	<g fill="#6fd6c4" stroke="#146b6b" stroke-width="2.5">
		{#each [0, 1, 2, 3] as i}<rect x={582 + (i % 2) * 4} y={374 - i * 11} width="56" height="11" rx="5" />{/each}
		{#each [0, 1, 2] as i}<rect x={640 - (i % 2) * 3} y={374 - i * 11} width="56" height="11" rx="5" />{/each}
	</g>
	<path d="M592 341q2-32 40-32 44 0 50 30 20 4 22-8 10 20-20 21h-66q-26 2-26-11z" fill="#2a0f24" />
	<path d="M584 330l2-26 13 10h12l12-10 3 26q-4 16-21 16t-21-16z" fill="#2a0f24" />
	<path d="M593 326q5 5 9 0M609 326q5 5 9 0" stroke="#ffd0a8" stroke-width="2.5" fill="none" stroke-linecap="round" />
	</g>
</svg>

<style>
	svg {
		position: absolute;
		left: 50%;
		height: 100%;
		aspect-ratio: 1200 / 420;
		translate: -50% 0;
		overflow: visible;
	}
</style>
