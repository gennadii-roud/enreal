// Videos render with `data-src` and get a real `src` only when they come near the viewport.
// Static markup is picked up by observeVideos() from the layout; Svelte islands call observeVideo() themselves.
// `data-src` is kept after loading so hydration never sees a changed attribute and reloads the video.

let observer: IntersectionObserver | undefined;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function load(video: HTMLVideoElement) {
	const src = video.dataset.src;
	if (!src || video.getAttribute('src') === src) return;

	video.src = src;
	if (video.hasAttribute('data-autoplay') && !reducedMotion()) {
		video.play().catch(() => {});
	}
}

function getObserver() {
	observer ??= new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				observer?.unobserve(entry.target);
				load(entry.target as HTMLVideoElement);
			}
		},
		{ rootMargin: '200px 0px' }
	);
	return observer;
}

export function observeVideo(video: HTMLVideoElement) {
	getObserver().observe(video);
}

export function observeVideos(root: ParentNode = document) {
	root.querySelectorAll<HTMLVideoElement>('video[data-src]').forEach(observeVideo);
}

export function isVideoLoaded(video: HTMLVideoElement) {
	return Boolean(video.getAttribute('src'));
}
