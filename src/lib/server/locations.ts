import { getCases, type PortfolioCase } from '$lib/server/cases';

// The locations hub is built from the portfolio: every case's `location` ("City, Country" or just "Country")
// adds it to a city, and cities are grouped by country. A new case in casesData.js updates the page by itself.

export const HOME_COUNTRY = 'Czech Republic';
export const HOME_CITY = 'Prague';

/** Cities shown together in the hub's last row, "Other locations", instead of a row each. Country-wide cases go there too. */
const OTHER_CITIES = new Set(['Athens', 'Gdańsk', 'Istanbul']);

/**
 * `countryWide`: cases listed under a whole country (e.g. a series of events), shown as "Across …" after its cities.
 * `url`: the city's landing page, when one exists (see landingPages below).
 */
export type City = {
	name: string;
	slug: string;
	country: string;
	cases: PortfolioCase[];
	countryWide: boolean;
	/** Listed under "Other locations" on the hub */
	other: boolean;
	url?: string;
};
export type Country = { name: string; cities: City[]; total: number };

function parseLocation(location: string) {
	const parts = location.split(',').map((part) => part.trim()).filter(Boolean);
	const country = parts.at(-1) ?? location;
	// A country alone ("Czech Republic") has no city: the case is listed as "Across the Czech Republic"
	if (parts.length < 2) return { city: `Across ${WITH_THE.has(country) ? 'the ' : ''}${country}`, country, countryWide: true };
	return { city: parts.slice(0, -1).join(', '), country, countryWide: false };
}

/** "Gdańsk" -> "gdansk", "São Paulo" -> "sao-paulo": the slug a city's landing page uses (/locations/<slug>) */
export const citySlug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/ł/g, 'l')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

// City landing pages: a page file in src/pages/locations/ (prague.astro or prague.md) or an entry in
// src/content/locations/ (for a [slug] route). The hub links a city only once its page exists, so it never links to a 404.
const landingPages = new Set(
	Object.keys(import.meta.glob(['/src/pages/locations/*.{astro,md,mdx}', '/src/content/locations/*.{md,mdx}']))
		.map((file) => file.split('/').pop()!.replace(/\.(astro|mdx?)$/, ''))
		.filter((name) => !name.startsWith('[') && !name.startsWith('_') && name !== 'index')
);

const WITH_THE = new Set(['Czech Republic', 'Netherlands', 'United Kingdom', 'United States', 'United Arab Emirates']);

const byCount = <T extends { name: string }>(count: (item: T) => number) => (a: T, b: T) =>
	count(b) - count(a) || a.name.localeCompare(b.name);

/** Countries with their cities and cases, home country first, then by number of projects */
export async function getLocations(): Promise<Country[]> {
	const cities = new Map<string, City>();
	for (const item of await getCases()) {
		if (!item.location) continue;
		const { city, country, countryWide } = parseLocation(item.location);
		const key = `${city}|${country}`;
		if (!cities.has(key)) {
			const slug = citySlug(city);
			const url = !countryWide && landingPages.has(slug) ? `/locations/${slug}` : undefined;
			cities.set(key, { name: city, slug, country, cases: [], countryWide, other: countryWide || OTHER_CITIES.has(city), url });
		}
		cities.get(key)!.cases.push(item);
	}

	const countries = new Map<string, Country>();
	for (const city of cities.values()) {
		if (!countries.has(city.country)) countries.set(city.country, { name: city.country, cities: [], total: 0 });
		const country = countries.get(city.country)!;
		country.cities.push(city);
		country.total += city.cases.length;
	}

	const list = [...countries.values()];
	for (const country of list) {
		// Home city first, country-wide rows last, the rest by number of projects
		const rank = (city: City) => (city.name === HOME_CITY ? 0 : city.countryWide ? 2 : 1);
		country.cities.sort((a, b) => rank(a) - rank(b) || byCount<City>((c) => c.cases.length)(a, b));
	}
	return list.sort((a, b) => (a.name === HOME_COUNTRY ? -1 : b.name === HOME_COUNTRY ? 1 : byCount<Country>((c) => c.total)(a, b)));
}

/**
 * Cities we travel to but have no project in yet. Each gets a hub row (three event photos instead of project cards)
 * and, once src/pages/locations/<slug>.astro exists, a link to its landing page. When a case in one of them is added
 * to casesData.js, take the city out of this list: it then shows up with its projects like any other city.
 */
const TRAVEL_CITIES: { name: string; country: string }[] = [
	{ name: 'Munich', country: 'Germany' },
	{ name: 'Zurich', country: 'Switzerland' },
	{ name: 'Madrid', country: 'Spain' },
	{ name: 'Brussels', country: 'Belgium' }
];

export type TravelCity = { name: string; slug: string; country: string; url?: string };

export function getTravelCities(): TravelCity[] {
	return TRAVEL_CITIES.map((city) => {
		const slug = citySlug(city.name);
		return { ...city, slug, url: landingPages.has(slug) ? `/locations/${slug}` : undefined };
	});
}

export type EventPhoto = ImageAttributes & { slug: string; location: string };

/** Small seeded random generator (mulberry32), so a city gets the same "random" photos on every build */
function seededRandom(seed: string) {
	let state = [...seed].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619), 2166136261) >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * `count` photos from different photo cases, picked at random but fixed per seed (e.g. the city name).
 * Each alt text names the real event and place, because these are shown for cities where we have no project yet.
 */
export async function eventPhotos(seed: string, count = 3): Promise<EventPhoto[]> {
	const random = seededRandom(seed);
	const pool = (await getCases()).filter((item) => item.type === 'image' && item.location && item.hoveredImages?.length);
	const picked: EventPhoto[] = [];
	while (picked.length < count && pool.length) {
		const item = pool.splice(Math.floor(random() * pool.length), 1)[0];
		const images = item.hoveredImages!;
		const image = images[Math.floor(random() * images.length)];
		picked.push({ src: image.src, alt: `${item.title}, ${item.location}`, slug: item.slug, location: item.location! });
	}
	return picked;
}
