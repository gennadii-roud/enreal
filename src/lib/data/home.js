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
export const mediaGalleryItems = [findCase('DHL'), findCase('Icef Digital Day Berlin'), findCase('Avalanche')];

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
	{
		question: 'Can you adapt to different event formats?',
		answer:
			'Yes, each event is different. We adapt coverage based on format, scale, and schedule to make sure nothing important is missed.'
	}
];

export const testimonials = [
	{
		quote:
			'Thank you for the photos! We barely noticed you working, yet the result exceeded expectations. The atmosphere of the conference was captured perfectly.',
		author: 'Anna, Conference Organizer'
	},
	{
		quote:
			'The team was present all evening but never intrusive. The shots from our brand event feel natural and alive. Exactly what we needed for PR.',
		author: 'Maria, Marketing Manager'
	},
	{
		quote:
			'Our conference had many moving parts, but you managed to capture it all. Speakers, audience, and atmosphere - every detail feels authentic. We’ll definitely work together again.',
		author: 'David, Event Coordinator'
	}
];
