import { fileURLToPath } from 'node:url';
import { vitePreprocess } from '@astrojs/svelte';

// Every SCSS file and <style lang="scss"> block gets the breakpoint mixins (`@include media(...)`).
// Shared with astro.config.mjs so Astro builds and svelte-check compile styles the same way.
export const scssOptions = {
	additionalData: `@import "${fileURLToPath(new URL('./src/lib/styles/viewport.scss', import.meta.url))}";`
};

/** @type {import('@sveltejs/vite-plugin-svelte').SvelteConfig} */
const config = {
	preprocess: vitePreprocess({
		style: { css: { preprocessorOptions: { scss: scssOptions } } }
	})
};

export default config;
