// The event services and commercial photography, as listed on the /services hub (the header's "services" link). Each links to its own page.
/** @type {{ url: string; label: string; title: string; text: string[]; image: ImageAttributes }[]} */
export const services = [
	{
		url: '/conference',
		/** Short name for the footer and llms.txt */
		label: 'Conferences',
		title: 'Conference photography & videography',
		text: [
			'Keynotes, panels, the audience and the networking in between, from registration to the evening reception. We plan our positions around your run of show, so the sessions and people that matter are covered.',
			'Edited photos arrive within three days, and with video you get a vertical reel on the same day. For multi-day summits and roadshows, extra shooting days can be added.'
		],
		image: { src: '/images/service-hero-image-conference.webp', alt: 'Conference audience and stage photographed by EnReal' }
	},
	{
		url: '/brand-events',
		label: 'Brand events',
		title: 'Brand events & product launches',
		text: [
			'Product launches, brand activations, trade show stands and corporate celebrations. We photograph the branding, the products and the guests together, so the material shows the brand being experienced, not just displayed.',
			'Same-day reels keep your social channels active while the event is still on; the full photo set follows within three days.'
		],
		image: { src: '/images/service-hero-image-brand-events.webp', alt: 'Guests at a brand activation photographed by EnReal' }
	},
	{
		url: '/diplomatic-events',
		label: 'Diplomatic events',
		title: 'Diplomatic events',
		text: [
			'Receptions, official visits, ceremonies and institutional events for embassies, ministries and international organisations. We work quietly, follow protocol and plan around the moments that cannot be repeated.',
			'You get official photos for the record and the press, and atmosphere photos that show the culture being presented. Captions and publishing rules are agreed in advance.'
		],
		image: { src: '/images/service-hero-image-diplomatic-events.webp', alt: 'Official diplomatic reception photographed by EnReal' }
	},
	{
		url: '/fashion-shows',
		label: 'Fashion shows',
		title: 'Fashion shows',
		text: [
			'Runway, backstage, presentations and fashion week events. Editorial runway images alongside the details and people behind the show.',
			'With the express add-on, 30 edited photos reach the press and your social team within 12 hours.'
		],
		image: { src: '/images/service-hero-image-fashion-shows.webp', alt: 'Model on the runway at a fashion show photographed by EnReal' }
	},
	{
		url: '/commercial-photography',
		label: 'Commercial photography',
		title: 'Commercial photography for hotels & restaurants',
		text: [
			'Staged lifestyle photography for hotels, restaurants and brands: rooms, food, service and team portraits, with real people in every scene.',
			'We plan a shot list with you, light each space and direct the scenes, so you get a library of images for booking platforms, your website and campaigns.'
		],
		image: { src: '/images/service-hero-image-commercial.webp', alt: 'Family checking in at a Hilton hotel reception in Prague, photographed by EnReal' }
	}
];
