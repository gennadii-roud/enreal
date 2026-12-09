<script lang="ts">
	import { isVideoLoaded, observeVideo } from '$lib/utils/lazyVideo';

	let { src, poster, play = true }: VideoAttributes = $props();

	let video: HTMLVideoElement;

	// Posters are extracted next to the videos: /videos/name.mp4 -> /videos/posters/name.webp
	const posterSrc = $derived(poster ?? src?.replace(/^\/videos\/(.+)\.mp4$/, '/videos/posters/$1.webp'));

	$effect(() => {
		observeVideo(video);
	});

	$effect(() => {
		// Read `play` before any early return so the effect always re-runs when it changes
		const shouldPlay = play;
		if (!isVideoLoaded(video)) return;

		if (shouldPlay) {
			video.play().catch(() => {});
		} else {
			video.pause();
			video.currentTime = 0;
		}
	});
</script>

<video
	class="video"
	data-src={src}
	data-autoplay={play ? '' : undefined}
	poster={posterSrc}
	preload="none"
	muted
	loop
	playsinline
	bind:this={video}
>
</video>

<style lang="scss">
  .video {
		display: block;
    height: 100%;
    object-fit: cover;
    width: 100%;
  }
</style>
