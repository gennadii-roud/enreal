import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import { scssOptions } from './svelte.config.js';
import responsiveImages from './integrations/responsiveImages.mjs';

const site = (process.env.PUBLIC_ORIGIN || 'https://enreal.studio').replace(/\/+$/, '');

// <lastmod> for each sitemap URL: the last commit that touched the page file (falls back to no date)
function lastModified(pathname) {
	const name = pathname === '/' ? 'index' : pathname.replace(/^\/|\/$/g, '');
	const file = `src/pages/${name}.astro`;
	if (!existsSync(file)) return undefined;
	try {
		const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
		return date || undefined;
	} catch {
		return undefined;
	}
}

// Pages that must stay out of the sitemap (they are also marked noindex)
const hiddenPages = ['/thank-you', '/404'];

export default defineConfig({
	site,
	publicDir: './static',
	trailingSlash: 'never',
	compressHTML: true,
	build: {
		format: 'file',
		inlineStylesheets: 'always'
	},
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover'
	},
	integrations: [
		svelte(),
		responsiveImages(),
		sitemap({
			filter: (page) => !hiddenPages.some((path) => new URL(page).pathname === path),
			serialize: (item) => ({ ...item, lastmod: lastModified(new URL(item.url).pathname) ?? item.lastmod })
		})
	],
	vite: {
		resolve: {
			// svelte-bricks ships raw .svelte files, so it has to be bundled rather than imported at build time
			noExternal: ['svelte-bricks'],
			alias: {
				$lib: fileURLToPath(new URL('./src/lib', import.meta.url))
			}
		},
		css: {
			preprocessorOptions: {
				scss: scssOptions
			}
		}
	}
});
