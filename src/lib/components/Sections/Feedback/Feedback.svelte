<script lang="ts">
	import MediaCard from '$lib/components/MediaCard.svelte';
	import Testimonials from '$lib/components/Sections/Feedback/Testimonials.svelte';

	interface Props {
		/** Optional section heading (landing pages); without it the block has no heading, as on the home page */
		title?: string;
		card?: MediaCardProps;
		testimonials?: TestimonialsProps[];
	}

	let { title, card, testimonials }: Props = $props();
</script>

<section class="feedback section">
	<div class="center">
		{#if title}
			<h2 class="landing-heading">{title}</h2>
		{/if}
		<div class="feedback__inner">
			{#if testimonials}
				<Testimonials {testimonials} />
			{/if}
			{#if card}
				<MediaCard {...card} />
			{/if}
		</div>
	</div>
</section>

<style lang="scss">
  .feedback {
    &__inner {
      display: grid;

      @include media(mobile) {
        gap: 2rem;
      }

      @include media(tablet-up) {
        align-items: center;
        grid-template-columns: 52.7% 40.6%;
        justify-content: space-between;
        padding-right: 5.4vw;
      }

      :global {
        @include media(tablet-up) {
          .testimonials {
            order: 2;
          }

          .media-card {
            order: 1;
          }
        }
      }
    }
  }
</style>

