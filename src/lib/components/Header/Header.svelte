<script lang="ts">
	import HeaderNav from '$lib/components/Header/HeaderNav.svelte';
	import MenuButton from '$lib/components/Header/MenuButton.svelte';
	import MenuMobile from '$lib/components/Header/MenuMobile.svelte';
	import NoScroll from '$lib/components/NoScroll.svelte';
	import ContactForm from '$lib/components/Sections/ContactForm/ContactForm.svelte';
	import PopupForm from '$lib/components/PopupForm.svelte';

	import { mainNav } from '$lib/data/mainNav';
	import { contactData } from '$lib/data/contactData';

	import logo from '$lib/svg/logo.svg?raw';
  import logoMobile from '$lib/svg/logo-mobile.svg?raw';
  import logoMinified from '$lib/svg/logo-minified.svg?raw';

	import openPopupForm from '$lib/stores/openPopupForm';

  import {scrollDisabled} from '$lib/components/NoScroll.svelte';

  interface Props {
    logoDark?: boolean;
    /** "Back to the list" link shown next to the logo on inner pages (a case, an article) */
    back?: { url: string; label: string };
  }

  let { logoDark = false, back }: Props = $props();

  const maxScroll = 30;
	const minScale = 0.3;

	let mobileMenuOpened: boolean = $state(false);
	let scrollTop: number = $state(0);
	let logoScale: number = $state(1);
  let headerMinified = $state(false);
  let showMinifiedLogo = $state(false);

	$effect(() => {
		const progress = Math.min(scrollTop / maxScroll, 1);
		logoScale = Math.min(1, 1 - (progress * (1 - minScale)));
	});

  $effect(() => {
    if(scrollTop > 10) {
      headerMinified = true;
    } else {
      if($scrollDisabled) return;
      headerMinified = false;
    } 
    if(scrollTop >= maxScroll) {
      showMinifiedLogo = true;
    } else {
      if($scrollDisabled) return;
      showMinifiedLogo = false;
    }
  });
</script>

<svelte:window bind:scrollY={scrollTop} />

<header
	class="header"
	class:header-mobile-menu={mobileMenuOpened}
  class:header-minified={headerMinified}
  class:logo-dark={logoDark}
