import path from 'node:path';
import sharp from 'sharp';

// Build-time only: reads intrinsic sizes of images served from /static so every <img>
// gets width/height (reserves layout space and avoids layout shift).

const STATIC_DIR = path.join(process.cwd(), 'static');
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif|svg)$/i;
const cache = new Map<string, Promise<{ width: number; height: number } | null>>();

function readSize(src: string) {
	let size = cache.get(src);
	if (!size) {
		size = sharp(path.join(STATIC_DIR, decodeURI(src)))
			.metadata()
			.then(({ width, height, orientation, autoOrient }) => {
				if (autoOrient) return { width: autoOrient.width, height: autoOrient.height };
				if (!width || !height) return null;
				return orientation && orientation >= 5 ? { width: height, height: width } : { width, height };
			})
			.catch(() => null);
		cache.set(src, size);
	}
	return size;
}

/** Widths of the generated copies; the original file is always the largest candidate */
export const RESPONSIVE_WIDTHS = [640, 960];
const RESIZABLE_EXT = /\.(jpe?g|png|webp)$/i;

export const variantPath = (src: string, width: number) => src.replace(RESIZABLE_EXT, `-${width}w.webp`);

function responsiveSrcset(src: string, width: number) {
	if (!src.startsWith('/images/') || !RESIZABLE_EXT.test(src)) return null;
	// Only make copies that are meaningfully smaller than the original
	const widths = RESPONSIVE_WIDTHS.filter((w) => w <= width * 0.8);
	if (!widths.length) return null;
	return [...widths.map((w) => `${variantPath(src, w)} ${w}w`), `${src} ${width}w`].join(', ');
}

/** Returns a deep copy of `data` where every `{ src: '/local/image.ext' }` object has width and height. */
export async function withImageSizes<T>(data: T): Promise<T> {
	if (Array.isArray(data)) {
		return (await Promise.all(data.map((item) => withImageSizes(item)))) as T;
	}
	if (!data || typeof data !== 'object') return data;

	const entries = await Promise.all(
		Object.entries(data).map(async ([key, value]) => [key, await withImageSizes(value)] as const)
	);
	const result: Record<string, unknown> = Object.fromEntries(entries);

	const src = result.src;
	if (typeof src === 'string' && src.startsWith('/') && IMAGE_EXT.test(src) && !result.width) {
		const size = await readSize(src);
		if (size) Object.assign(result, size);
	}

	// Smaller copies for phones and grids (files are generated after the build, see integrations/responsiveImages.mjs)
	if (import.meta.env.PROD && typeof src === 'string' && !result.srcset && typeof result.width === 'number') {
		const srcset = responsiveSrcset(src, result.width);
		if (srcset) result.srcset = srcset;
	}

	return result as T;
}
