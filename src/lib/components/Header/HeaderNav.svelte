<script lang="ts">
	import Dropdown from '$lib/components/Header/Dropdown.svelte';
	import { handleNavigation } from '$lib/utils/handleNavigation';

	interface Props {
		opened?: boolean;
		mainNav: MainNavProps[];
	}

	let { opened = $bindable(false), mainNav }: Props = $props();

	// Index of the open submenu (indexes, not objects: $state would proxy the object and break === checks)
	let activeDropdown: number | null = $state(null);

	// Page links share one bar; `cta` items (contact) sit next to it as separate black buttons
	const links = $derived((mainNav ?? []).map((link, i) => ({ link, i })));
	const menuLinks = $derived(links.filter(({ link }) => !link.cta));
	const ctaLinks = $derived(links.filter(({ link }) => link.cta));
</script>

{#snippet navLink(link: MainNavProps, i: number, className: string)}
	{#if link.submenu}
		<button
			type="button"
			class={className}
			aria-expanded={activeDropdown === i}
			aria-controls="header-dropdown-{i}"
			onclick={() => activeDropdown = activeDropdown === i ? null : i}
			onmouseover={() => activeDropdown = i}
			onfocus={() => activeDropdown = i}
		>
			{link.labelDesktop}
		</button>
	{:else if link.url}
		<a
			href={link.url}
			class={className}
			onmouseover={() => activeDropdown = null}
			onfocus={() => activeDropdown = null}
		>
			{link.labelDesktop}
		</a>
	{:else}
		<button
			type="button"
			class={className}
			onclick={(e) => handleNavigation(e, link)}
			onmouseover={() => activeDropdown = null}
			onfocus={() => activeDropdown = null}
		>
			{link.labelDesktop}
		</button>
	{/if}
{/snippet}

<nav
	class="header-nav hide-mobile"
	aria-label="Header navigation"
	onmouseleave={() => activeDropdown = null}
	onfocusout={(e) => {
		if (!e.currentTarget.contains(e.relatedTarget as Node)) activeDropdown = null;
	}}
>
	{#if menuLinks.length}
		<div class="header-nav__menu">
			{#each menuLinks as { link, i } (link.labelDesktop)}
				{@render navLink(link, i, 'header-nav__link')}
			{/each}
		</div>
	{/if}

	{#each ctaLinks as { link, i } (link.labelDesktop)}
		{@render navLink(link, i, 'header-nav__cta')}
	{/each}

	{#each links as { link, i } (link.labelDesktop)}
		{#if link.submenu}
			<Dropdown id="header-dropdown-{i}" open={activeDropdown === i} items={link.submenu} />
		{/if}
	{/each}
</nav>

<style lang="scss">
  .header-nav {
		align-items: flex-start;
		display: flex;
		gap: .8rem;
    position: relative;
    pointer-events: auto;

    &::after {
      content: '';
      height: 1.5rem;
      left: 0;
      position: absolute;
			right: 0;
      top: 100%;
    }

    // One grey bar holding all page links; the contact button next to it uses the same background
    &__menu,
    &__cta {
      background-color: rgba(235, 235, 235, 0.55);
      -webkit-backdrop-filter: blur(20px) saturate(160%);
      backdrop-filter: blur(20px) saturate(160%);
      border-radius: .5rem;
    }

    &__menu {
      display: flex;
      padding: .3rem;
    }

    &__link,
    &__cta {
      align-items: center;
      appearance: none;
      border: none;
      box-shadow: none;
      cursor: pointer;
      display: inline-flex;
      flex-shrink: 0;
      font: inherit;
      font-weight: 700;
      justify-content: center;
      line-height: 1;
      outline: none;
      text-align: center;
      text-decoration: none;
      transition: background-color .2s, opacity .2s;
    }

    &__link {
      background-color: transparent;
      border-radius: .3rem;
      color: currentColor;
      min-height: 4rem;
      padding: .6rem 1.3rem;

      &:hover,
      &:focus-visible {
        background-color: rgba(0, 0, 0, .07);
      }

      // Six links next to the full-size logo: tighten them on small laptops so the last one isn't cut off
      @include media(laptop) {
        font-size: var(--fs-xs);
        padding: .6rem .9rem;
      }
    }

    // Separate button, same height and colour as the bar
    &__cta {
      color: currentColor;
      min-height: 4.6rem;
      padding: .9rem 1.6rem;

      &:hover,
      &:focus-visible {
        opacity: .8;
      }

      @include media(laptop) {
        font-size: var(--fs-xs);
        padding: .9rem 1.2rem;
      }
    }

    @include media(laptop) {
      gap: .5rem;
    }
  }
</style>
