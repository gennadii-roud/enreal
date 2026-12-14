import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import { scssOptions } from './svelte.config.js';
import responsiveImages from './integrations/responsiveImages.mjs';

const site = (process.env.PUBLIC_ORIGIN || 'https://enreal.studio').replace(/\/+$/, '');

// <lastmod> for each sitemap URL: the last commit that touched the page file, or the Markdown file of an
// insights article or portfolio case (falls back to no date)
function lastModified(pathname) {
	const name = pathname === '/' ? 'index' : pathname.replace(/^\/|\/$/g, '');
	const file = [
		`src/pages/${name}.astro`,
		`src/pages/${name}/index.astro`,
		`src/content/${name}.md`,
		`src/content/${name.replace(/^portfolio\//, 'cases/')}.md`
	].find((path) => existsSync(path));
	if (!file) return undefined;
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
