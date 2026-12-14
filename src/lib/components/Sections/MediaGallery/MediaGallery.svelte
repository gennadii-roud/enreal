<script lang="ts">
	import MediaCard from '$lib/components/MediaCard.svelte';
	import Title from '$lib/components/Title.svelte';

	interface Props {
		title?: string;
		items?: MediaCardProps[];
	}

	let { title, items }: Props = $props();

	// Cards link to their case pages; hovering plays the clip
	let activeIndex: number | null = $state(null);
</script>

<section class="media-gallery section">
	<div class="center">
		{#if title}
			<Title>{title}</Title>
		{/if}
		{#if items?.length}
			<div class="media-gallery__items">
				{#each items as item, i}
					<div
						class="media-gallery__item"
						role="group"
						onmouseenter={() => activeIndex = i}
						onmouseleave={() => activeIndex = null}
					>
						<MediaCard
							{...item}
							play={activeIndex === i}
						/>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style lang="scss">
  .media-gallery {
    :global(.title) {
      margin-bottom: 2rem;

      @include media(mobile) {
        text-align: center;
      }
    }

    &__items {
      display: grid;
      gap: 2rem;

      @include media(tablet-up) {
        gap: 1.4rem;
        grid-template-columns: repeat(2, 1fr);
      }

      @include media(laptop-up) {
        grid-template-columns: repeat(3, 1fr);
      }
    }

		:global {
      .media-card__left {
        @include media(tablet-up) {

          width: calc(35% - 1rem);
        }
			}

			.media-card__right {
        @include media(tablet-up) {

          text-align: right;
          width: 65%;
        }
			}
		}

    &__item {
      @include media(tablet) {
        &:nth-child(odd) {
          &:last-child {
            grid-column: 1 / -1;
            justify-self: center;
            max-width: calc(50% - .7rem);
          }
        }
      }
    }
  }
</style>

