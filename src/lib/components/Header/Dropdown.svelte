<script lang="ts">
	interface Props {
		id?: string;
		open?: boolean;
		items: {
			label: string;
			url: string
		}[];
	}

	let { id, open = false, items }: Props = $props();
</script>

<!-- Always rendered (hidden with CSS) so the submenu links are in the page HTML for crawlers -->
<div {id} class="dropdown" class:open>
	{#if items?.length}
		<div class="dropdown__items">
			{#each items as item (item.url)}
				<a href={item.url} class="dropdown__item">
					{item.label}
				</a>
			{/each}
		</div>
	{/if}
</div>

<style lang="scss">
  .dropdown {
		background-color: var(--grey-light);
		border-radius: .5rem;
    left: 0;
		opacity: 0;
		padding: 2.5rem;
		position: absolute;
		right: 0;
		top: calc(100% + 1.5rem);
		transform: translateY(-1rem);
		transition: opacity .3s, transform .3s, visibility .3s;
		visibility: hidden;

		&.open {
			opacity: 1;
			transform: none;
			visibility: visible;
		}

    &__items {
			display: grid;
			gap: .5rem;
    }

    &__item {
      font-size: 2rem;
      font-weight: 500;
			padding: .5rem 0;
      transition: opacity .2s;

      &:hover {
        opacity: .8;
      }
    }
  }
</style>
