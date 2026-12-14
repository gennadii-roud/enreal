<script lang="ts">
	import Contact from '$lib/components/Contact.svelte';

	import { contactData } from '$lib/data/contactData';
	import { footerData } from '$lib/data/footer';
	import { mainNav } from '$lib/data/mainNav';
	import { services } from '$lib/data/services';

	import icon from '$lib/svg/hand.svg?raw';
	import logo from '$lib/svg/logo.svg?raw';

	// Main row: every page of the header menu with short labels; the last one (contact) gets the pointing hand
	const navLinks = mainNav
		.filter((item) => item.url)
		.map((item) => ({
			url: item.url!,
			label: item.url === '/contact' ? 'Contact us' : (item.labelDesktop ?? '').replace(/^./, (c) => c.toUpperCase())
		}));
	const lastLink = navLinks.at(-1);
	// Small column on the right: the services
	const secondaryLinks = services.map((item) => ({ label: item.label, url: item.url }));
</script>

<footer class="footer">
	<div class="center">
		<div class="footer__inner">
			{#if logo}
				<a href='/' class="footer__logo hide-tablet-up" aria-label="Go to homepage">{@html logo}</a>
			{/if}
			{#if navLinks.length}
				<nav class="footer__nav">
					{#each navLinks.slice(0, -1) as link (link.url)}
						<a href={link.url} class="footer__nav-link">{link.label}</a>
					{/each}
					{#if lastLink}
						<span class="footer__nav-last">
							<span class="footer__nav-icon">{@html icon}</span>
							<a href={lastLink.url} class="footer__nav-link">{lastLink.label}</a>
						</span>
					{/if}
				</nav>
			{/if}
			<div class="footer__bottom">
				{#if secondaryLinks.length}
					<nav class="footer__services" aria-label="Services">
						{#each secondaryLinks as service (service.url)}
							<a href={service.url} class="footer__services-link">{service.label}</a>
						{/each}
					</nav>
				{/if}
				<Contact contactData={contactData} />
				{#if footerData.rights}
					<p class="footer__rights">{footerData.rights} <a href="/privacy">Privacy policy</a></p>
				{/if}
				{#if logo}
					<a href='/' class="footer__logo hide-mobile" aria-label="Go to homepage">{@html logo}</a>
				{/if}
				{#if footerData.link}
					<a
						href={footerData.link.url}
						target={footerData.link.targetBlank ? "_blank" : "_self"}
						rel={footerData.link.targetBlank ? "noopener" : undefined}
						class="footer__bottom-link"
					>
						{footerData.link.label}
					</a>
				{/if}
			</div>
		</div>
	</div>
</footer>

<style lang="scss">
  .footer {
    background-color: var(--black);
    color: var(--white);

    // One column on the right edge
    &__services {
      align-items: flex-end;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      text-align: right;

      @include media(mobile) {
        grid-column: 1 / -1;
      }

      // Top-right of the bottom block, level with the Email label
      @include media(tablet-up) {
        align-self: start;
        grid-area: services;
        justify-self: end;
      }
      font-size: 1.7rem;
      font-style: italic;
    }

    &__services-link {
      transition: opacity .2s;

      &:hover {
        opacity: .6;
      }
    }

    &__inner {
      display: grid;
      gap: 4.5rem;
      padding-bottom: 1.3rem;
      padding-top: 3rem;

      @include media(tablet-up) {
        gap: 12.8rem;
        padding-bottom: 2rem;
        padding-top: 2.7rem;
      }
    }

    &__logo, &__nav-icon {
      :global(svg) {
        display: block;
        fill: var(--white);
        height: 100%;
        width: 100%;
      }
    }

    &__logo {
      display: inline-flex;
      max-width: 35.3rem;

      @include media(tablet-up) {
				grid-row: 2 / 4;
        max-width: 49.2rem;
      }
    }

    &__nav {
      display: flex;

      @include media(mobile) {
        align-items: center;
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      @include media(tablet-up) {
        align-items: center;
        flex-wrap: wrap;
        gap: 1.6rem;
        justify-content: space-between;
      }
    }

    &__nav-link {
      color: inherit;
      display: inline-flex;
      font-size: 3.2rem;
      line-height: 1.1;
      transition: opacity .2s;

      &:hover {
        opacity: .8;
      }

      @include media(tablet-up) {
        font-size: 1.7rem;
      }

      @include media(laptop-up) {
        font-size: 2.7rem;
      }

      @media (min-width: 1400px) {
        font-size: 3.2rem;
      }
    }

    // Hand + "Contact us" stay together
    &__nav-last {
      align-items: center;
      display: flex;
      gap: 1.6rem;

      @include media(mobile) {
        flex-direction: column;
        gap: 0;
      }
    }

    &__nav-icon {
      display: block;
      flex-shrink: 0;
      max-height: 5.4rem;
      max-width: 2.5rem;
      transform: rotate(180deg);

      @include media(mobile) {
        margin-bottom: .8rem;
        margin-top: 1.7rem;
      }

      // Turned sideways the hand is as wide as it is tall: margins keep it clear of the text
      @include media(tablet-up) {
        margin-inline: 1.4rem;
        transform: rotate(90deg);
      }
    }

    &__bottom {
      display: grid;

			@include media(mobile) {
				column-gap: 2rem;
        grid-template-columns: repeat(2, auto);
        justify-content: space-between;
        row-gap: 3.7rem;
			}

			@include media(tablet-up) {
        align-items: end;
        grid-template-areas:
				"contact logo services"
				"contact logo services"
				"rights  logo link";
        grid-template-columns: 22.6% auto auto;
        row-gap: 4.7rem;
			}
    }

    :global(.contact) {
      @include media(mobile) {
        grid-column: 1 / -1;
      }

			@include media(tablet-up) {
        grid-area: contact;
        grid-row: 1 / 3;
        align-self: end;
      }
		}

    &__rights, &__bottom-link {
      color: var(--grey);
      font-weight: 500;
      line-height: 1.1;
		}

		&__rights {
      @include media(tablet-up) {
        grid-area: rights;
      }

      a {
        margin-left: .8rem;
        text-decoration: underline;
        text-underline-offset: .2em;
      }
		}

    &__bottom-link {
      transition: opacity .2s;

      @include media(tablet-up) {
        grid-area: link;
        justify-self: end;
      }

      &:hover {
        opacity: .8;
      }
    }
  }
</style>

