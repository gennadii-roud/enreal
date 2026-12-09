import { readdir, readFile, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Generates the smaller image copies referenced in srcset attributes (see src/lib/server/imageSizes.ts).
// Only files that the built pages actually reference are created, straight into the build output.

const VARIANT = /\/images\/[^"'\s,<>&;]+?-(\d+)w\.webp/g;
const SOURCE_EXT = ['.webp', '.jpg', '.jpeg', '.png'];
const QUALITY = 82;

async function htmlFiles(dir) {
	const entries = await readdir(dir, { withFileTypes: true, recursive: true });
	return entries.filter((e) => e.isFile() && e.name.endsWith('.html')).map((e) => path.join(e.parentPath, e.name));
}

async function findSource(staticDir, base) {
	for (const ext of SOURCE_EXT) {
		const file = path.join(staticDir, base + ext);
		if (await stat(file).catch(() => null)) return file;
	}
	return null;
}

export default function responsiveImages({ staticDir = 'static' } = {}) {
	return {
		name: 'responsive-images',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const outDir = path.resolve(fileURLToPath(dir));
				const root = path.resolve(staticDir);

				const variants = new Set();
				for (const file of await htmlFiles(outDir)) {
					for (const match of (await readFile(file, 'utf8')).matchAll(VARIANT)) variants.add(match[0]);
				}

				let created = 0;
				const missing = [];
				const queue = [...variants];
				const worker = async () => {
					for (let url = queue.pop(); url; url = queue.pop()) {
						const relative = decodeURI(url).replace(/^\//, '');
						// Never write outside the build folder
						const target = path.resolve(outDir, relative);
						if (!target.startsWith(outDir + path.sep)) continue;

						const width = Number(/-(\d+)w\.webp$/.exec(relative)[1]);
						const source = await findSource(root, relative.replace(/-\d+w\.webp$/, ''));
						if (!source || !source.startsWith(root + path.sep)) {
							missing.push(url);
							continue;
						}
						await mkdir(path.dirname(target), { recursive: true });
						await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(target);
						created++;
					}
				};
				await Promise.all(Array.from({ length: 8 }, worker));

				logger.info(`${created} responsive image copies created`);
				if (missing.length) logger.warn(`No source image for: ${missing.slice(0, 5).join(', ')}`);
			}
		}
	};
}
