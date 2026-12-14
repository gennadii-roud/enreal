import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Insights: one Markdown file per article in src/content/insights/. The file name is the URL slug.
export const INSIGHT_CATEGORIES = ['Planning', 'Video', 'Events'] as const;

const insights = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
	schema: z.object({
		title: z.string(),
		/** Optional shorter title for search results and the browser tab (aim for 60 characters or fewer) */
		seoTitle: z.string().optional(),
		/** One-line summary: shown in the list, used as the meta description (keep it under ~155 characters) */
		description: z.string().max(160),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		category: z.enum(INSIGHT_CATEGORIES),
		/** Cover image from /static, e.g. /images/cases/lsx/lsx-14.webp */
		cover: z.string().startsWith('/images/'),
		coverAlt: z.string(),
		draft: z.boolean().default(false)
	})
});

// Portfolio case copy: one Markdown file per case in src/content/cases/, named after the case's `slug` in casesData.js.
// Photos, title, place and date stay in casesData.js; this adds the written story. A case without a file still gets a page.
const cases = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
	schema: z.object({
		/** Official event name, when known (e.g. "Zenith Live 2024") */
		eventName: z.string().optional(),
		/** One sentence, used as the meta description and under the title */
		summary: z.string().max(170),
		/** 'commercial' is staged commercial photography (hotels, restaurants, brands), not an event */
		service: z.enum(['photography', 'videography', 'commercial']),
		industry: z.string().optional(),
		// Research notes for editors; never rendered
		confidence: z.enum(['high', 'medium', 'low']).optional(),
		sources: z.array(z.string()).default([]),
		notes: z.string().optional()
	})
});

export const collections = { insights, cases };
