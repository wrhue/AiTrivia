import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// SPA: どのURLでもindex.htmlを返す。ページの事前生成はしない。
			adapter: adapter({ fallback: 'index.html' })
		})
	],
	server: { fs: { allow: ['data'] } }
});
