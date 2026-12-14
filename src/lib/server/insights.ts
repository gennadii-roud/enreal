import { getCollection, type CollectionEntry } from 'astro:content';
import { withImageSizes } from './imageSizes';

export type Insight = CollectionEntry<'insights'>;

/** Published articles, newest first (drafts show only in `astro dev`). */
export async function getInsights() {
	const entries = await getCollection('insights', ({ data }) => import.meta.env.DEV || !data.draft);
	return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title));
}

export const formatMonth = (date: Date) =>
	date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (date: Date) =>
	date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** What the list rows need: plain data with the cover's size and srcset filled in. */
export async function toCards(entries: Insight[]) {
	return Promise.all(
		entries.map(async (entry) => ({
			url: `/insights/${entry.id}`,
			title: entry.data.title,
			description: entry.data.description,
			category: entry.data.category,
			date: entry.data.date,
			cover: await withImageSizes({ src: entry.data.cover, alt: entry.data.coverAlt } as ImageAttributes)
		}))
	);
}

export type InsightCard = Awaited<ReturnType<typeof toCards>>[number];