>
	<div class="center">
		<div class="header__inner">	  
      <a href="/" class="header__logo-container" aria-label="Go to homepage">
        <div
			  	class="header__logo-main"
			  	class:filled={mobileMenuOpened}
          class:hidden={showMinifiedLogo}
			  	style="--logo-scale: {logoScale}"
			  >      
	        <div class="header__logo hide-laptop-up">
	        	{@html logoMobile}
	        </div>
	        <div class="header__logo hide-tablet-down">
	        	{@html logo}
	        </div>    
			  </div>

        <div class="header__logo-minified" class:visible={showMinifiedLogo}>{@html logoMinified}</div>
      </a>  

      {#if back}
        <a href={back.url} class="header__back hide-mobile" class:minified={showMinifiedLogo}>← {back.label}</a>
      {/if}
        
			<div class="header__actions">
				{#if !mobileMenuOpened}
					<a href="/contact" class="header__contact hide-tablet-up">contact</a>
				{/if}
				<MenuButton bind:opened={mobileMenuOpened} />
			</div>
			<HeaderNav {mainNav} />
		</div>
	</div>
</header>

{#if mobileMenuOpened}
	<NoScroll />
	<MenuMobile bind:opened={mobileMenuOpened} {mainNav} {contactData}/>
{/if}

{#if $openPopupForm}
	<PopupForm
    onclose={() => openPopupForm.set(false)}
  >
		<ContactForm
			title="Contact us"
		/>
	</PopupForm>
{/if}

<style lang="scss">
  .header {
    left: 0;
    position: fixed;
    right: 0;
    top: 1rem;
    pointer-events: none;
    transition: top .2s .2s;
    z-index: 999;

    &.header-minified {
      @include media(tablet-down) {
        top: -1rem;
      }

      :global(.header-nav) {
        @include media(laptop-up) {
          transform: translateY(0);
        }
      }
    }

    &.logo-dark {
      .header__logo {
        :global(svg path) {
          fill: var(--black);
        }
      }
    }

    &__inner {
      align-items: flex-end;
      display: flex;
      justify-content: space-between;
      position: relative;

      @include media(laptop-up) {
        align-items: flex-start;
      }

      :global(.header-nav) {
        transition: transform .2s;

        @include media(laptop-up) {
          transform: translateY(2rem);
        }
      }
    }

    &__actions {
      display: flex;
      gap: .6rem;
    }

    // Same look as the nav buttons. Sits right of the full logo where there is room (wide screens),
    // and moves next to the small logo once the page scrolls
    &__back {
      align-items: center;
      background-color: rgba(235, 235, 235, 0.55);
      -webkit-backdrop-filter: blur(20px) saturate(160%);
      backdrop-filter: blur(20px) saturate(160%);
      border-radius: .5rem;
      display: inline-flex;
      font-weight: 700;
      left: 54rem;
      line-height: 1;
      min-height: 4.6rem;
      opacity: 1;
      padding: .9rem 1.3rem;
      pointer-events: auto;
      position: absolute;
      top: 0;
      transition: left .2s, opacity .2s, transform .2s;
      white-space: nowrap;

      @include media(tablet-up) {
        left: 41rem;
      }

      @include media(laptop-up) {
        left: 53rem;
        transform: translateY(2rem);
      }

      // Not enough room between the full logo and the nav below 1400px: show it only once the small logo is in
      @media (max-width: 1399px) {
        &:not(.minified) {
          opacity: 0;
          pointer-events: none;
        }
      }

      &.minified {
        left: 6.4rem;
        transform: translateY(0);

        @include media(laptop-up) {
          left: 11.4rem;
        }
      }

      &:hover {
        opacity: .8;
      }
    }

    &__contact {
      align-items: center;
      appearance: none;
      background-color: var(--black);
      border: none;
      border-radius: .5rem;
      color: var(--white);
      cursor: pointer;
      display: inline-flex;
      font-weight: 700;
      justify-content: center;
      line-height: 1;
      margin-bottom: .3rem;
      min-height: 4.6rem;
      padding: .9rem 1.3rem;
      pointer-events: auto;
    }

    &__logo-container {
			align-items: flex-end;
      display: inline-flex;
      position: relative;

      @include media(tablet-down) {
        height: 6.4rem;
        width: 38.4rem;
      }
    }

    &__logo-main {
      display: inline-flex;   
      pointer-events: auto;     

      @include media(tablet-down) {
        margin-right: 1.5rem;     
        transition: opacity .2s .2s;
        position: absolute;
        //top: 0.7rem;
      }

      @include media(laptop-up) {
        height: 14.7rem;
        position: relative;
        width: 50.7rem;
     
        // Small laptops: a slightly smaller logo leaves room for the seven nav links
        @media (max-width: 1279px) {
          height: 11.6rem;
          width: 40rem;
        }

        transform: scale(var(--logo-scale));
        transform-origin: left top;
        transition: transform 0.2s ease-out, opacity 0.2s;
      }

      &.filled {
        :global(svg path) {
          fill: var(--black);
        }
      }

      &.hidden {
        opacity: 0;
	      pointer-events: none;
        // position: absolute;
        
        @include media(tablet-down)  {
          transition: opacity 0s;
        }
      }
    }

    &__logo-minified {
      align-self: flex-end;
      background-color: rgba(235, 235, 235, 0.55);
      -webkit-backdrop-filter: blur(20px) saturate(160%);
      backdrop-filter: blur(20px) saturate(160%);
      border-radius: 0.5rem;
      margin-bottom: 0.3rem;
      padding: 0.9rem 0.8rem; // 4.6rem tall, same as the other header buttons

      position: absolute;
	    top: 3.5rem;
	    transform: translateY(-50%) scale(0.9);
	    opacity: 0;
	    pointer-events: none;
	    transition: opacity 0.2s 0s ease, transform 0.2s ease, left .2s;

      @include media(tablet-down) {
        left: -10rem;
      }

      &.visible {
        opacity: 1;
	      transform: translateY(-50%) scale(1);
	      pointer-events: auto;
        top: 3.8rem;
        transition: opacity 0.3s ease, left .2s .1s;

        @include media(tablet-down) {
          left: 0;
        }

        @include media(laptop-up) {
          top: 2.3rem;
          transition: opacity 0.3s 0.2s ease;
        }
      }

      :global(svg path) {
        fill: var(--black);
      }
    }

    &__logo {
      @include media(laptop-up) {
        inset: 0;
        position: absolute;
      }

      :global {
        svg {
          display: block;
          height: 100%;
          width: 100%;

          path {
            fill: var(--white);
          }
        }
      }
    }
  }
</style>