import path from 'node:path';
import sharp from 'sharp';
import type { APIRoute, GetStaticPaths } from 'astro';
import { OG_HEIGHT, OG_WIDTH, ogImages, type OgImageName } from '$lib/seo/ogImages';

export const getStaticPaths: GetStaticPaths = () =>
	Object.keys(ogImages).map((name) => ({ params: { name } }));

export const GET: APIRoute = async ({ params }) => {
	const src = ogImages[params.name as OgImageName];
	const image = await sharp(path.join(process.cwd(), 'static', src))
		.autoOrient()
		.resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'attention' })
		.jpeg({ quality: 82, mozjpeg: true })
		.toBuffer();

	return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
};
