import path from 'node:path';
import sharp from 'sharp';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getInsights } from '$lib/server/insights';
import { getCases, videoPoster } from '$lib/server/cases';
import { OG_HEIGHT, OG_WIDTH, ogImages } from '$lib/seo/ogImages';

// Shared images by name, plus one per insights article (/og/insights/<slug>.jpg) and per portfolio case
// (/og/portfolio/<slug>.jpg), cropped from the cover photo or the video poster
export const getStaticPaths = (async () => {
	const [insights, cases] = await Promise.all([getInsights(), getCases()]);
	return [
		...Object.entries(ogImages).map(([name, src]) => ({ params: { name }, props: { src } })),
		...insights.map((entry) => ({ params: { name: `insights/${entry.id}` }, props: { src: entry.data.cover } })),
		...cases.map((item) => ({
			params: { name: `portfolio/${item.slug}` },
			props: { src: (item.type === 'video' ? videoPoster(item.video?.src) : item.image?.src) ?? ogImages.portfolio }
		}))
	];
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ src: string }> = async ({ props }) => {
	const { src } = props;
	const image = await sharp(path.join(process.cwd(), 'static', src))
		.autoOrient()
		.resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'attention' })
		.jpeg({ quality: 82, mozjpeg: true })
		.toBuffer();

	return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
};
