import { contactData } from '$lib/data/contactData';
import { packagesData } from '$lib/data/packagesData';

export const SITE_NAME = 'EnReal Studio';
export const SITE_DESCRIPTION =
	'Event photography and videography studio covering conferences, brand events, diplomatic events and fashion shows across Europe.';

type Node = Record<string, unknown>;

const links = contactData.flatMap((item) => item.links);
const email = links.find((link) => link.url?.startsWith('mailto:'))?.url?.replace('mailto:', '');
const sameAs = links.filter((link) => link.url?.startsWith('http')).map((link) => link.url);

export const TELEPHONE = '+420 775 150 338';

const address = {
	'@type': 'PostalAddress',
	streetAddress: 'Davidovičova 1675/2',
	// Same spelling as the footer address
	addressLocality: 'Prague',
	postalCode: '198 00',
	addressCountry: 'CZ'
};

const founders = ['Anton Filonenko', 'Dina Deykun'];

// Studio location, as on the Google Business Profile
const geo = { '@type': 'GeoCoordinates', latitude: 50.1156524, longitude: 14.5606848 };
const GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=8178046344021146119';

// Countries we have covered events in (see the portfolio), plus Europe as a whole
const areaServed = [
	{ '@type': 'Place', name: 'Europe' },
	...[
		'Czech Republic',
		'Germany',
		'Austria',
		'Switzerland',
		'Spain',
		'Sweden',
		'Poland',
		'Italy',
		'Greece',
		'Turkey'
	].map((name) => ({ '@type': 'Country', name }))
];

const id = (site: URL, path: string) => new URL(path, site).href;
const businessId = (site: URL) => id(site, '/#business');
const websiteId = (site: URL) => id(site, '/#website');
const catalogId = (site: URL) => id(site, '/prices#catalog');
const personId = (site: URL, person: string) => id(site, `/about#${person.split(' ')[0].toLowerCase()}`);

const toNumber = (price: string | number) => Number(String(price).replace(/,/g, ''));
const pricedPackages = packagesData.filter((item) => item.coverage.length);
const allPrices = pricedPackages.flatMap((item) => item.coverage.map((coverage) => toNumber(coverage.price)));
const priceRange = `€${Math.min(...allPrices).toLocaleString('en-US')} - €${Math.max(...allPrices).toLocaleString('en-US')}`;

function packageCategory(description: string) {
	const name = description.toLowerCase();
	if (name.includes('photo') && name.includes('video')) return 'Event photography and videography';
	if (name.includes('video')) return 'Event videography';
	return 'Event photography';
}

function packageOffers(site: URL, filter: (description: string) => boolean = () => true) {
	return pricedPackages
		.filter((item) => filter(item.description))
		.flatMap((item) =>
			item.coverage.map((coverage, index) => ({
				'@type': 'Offer',
				name: `${item.description} - ${coverage.number} hours`,
				description: [`${coverage.number} hours of coverage`, ...(item.includeList[index] ?? [])].join(', '),
				price: toNumber(coverage.price),
				priceCurrency: 'EUR',
				url: id(site, '/prices'),
				seller: { '@id': businessId(site) },
				itemOffered: {
					'@type': 'Service',
					name: `${item.description} event coverage, ${coverage.number} hours`,
					serviceType: packageCategory(item.description),
					provider: { '@id': businessId(site) }
				}
			}))
		);
}

/** Add-ons, listed once per package so each price stays tied to the package it applies to */
function addonOffers(site: URL) {
	return pricedPackages.flatMap((item) =>
		(item.additionalFeatures ?? []).map((feature) => ({
			'@type': 'Offer',
			name: `${item.description} add-on: ${feature.name}`,
			price: toNumber(feature.price[0]),
			priceCurrency: 'EUR',
			url: id(site, '/prices'),
			seller: { '@id': businessId(site) }
		}))
	);
}

/**
 * Entities shared by every page: the website and the business (founders inline, so nothing is left as an
 * undefined reference). The price catalogue is only linked on pages that define it (/prices).
 */
export function siteSchema(site: URL, image: string, { catalog = false }: { catalog?: boolean } = {}): Node[] {
	return [
		{
			'@type': 'WebSite',
			'@id': websiteId(site),
			url: id(site, '/'),
			name: SITE_NAME,
			// Google takes the site name shown in search results from here; alternates help it settle on this one
			alternateName: ['EnReal', 'enreal.studio'],
			inLanguage: 'en',
			publisher: { '@id': businessId(site) }
		},
		{
			'@type': 'ProfessionalService',
			'@id': businessId(site),
			name: SITE_NAME,
			alternateName: 'EnReal',
			url: id(site, '/'),
			description: SITE_DESCRIPTION,
			logo: id(site, '/images/logo.png'),
			image,
			email,
			telephone: TELEPHONE,
			address,
			geo,
			hasMap: GOOGLE_MAPS_URL,
			sameAs: [...sameAs, GOOGLE_MAPS_URL],
			priceRange,
			areaServed,
			founder: founders.map((name) => ({ '@type': 'Person', '@id': personId(site, name), name })),
			knowsAbout: [
				'Event photography',
				'Event videography',
				'Conference photography',
				'Corporate event videography',
				'Brand event photography',
				'Diplomatic event photography',
				'Fashion show photography'
			],
			hasOfferCatalog: catalog ? { '@id': catalogId(site) } : undefined
		}
	];
}

