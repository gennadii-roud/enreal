<script lang="ts">
	import ButtonClose from '$lib/components/ButtonClose.svelte';
	import NoScroll from './NoScroll.svelte';

	import type { Snippet } from 'svelte';

	import { fade, fly } from 'svelte/transition';

	interface Props {
		children?: Snippet;
    onclose?: () => void;
	}

	let { children, onclose }: Props = $props();

	let popupHeight = $state(0);
	let dialog: HTMLDivElement | undefined = $state();

	// Move focus into the dialog so keyboard and screen reader users land in the form
	$effect(() => {
		dialog?.focus();
	});

	const onkeydown = (event: KeyboardEvent) => {
		if (event.key === 'Escape') onclose?.();
	};
  let oncloseClick = () => {  
    onclose?.();  
  };
</script>

<svelte:window {onkeydown} />

<NoScroll />

<div class="popup">
	<!-- Mouse shortcut only: keyboard users close with Escape or the close button -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div class="overlay" role="presentation" transition:fade onclick={oncloseClick}></div>
	<div
		class="popup__inner"
		role="dialog"
		aria-modal="true"
		aria-label="Contact form"
		tabindex="-1"
		bind:this={dialog}
		bind:clientHeight={popupHeight}
		transition:fly={{ y: popupHeight }}
	>
		<div class="popup__content">
			{@render children?.()}
		</div>
		<div class="popup__button-close">
      <ButtonClose onclick={oncloseClick} />
		</div>
	</div>
</div>

<style lang="scss">
  .popup {
    inset: 0;
    position: fixed;
    z-index: 1001;

    &__inner {
      background-color: var(--white);
      //border-radius: .5rem .5rem 0 0;
      border-radius: .5rem 0 0 .5rem;
      bottom: 0;
      overflow-y: auto;
      position: absolute;
      right: 0;
      //max-height: 91dvh;
      //max-height: 91dvh;
      scrollbar-width: none;
			top: 0;
      width: 100%;

      @include media(tablet-up) {
        width: 70%;
      }

      @include media(desktop-up) {
        width: 49.55%;
      }

      &::-webkit-scrollbar {
        display: none;
      }
    }

    &__button-close {
      position: inherit;
      right: 1.5rem;
      top: 1.5rem;

      @include media(tablet-up) {
        right: 2.4rem;
        top: 2.4rem;
      }

      @include media(laptop-up) {
        right: 5.6rem;
      }
    }
  }
  .popup__inner:focus {
    outline: none;
  }
</style>
