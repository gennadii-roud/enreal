<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '$lib/components/Button.svelte';
	import ButtonClose from '$lib/components/ButtonClose.svelte';
	import openPopupForm from '$lib/stores/openPopupForm';

	interface Props {
		title?: string;
		videoUrl?: string;
		place?: string;
		location?: string;
		date?: string;
		onclose?: () => void;
	}

	let { title, videoUrl, place, location, date, onclose }: Props = $props();

	const mediaId = $derived(videoUrl?.match(/medias\/([a-z0-9]+)/)?.[1] ?? '');

	// Add a script once per page, however many times the popup opens
	function loadScript(src: string, type?: string) {
		if (document.querySelector(`script[src="${src}"]`)) return;
		const script = document.createElement('script');
		script.src = src;
		script.async = true;
		if (type) script.type = type;
		document.head.appendChild(script);
	}

	onMount(() => {
		if (!mediaId) return;
		loadScript('https://fast.wistia.com/player.js');
		loadScript(`https://fast.wistia.com/embed/${mediaId}.js`, 'module');
	});

	let oncloseClick = () => {
		onclose?.();
	};
</script>


<div class="video-details">

	<div class="video-details__top hide-tablet-up">
		{#if title}
			<h3 class="video-details__title">{title}</h3>
		{/if}
		<div class="video-details__button-close">
			<ButtonClose onclick={oncloseClick} />
		</div>
	</div>

	<div class="video-details__info">
		{#if title}
			<h3 class="video-details__title hide-mobile">{title}</h3>
		{/if}
		<div class="video-details__info-inner">
			<div class="video-details__details">
				{#if place || location}
					<div>{[place, location].filter(Boolean).join(', ')}</div>
				{/if}
				{#if date}
					<div>{date}</div>
				{/if}
			</div>
			<div class="video-details__buttons">
				<Button onclick={() => openPopupForm.set(true)}>check availability</Button>
				<Button url="/prices" color="white">see packages</Button>
			</div>
		</div>
	</div>

	<div class="video-details__frame">
		{#if mediaId}
			<wistia-player media-id={mediaId} aspect="1.7"></wistia-player>
		{/if}
		<!--{#if videoUrl}-->
		<!--	<iframe src={videoUrl}></iframe>-->
		<!--{/if}-->
	</div>

</div>

<style lang="scss">
  .video-details {
    display: grid;
    gap: 2rem;
    line-height: 1;

    &__top {
      background-color: var(--white);
      display: flex;
      justify-content: space-between;
      left: 0;
      padding: 1.6rem 1rem 1rem;
      position: fixed;
      right: 0;
      top: 0;

      @include media(mobile) {
        align-items: center;
        z-index: 2;

        &::before {
          content: '';
          background-color: currentColor;
          bottom: 0;
          height: 1px;
          left: 1rem;
          position: absolute;
          width: calc(100% - 2rem);
        }
      }
    }

    &__info {
      display: grid;
      gap: 1.6rem;

      @include media(mobile) {
        padding-top: 10rem;
      }
    }

		&__info-inner {
			display: flex;
      gap: 1.6rem;

			@include media(tablet-down) {
        flex-direction: column;
			}

      @include media(laptop-up) {
        align-items: flex-end;
				justify-content: space-between;
      }
		}

    &__title {
      font-size: 3.2rem;
      text-transform: uppercase;

      @include media(mobile) {
        padding-right: 2rem;
      }

      @include media(tablet-up) {
        font-size: 3rem;
      }

      @include media(desktop-up) {
        font-size: 4.2rem;
      }
    }

    &__details {
      display: grid;
      gap: 1rem;
      padding-right: 2rem;
    }

    &__buttons {
      display: flex;
			flex-wrap: wrap;
      gap: .8rem;
			flex-shrink: 0;

      @include media(laptop-up) {
        justify-content: flex-end;
      }

      :global(.button) {
        border-radius: .5rem;
      }
    }
  }
</style>

