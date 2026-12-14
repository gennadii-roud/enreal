import { casesData } from '$lib/data/casesData';
import { faq } from '$lib/data/faq';

/** Finds a portfolio case by title, so the home page reuses the same images and descriptions */
const findCase = (/** @type {string} */ title) => {
	const item = casesData.find((entry) => entry.title.toLowerCase() === title.toLowerCase());
	if (!item) throw new Error(`Portfolio case "${title}" not found in casesData.js`);
	return /** @type {MediaCardProps} */ (item);
};

export const logoItems = [
	{ image: { src: '/svg/logos/dhl-logo.svg', alt: 'DHL' } },
	{ image: { src: '/svg/logos/avalanche-logo.svg', alt: 'Avalanche' } },
	{ image: { src: '/svg/logos/unicef-logo.svg', alt: 'UNICEF' } },
	{ image: { src: '/svg/logos/redken-logo.svg', alt: 'Redken' } },
	{ image: { src: '/svg/logos/vernova-logo.svg', alt: 'GE Vernova' } },
	{ image: { src: '/svg/logos/hilton-logo.svg', alt: 'Hilton' } },
	{ image: { src: '/svg/logos/embraer-logo.svg', alt: 'Embraer' } }
];

/** @type {MediaCardProps[]} */
export const mediaGalleryItems = [findCase('DHL'), findCase('ICEF Digital Day Berlin'), findCase('Avalanche')];

export const feedbackCard = findCase('Woah');

export const imageContentItems = [
	{
		image: { src: '/images/service-conference-image-01.webp', alt: 'Speaker on stage at a conference covered by EnReal' },
		title: 'Conferences',
		url: '/conference',
		text: '<p>Our team covers conferences, summits, exhibitions, brand launches, and large-scale events across Europe. We focus on atmosphere, people, and the key moments of the event.</p>'
	},
	{
		image: { src: '/images/image-content-02.webp', alt: 'Guests at a brand event photographed by EnReal' },
		title: 'Brand events',
		url: '/brand-events',
		text: '<p>We photograph product launches, internal meetings, and executive gatherings in a natural and clean way. The final images work across PR, websites, and social media.</p>'
	},
	{
		image: { src: '/images/image-content-03.webp', alt: 'Official diplomatic event photographed by EnReal' },
		title: 'Diplomatic events',
		url: '/diplomatic-events',
		text: '<p>Our team works in embassies, ministries, and international organisations with a discreet approach and full respect for security requirements and protocols.</p>'
	},
	{
		image: { src: '/images/image-content-04.webp', alt: 'Model on the runway at a fashion show photographed by EnReal' },
		title: 'Fashion shows',
		url: '/fashion-shows',
		text: '<p>We cover fashion weeks, exhibitions, performances, and cultural events with an editorial style focused on movement, light, and storytelling.</p>'
	}
];

export const faqItems = [
	faq.europe,
	{
		question: 'What types of events do you cover?',
		answer:
			'We cover conferences, brand events, diplomatic events, and fashion shows - documenting each with a focus on real moments and their context.'
	},
	{
		question: 'Do you stage or direct the content?',
		answer:
			'No. We focus on real situations as they unfold. We don’t just cover events or chase key moments - we document the full context as it actually happens.'
	},
	{
		question: 'Can we book photo and video together?',
		answer:
			'Yes, photo and video can be booked together. This ensures consistent visual style and smoother coordination during the event.'
	},
	{
		question: 'How do you approach shooting during events?',
		answer:
			'We stay unobtrusive and work in the background. The goal is to capture atmosphere, interactions, and key moments without interrupting the flow of the event.'
	},
	faq.turnaround,
	faq.leadTime,
	{
		question: 'Can you adapt to different event formats?',
		answer:
			'Yes, each event is different. We adapt coverage based on format, scale, and schedule to make sure nothing important is missed.'
	}
];

// Real client words: Google reviews (trimmed to one or two sentences, … marks a cut) and the Ambassador of Mexico's letter
const GOOGLE_REVIEWS = 'https://maps.google.com/?cid=8178046344021146119';
const googleReview = { label: 'Google review', url: GOOGLE_REVIEWS };

/** @type {TestimonialsProps[]} */
export const testimonials = [
	{
		quote:
			'I was very pleased with your work and truly appreciated the way you captured the atmosphere, emotions, and special moments of the evening.',
		author: 'Berenice Díaz Ceballos, Ambassador of Mexico to the Czech Republic',
		source: { label: 'Letter of thanks', url: '/insights/mexican-independence-day-prague' }
	},
	{
		quote:
			'We highly appreciate the professional approach, reliability, flexibility, excellent communication and high quality of the photographs.',
		author: 'Radim Zak, ICMPD',
		source: googleReview
	},
	{
		quote:
			'We have had the pleasure of collaborating with EnReal Studio on several photography projects at our hotel… The final results not only met but truly exceeded our expectations.',
		author: 'Hilton Prague Atrium',
		source: googleReview
	},
	{
		quote:
			'We’ve been working with this photographer for three years now and are always delighted with the results! A true professional we can trust to capture our agency’s events.',
		author: 'Daria Kostenko',
		source: googleReview
	},
	{
		quote:
			'A highly professional, reliable and talented photographer with a great eye for detail and the ability to capture genuine emotions and the atmosphere of every event.',
		author: 'Anna Kurnytska',
		source: googleReview
	},
	{
		quote:
			'Anton has photographed several of our events, and I always love how the pictures turn out. He captures people and emotions beautifully, and nothing feels forced.',
		author: 'Mariia Zhevak',
		source: googleReview
	}
];
