<script lang="ts">
  import Image from "$lib/components/Image.svelte";

  interface Props {
		items?: {
      image?: ImageAttributes;
      title?: string;
      text?: string;
      /** Page this item describes; the image, title and a "Learn more" link point to it */
      url?: string;
      linkLabel?: string;
    }[];
	}

	let { items }: Props = $props();
</script>

<section class="image-content section">
  <div class="center">
    {#if items?.length}
      <div class="image-content__items">
        {#each items as item}
          <div class="image-content__item">
            <div class="image-content__item-image">
              {#if item.image}
                {#if item.url}
                  <a href={item.url} tabindex="-1" aria-hidden="true"><Image data={item.image} /></a>
                {:else}
                  <Image data={item.image} />
                {/if}
              {/if}
            </div>
            <div class="image-content__item-content">
							{#if item.title}
                <h2 class="image-content__item-title">
                  {#if item.url}<a href={item.url}>{item.title}</a>{:else}{item.title}{/if}
                </h2>
              {/if}
              {#if item.text}
                <div class="image-content__item-text">{@html item.text}</div>
              {/if}
              {#if item.url}
                <a class="image-content__item-link" href={item.url}>{item.linkLabel ?? 'Learn more'}<span class="visually-hidden"> about {item.title?.toLowerCase()}</span></a>
              {/if}
            </div>         
          </div>
        {/each}
      </div>
    {/if}
  </div>
</section>

<style lang="scss">
  .image-content {

    &__items {
      display: grid;
      gap: 3rem;

      @include media(tablet-up) {
        grid-template-columns: repeat(2, 1fr);
      }

      @include media(laptop-up) {
        grid-template-columns: repeat(4, 1fr);
        gap: 6rem;
      }
    }

    &__item-image {
      align-items: center;
      display: flex;
      justify-content: center;
      margin-bottom: 2rem;
      height: 15.5rem;
      width: 15.5rem;

      @include media(laptop-up) {
        margin-bottom: 5rem;
      }

      :global(img) {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
        display: block;
        border-radius: .5rem;
      }
    }

    &__item-content {
      @include media(laptop-up) {
        max-width: 23.4rem;
      }
    }

    &__item-title {
      margin-bottom: 1rem;
      font-size: 2.4rem;
			font-weight: 500;
    }

    &__item-title a {
      color: inherit;
      text-decoration: none;
      transition: opacity .2s;

      &:hover {
        opacity: .6;
      }
    }

    &__item-link {
      display: inline-block;
      font-style: italic;
      margin-top: 1.4rem;
      text-decoration: underline;
      text-underline-offset: .3rem;
      transition: opacity .2s;

      &:hover {
        opacity: .6;
      }
    }

    &__item-text {
      :global(p) {
        margin-bottom: 1rem;

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }
</style>