<script lang="ts">
	import Title from '$lib/components/Title.svelte';

	interface Props {
		title?: string;
		text?: string;
		/**
		 * The grid of the list below (CSS grid-template-columns, e.g. "2fr 3fr 4fr 4fr"). When set, on laptops and up
		 * the title spans all columns but the last and the intro sits in the last one, so it lines up with the list.
		 */
		columns?: string;
	}

	let { title, text, columns }: Props = $props();
</script>

<div class="portfolio-top" class:portfolio-top--columns={columns} style:--top-columns={columns}>
	{#if title}
		<Title tag="h1">{title}</Title>
	{/if}
	{#if text}
		<div class="portfolio-top__text page-intro">{text}</div>
	{/if}
</div>

<style lang="scss">
  .portfolio-top {
    display: grid;
    margin-bottom: 1.8rem;

    @include media(tablet-down) {
      gap: 1.8rem;
    }

    @include media(laptop-up) {
      grid-template-columns: repeat(2, auto);
      justify-content: space-between;
    }

    // Title on the left (same place as the H1 on every other page), intro text on the right, starting level with it
    &__text {
      @include media(laptop-up) {
        align-self: start;
      }
    }

    // Same columns as the list below (column gap as in its rows): title across all but the last, intro in the last
    &--columns {
      @include media(laptop-up) {
        column-gap: 3rem;
        grid-template-columns: var(--top-columns);
        justify-content: stretch;

        :global(h1) {
          grid-column: 1 / -2;
        }

        .portfolio-top__text {
          grid-column: -2;
          max-width: none;
        }
      }
    }
  }
</style>

