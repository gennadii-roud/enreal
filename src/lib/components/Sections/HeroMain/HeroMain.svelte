<script lang="ts">
	import Image from '$lib/components/Image.svelte';
	import Title from '$lib/components/Title.svelte';
	import Video from '$lib/components/Video.svelte';
	import { onMount } from 'svelte';

	interface Props {
		video?: VideoAttributes;
		/** Background photos; with more than one they cross-fade every `interval` ms */
		images?: ImageAttributes[];
		interval?: number;
		title?: string;
		text?: string;
	}

	let { video, images = [], interval = 10000, title, text }: Props = $props();

	let current = $state(0);

	onMount(() => {
		if (images.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const timer = setInterval(() => {
			// Don't advance while the tab is hidden, so the visitor comes back to the slide they left
			if (!document.hidden) current = (current + 1) % images.length;
		}, interval);
		return () => clearInterval(timer);
	});
</script>

<section class="hero-main">
	<div class="hero-main__background">
		{#if images.length}
			{#each images as image, i}
				<div class="hero-main__slide" class:active={i === current} aria-hidden={i !== current}>
					<Image data={image} sizes="100vw" priority={i === 0} />
				</div>
			{/each}
		{:else if video?.src}
			<Video src={video.src} />
		{/if}
	</div>
	<div class="center">
		<div class="hero-main__inner">
			{#if title || text}
				<div class="hero-main__content">
					{#if title}
						<Title tag="h1" className="hero-main__title">{@html title}</Title>
					{/if}
					{#if text}
						<div class="hero-main__text">{@html text}</div>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>

<style lang="scss">
  .hero-main {
    background-color: var(--placeholder);
    display: flex;
    min-height: 92vh;
    min-height: 92dvh;
    overflow: hidden;
    position: relative;

    &__background {
      inset: 0;
      position: absolute;

      &::after {
        content: '';
        background-color: var(--placeholder);
        position: inherit;
        inset: inherit;
      }

      :global(video),
      :global(img) {
        display: block;
        object-fit: cover;
        height: 100%;
        width: 100%;
      }
    }

    &__slide {
      inset: 0;
      opacity: 0;
      position: absolute;
      transition: opacity 1.2s ease;

      &.active {
        opacity: 1;
      }
    }

    :global(.center) {
      flex-grow: 1;
    }

    &__inner {
      align-items: flex-end;
      color: var(--white);
			display: flex;
      height: 100%;
      padding-bottom: 2rem;
      padding-top: 11.8rem;
      position: relative;

      @include media(tablet-up) {
        padding-top: 20rem;
      }
    }

		&__content {
      display: grid;

			@include media(mobile) {
        gap: 2rem;
			}

      // The title gets most of the width so each of its three lines stays on one line
      @include media(tablet-up) {
        align-items: end;
				justify-content: space-between;
        grid-template-columns: 66% 25%;
      }

      @include media(laptop-up) {
        grid-template-columns: 76% 20%;
      }

			@include media(desktop-up) {
        grid-template-columns: 70% 15.4%;
      }
		}

		// A step bigger than the default h1 Title size
		:global(.hero-main__title) {
      @include media(tablet-up) {
        font-size: 5.6rem;
      }

      // Grows with the screen, sized so "photography and videography" stays on one line in the column
      @include media(laptop-up) {
        font-size: clamp(5.6rem, 4.6vw, 8.4rem);
      }
		}

		&__text {
			display: flex;
			align-items: flex-end;
		}
  }
</style>

