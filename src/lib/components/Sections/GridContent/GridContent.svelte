<script lang="ts">
	import Title from '$lib/components/Title.svelte';
	import TextualItem from '$lib/components/Sections/GridContent/TextualItem.svelte';
	import VisualItem from '$lib/components/Sections/GridContent/VisualItem.svelte';

	interface Props {
		title?: string;
		titleTag?: 'h1' | 'h2';
		/** Short description shown under the title */
		text?: string;
    twoTextualItems?: boolean;
		items?: GridContentItem[];
	}

	let { title, titleTag = 'h2', text, items, twoTextualItems = false }: Props = $props();

	// Each visual/textual item gets its own grid-area number (card1, card2... / textual1, textual2...)
	const areas = $derived.by(() => {
		let media = 0;
		let textual = 0;
		return (items ?? []).map((item) => (item.type === 'textual' ? `textual${++textual}` : `card${++media}`));
	});
</script>

<section class="grid-content" class:two-textual-items={twoTextualItems}>
	<div class="center">
		{#if title || text}
			<div class="grid-content__head hide-mobile">
				{#if title}
					<Title tag={titleTag}>{title}</Title>
				{/if}
				{#if text}
					<p class="grid-content__text page-intro">{text}</p>
				{/if}
			</div>
		{/if}
		{#if items?.length}
			<div class="grid-content__items">
				{#each items as item, i}
					{#if item.type === "image" || item.type === "video"}
						<div
							class="grid-content__visual-item"
							class:wide={item.wide}
							style="grid-area: {areas[i]}"
						>
							<VisualItem {...item} />
						</div>
					{/if}
					{#if item.type === "textual"}
						<div
							class="grid-content__textual-item"
							style="grid-area: {areas[i]}"
						>
							<TextualItem
								title={item.title}
								name={item.name}
								text={item.text}
							/>
						</div>
					{/if}
				{/each}
			</div>
		{/if}
	</div>
</section>

<style lang="scss">
  .grid-content {
    padding-bottom: 7.5rem;
    padding-top: 13rem;

    @include media(laptop-up) {
      padding-bottom: 2.5rem;
      padding-top: var(--page-top);
    }

    // Title on the left, the short description on the right, sharing one row
    &__head {
      margin-bottom: 3rem;

      @include media(tablet-up) {
        align-items: flex-start;
        display: flex;
        gap: 4rem;
        justify-content: space-between;
        margin-bottom: 5rem;
      }

      @include media(laptop-up) {
        margin-bottom: 7.1rem;
      }
    }

    :global(.title) {
      width: fit-content;
    }

    &__items {
      display: grid;
      grid-template-columns: minmax(11rem, 15rem) 1fr minmax(11rem, 15rem);
      grid-template-rows: auto 5.5rem auto 4.5rem auto 4rem auto 4.4rem auto 4rem auto 4.4rem auto 5rem;
      grid-template-areas:
        "card1 . card2"
        ". . ."
        "card3 . card4"
        ". . ."
        "textual1 textual1 textual1"
        ". . ."
        "card5 . card6"
        ". . ."
        "textual2 textual2 textual2"
        ". . ."
        "card7 . card8"
        ". . ."
        "textual3 textual3 textual3"
				". . ."
				"card9 . card10";

      @include media(mobile) {
        max-width: 40rem;
      }

      @include media(tablet) {
        max-width: 60rem;
      }

      @include media(laptop-up) {
        grid-template-columns: minmax(11rem, 15rem) 1fr minmax(11rem, 15rem) 1fr minmax(11rem, 15rem) 1fr minmax(11rem, 15rem) 1fr minmax(11rem, 15rem);
        grid-template-rows: auto 7.3rem auto 5.4rem auto;
        grid-template-areas:
        "card1 . card2 . card3 . card4 . card5"
        ". . . . . . . . ."
        "card6 . card7 . card8 . card9 . card10"
        ". . . . . . . . ."
        "textual1 textual1 textual2 textual2 . . textual3 textual3 textual3";
      }
    }

    &__visual-item {
      aspect-ratio: .75;
      display: flex;
      justify-content: center;
      max-height: 15.7rem;
      width: 100%;

      @media (max-width: 401px) {
        width: 13rem;
      }

      :global(.visual-item) {
        max-width: 11.6rem;
      }

      &.wide {
        align-self: center;
        aspect-ratio: 1.33;
        justify-self: center;

        :global(.visual-item) {
          max-width: 15.5rem;
        }
      }
    }

    &__textual-item {
      &[style*="grid-area: textual1"],
      &[style*="grid-area: textual2"],
      &[style*="grid-area: textual3"] {
        @include media(mobile) {
          max-width: 25rem;
        }
      }

      &[style*="grid-area: textual1"],
      &[style*="grid-area: textual2"] {
        @include media(laptop-up) {
          max-width: 27rem;
          padding-right: 2rem;
        }
      }

      &[style*="grid-area: textual3"] {
        :global(.textual-item__text) {
          @include media(tablet-up) {
            column-count: 2;
          }
        }
      }
    }

    &.two-textual-items {
      .grid-content__items {
        grid-template-areas:
        "card1 . card2"
        ". . ."
        "card3 . card4"
        ". . ."
        "textual1 textual1 textual1"
        ". . ."
        "card5 . card6"
        ". . ."
        "textual2 textual2 textual2"
        ". . ."
        "card7 . card8"
        ". . ."
        "card9 . card10";

        @include media(laptop-up) {
          grid-template-areas:
          "card1 . card2 . card3 . card4 . card5"
          ". . . . . . . . ."
          "card6 . card7 . card8 . card9 . card10"
          ". . . . . . . . ."
          "textual1 textual1 textual1 textual1 . textual2 textual2 textual2 textual2";
        }
      }

      .grid-content__textual-item {
        &[style*="grid-area: textual1"],
        &[style*="grid-area: textual2"] {
          @include media(laptop-up) {
            max-width: 64rem;
            padding-right: 0;
          }
        }
      }
    }
  }
</style>