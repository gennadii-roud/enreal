declare global {
	interface LinkData {
		label?: string;
		targetBlank?: boolean;
		url?: string;
		color?: string;
	}

	interface ImageAttributes {
		alt?: string;
		height?: string | number;
		sizes?: string;
		src?: string;
		srcset?: string;
		width?: string | number;
	}

	interface VideoAttributes {
		src?: string;
		/** Defaults to /videos/posters/<name>.webp next to the video */
		poster?: string;
		play?: boolean;
	}

	interface MainNavProps {
		labelMobile?: string;
		labelDesktop?: string;
		url?: string;
		type?: 'submenu' | 'popup';
		submenu?: { label: string; url: string }[];
		/** Shown as a separate black button next to the desktop menu bar (e.g. contact) */
		cta?: boolean;
	}

	interface ContactDataProps {
		label: string;
		links: { linkLabel: string; url?: string }[];
	}

	interface PackageCardProps {
		description?: string;
		isPopular?: boolean;
		note?: string;
		label?: string;
		message?: string;
		coverage?: {
			number: string;
			price: string;
		}[];
		includeList?: string[][];
		additionalFeatures?: {
			name: string;
			price: number[];
		}[];
	}

	interface MediaCardProps {
		index?: number;
		priority?: boolean;
		type: 'image' | 'video';
		/** Case page at /portfolio/<slug>; when set, the card links there */
		slug?: string;
		video?: VideoAttributes;
		videoUrl?: string;
		play?: boolean;
		image?: ImageAttributes;
		date?: string;
		category?: string;
		title?: string;
		place?: string;
		location?: string;
		price?: string;
		coverage?: string;
		hoveredImages?: { src: string; alt?: string }[];
		popupImages?: { src: string; alt?: string }[];
		onclick?: ((e: MouseEvent) => void) | (() => void);
	}

	interface TestimonialsProps {
		quote?: string;
		author?: string;
		/** Where the words come from, e.g. a Google review or a letter */
		source?: { label: string; url: string };
	}

	interface GridContentItem {
		type: 'image' | 'video' | 'textual';
		wide?: boolean;
		priority?: boolean;
		image?: ImageAttributes;
		video?: VideoAttributes;
		title?: string;
		name?: string;
		text?: string;
	}
}

export {};
