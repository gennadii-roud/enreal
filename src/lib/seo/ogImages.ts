// Social share images, generated at build time as 1200x630 JPGs under /og/<name>.jpg
// Keys are what pages pass to the layout's `ogImage` prop; values are files in /static.
export const ogImages = {
	home: '/images/shared-images/shared-preview-image-home.jpg',
	about: '/images/shared-images/shared-preview-image-about.jpg',
	portfolio: '/images/shared-images/shared-preview-image-portfolio.jpg',
	prices: '/images/shared-images/shared-preview-image-prices.jpg',
	conference: '/images/shared-images/shared-preview-image-services-conferences.jpg',
	brandEvents: '/images/shared-images/shared-preview-image-services-brand-events.jpg',
	diplomaticEvents: '/images/shared-images/shared-preview-image-services-diplomatic-events.jpg',
	fashionShows: '/images/shared-images/shared-preview-image-services-fashion-shows.jpg',
	commercial: '/images/service-hero-image-commercial.webp'
} as const;

export type OgImageName = keyof typeof ogImages;

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