/** The page itself, linked to the website, plus a breadcrumb for inner pages. */
export function pageSchema(
	site: URL,
	{
		url,
		title,
		description,
		image,
		type = 'WebPage',
		breadcrumb
	}: {
		url: string;
		title: string;
		description: string;
		image: string;
		type?: string;
		/** Label of this page, or the full trail below Home for deeper pages */
		breadcrumb?: string | { name: string; path: string }[];
	}
): Node[] {
	const page: Node = {
		'@type': type,
		'@id': `${url}#webpage`,
		url,
		name: title,
		description,
		inLanguage: 'en',
		isPartOf: { '@id': websiteId(site) },
		about: { '@id': businessId(site) },
		primaryImageOfPage: { '@type': 'ImageObject', url: image }
	};
	if (!breadcrumb) return [page];

	const trail = typeof breadcrumb === 'string' ? [{ name: breadcrumb, item: url }] : breadcrumb.map((step) => ({ name: step.name, item: id(site, step.path) }));
	page.breadcrumb = { '@id': `${url}#breadcrumb` };
	return [
		page,
		{
			'@type': 'BreadcrumbList',
			'@id': `${url}#breadcrumb`,
			itemListElement: [{ name: 'Home', item: id(site, '/') }, ...trail].map((step, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				...step
			}))
		}
	];
}

// Articles carry a calendar date, not a time: publish it as YYYY-MM-DD rather than a fake UTC midnight
const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** The insights list: a Blog with its articles. */
export function blogSchema(site: URL, posts: { url: string; title: string; date: Date }[]): Node {
	return {
		'@type': 'Blog',
		'@id': id(site, '/insights#blog'),
		name: `${SITE_NAME} Insights`,
		url: id(site, '/insights'),
		inLanguage: 'en',
		publisher: { '@id': businessId(site) },
		// Each post is described here too (not just referenced); its full BlogPosting is on its own page
		blogPost: posts.map((post) => ({
			'@type': 'BlogPosting',
			'@id': `${id(site, post.url)}#article`,
			headline: post.title,
			url: id(site, post.url),
			datePublished: isoDate(post.date)
		}))
	};
}

/** One insights article. */
export function articleSchema(
	site: URL,
	{
		path,
		title,
		description,
		image,
		datePublished,
		dateModified,
		section
	}: {
		path: string;
		title: string;
		description: string;
		image: string;
		datePublished: Date;
		dateModified: Date;
		section: string;
	}
): Node {
	const url = id(site, path);
	return {
		'@type': 'BlogPosting',
		'@id': `${url}#article`,
		headline: title,
		description,
		image: id(site, image),
		datePublished: isoDate(datePublished),
		dateModified: isoDate(dateModified),
		articleSection: section,
		inLanguage: 'en',
		url,
		mainEntityOfPage: { '@id': `${url}#webpage` },
		isPartOf: { '@type': 'Blog', '@id': id(site, '/insights#blog'), name: `${SITE_NAME} Insights`, url: id(site, '/insights') },
		// Byline on the page: "EnReal Studio team"
		author: { '@id': businessId(site) },
		publisher: { '@id': businessId(site) }
	};
}

/** Full price list, including add-ons - only on /prices. */
export function packagesSchema(site: URL): Node {
	return {
		'@type': 'OfferCatalog',
		'@id': catalogId(site),
		name: 'Event photography and videography packages',
		url: id(site, '/prices'),
		itemListElement: [...packageOffers(site), ...addonOffers(site)]
	};
}

/** One event service (conferences, brand events...) offered with the photo and video packages. */
export function serviceSchema(
	site: URL,
	{
		path,
		name,
		serviceType,
		description,
		area
	}: {
		path: string;
		name: string;
		serviceType: string;
		description: string;
		/** A city landing page serves that city; other service pages serve all of Europe */
		area?: { city: string; country: string };
	}
): Node {
	return {
		'@type': 'Service',
		'@id': id(site, `${path}#service`),
		name,
		serviceType,
		description,
		url: id(site, path),
		provider: { '@id': businessId(site) },
		areaServed: area
			? { '@type': 'City', name: area.city, containedInPlace: { '@type': 'Country', name: area.country } }
			: areaServed,
		// One price range here; the full package list is the OfferCatalog on /prices
		offers: {
			'@type': 'AggregateOffer',
			priceCurrency: 'EUR',
			lowPrice: Math.min(...allPrices),
			highPrice: Math.max(...allPrices),
			offerCount: allPrices.length,
			url: id(site, '/prices')
		}
	};
}

export function faqSchema(items: { question: string; answer: string }[]): Node {
	return {
		'@type': 'FAQPage',
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: { '@type': 'Answer', text: item.answer }
		}))
	};
}

/** A portfolio case: the work we did for one client event, with its photos. */
export function caseSchema(
	site: URL,
	{
		path,
		name,
		description,
		image,
		client,
		location,
		service,
		images,
		video
	}: {
		path: string;
		name: string;
		description: string;
		image?: string;
		client: string;
		location: string;
		service: string;
		images: string[];
		/** Video cases: the film shown on the page (Wistia) */
		video?: { name: string; description: string; thumbnail?: string; embedUrl: string; uploadDate?: string };
	}
): Node {
	const url = id(site, path);
	return {
		'@type': 'CreativeWork',
		'@id': `${url}#work`,
		name,
		description,
		url,
		genre: service,
		image: image ? id(site, image) : undefined,
		associatedMedia: images.length
			? images.map((src) => ({ '@type': 'ImageObject', contentUrl: id(site, src) }))
			: undefined,
		video: video
			? {
					'@type': 'VideoObject',
					name: video.name,
					description: video.description,
					thumbnailUrl: video.thumbnail ? id(site, video.thumbnail) : undefined,
					embedUrl: video.embedUrl,
					uploadDate: video.uploadDate
				}
			: undefined,
		locationCreated: { '@type': 'Place', name: location },
		sourceOrganization: { '@type': 'Organization', name: client },
		creator: { '@id': businessId(site) },
		mainEntityOfPage: { '@id': `${url}#webpage` },
		inLanguage: 'en'
	};
}
