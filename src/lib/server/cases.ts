import { getCollection, type CollectionEntry } from 'astro:content';
import { casesData } from '$lib/data/casesData';

export type CaseCopy = CollectionEntry<'cases'>;
type CaseData = MediaCardProps & { slug: string; title: string; location: string };
export type PortfolioCase = CaseData & { copy?: CaseCopy };

export const caseUrl = (slug: string) => `/portfolio/${slug}`;

/** Video cases have no photo cover; their poster is generated next to the clip (see lazyVideo / posters). */
export const videoPoster = (src?: string) =>
	src ? src.replace(/^\/videos\//, '/videos/posters/').replace(/\.mp4$/, '.webp') : undefined;

/** Every portfolio case in the order of the portfolio grid, with its written copy when there is one. */
export async function getCases(): Promise<PortfolioCase[]> {
	const copies = new Map((await getCollection('cases')).map((entry) => [entry.id, entry]));
	return (casesData as CaseData[]).map((item) => ({ ...item, copy: copies.get(item.slug) }));
}
