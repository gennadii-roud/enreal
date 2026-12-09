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
</script>

<nav
	class="header-nav hide-mobile"
	aria-label="Header navigation"
	onmouseleave={() => activeDropdown = null}
	onfocusout={(e) => {
		if (!e.currentTarget.contains(e.relatedTarget as Node)) activeDropdown = null;
	}}
>
	{#if mainNav?.length}
		{#each mainNav as link, i (link.labelDesktop)}
			{#if link.submenu}
				<button
					type="button"
					class="header-nav__link"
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
					class="header-nav__link"
					onmouseover={() => activeDropdown = null}
					onfocus={() => activeDropdown = null}
				>
					{link.labelDesktop}
				</a>
			{:else}
				<button
					type="button"
					class="header-nav__link"
					onclick={(e) => handleNavigation(e, link)}
					onmouseover={() => activeDropdown = null}
					onfocus={() => activeDropdown = null}
				>
					{link.labelDesktop}
				</button>
			{/if}
		{/each}

		{#each mainNav as link, i (link.labelDesktop)}
			{#if link.submenu}
				<Dropdown id="header-dropdown-{i}" open={activeDropdown === i} items={link.submenu} />
			{/if}
		{/each}
	{/if}
</nav>

<style lang="scss">
  .header-nav {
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

    &__link {
      align-items: center;
      appearance: none;
      background-color: rgba( 235, 235, 235, 0.8);
      backdrop-filter: blur(12px);
      border: none;
      border-radius: .3rem;
      box-shadow: none;
      color: currentColor;
      cursor: pointer;
      display: inline-flex;
      flex-shrink: 0;
      font-weight: 700;
      justify-content: center;
      line-height: 1;
      max-width: 100%;
      min-height: 3.8rem;
      min-width: 7.2rem;
      outline: none;
      overflow: hidden;
      padding: .9rem 1.3rem;
      position: relative;
      text-align: center;
      text-decoration: none;
			transition: opacity .2s;

			&:hover {
				opacity: .8;
			}
    }
  }
</style>