import { contactData } from '$lib/data/contactData';
import { packagesData } from '$lib/data/packagesData';

export const SITE_NAME = 'EnReal Studio';
export const SITE_DESCRIPTION =
	'Event photography and videography studio based in Prague, covering conferences, brand events, diplomatic events and fashion shows across Europe.';

type Node = Record<string, unknown>;

const links = contactData.flatMap((item) => item.links);
const email = links.find((link) => link.url?.startsWith('mailto:'))?.url?.replace('mailto:', '');
const sameAs = links.filter((link) => link.url?.startsWith('http')).map((link) => link.url);

export const TELEPHONE = '+420 775 150 338';

const address = {
	'@type': 'PostalAddress',
	streetAddress: 'Davidovičova 1675/2',
	addressLocality: 'Praha',
	postalCode: '198 00',
	addressCountry: 'CZ'
};

const founders = ['Anton Filonenko', 'Dina Deykun'];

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

/** Entities shared by every page: the website, the business and its founders. */
export function siteSchema(site: URL, image: string): Node[] {
	return [
		{
			'@type': 'WebSite',
			'@id': websiteId(site),
			url: id(site, '/'),
			name: SITE_NAME,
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
			sameAs: sameAs.length ? sameAs : undefined,
			priceRange,
			areaServed,
			founder: founders.map((name) => ({ '@id': personId(site, name) })),
			knowsAbout: [
				'Event photography',
				'Event videography',
				'Conference photography',
				'Corporate event videography',
				'Brand event photography',
				'Diplomatic event photography',
				'Fashion show photography'
			],
			hasOfferCatalog: { '@id': catalogId(site) }
		},
		...founders.map((name) => ({
			'@type': 'Person',
			'@id': personId(site, name),
			name,
			jobTitle: 'Event photographer',
			worksFor: { '@id': businessId(site) }
		}))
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
		breadcrumb?: string;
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

	page.breadcrumb = { '@id': `${url}#breadcrumb` };
	return [
		page,
		{
			'@type': 'BreadcrumbList',
			'@id': `${url}#breadcrumb`,
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: id(site, '/') },
				{ '@type': 'ListItem', position: 2, name: breadcrumb, item: url }
			]
		}
	];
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
		description
	}: {
		path: string;
		name: string;
		serviceType: string;
		description: string;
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
		areaServed,
		offers: packageOffers(site)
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
