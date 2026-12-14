<script lang="ts">
	import Field from '$lib/components/Field.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import preventDefault from '$lib/utils/preventDefault';
	import validEmail from '$lib/utils/validEmail';
	import { slide } from 'svelte/transition';
	import { onDestroy } from 'svelte';

	import openPopupForm from '$lib/stores/openPopupForm';
	import requestData from '$lib/stores/requestData';

	let date: string = $state('');
	let email: string = $state('');
	let name: string = $state('');
	let location: string = $state('');
	let phone: string = $state('');
	let message: string = $state('');

	let errors: string[] = $state([]);
	let errorMessage: string = $state('');
	let successMessage: string = $state('');
	let processing: boolean = $state(false);

	const submitUrl = '/api/contact';
	const fallbackEmail = 'hi@enreal.studio';

	const validate = () => {
		errors = [];

		if (date.trim() === '') {
			errors.push('date');
		}

		if (email.trim() === '' || !validEmail(email.trim())) {
			errors.push('email');
		}
	};

	const resetForm = () => {
		date = '';
		email = '';
		name = '';
		location = '';
		phone = '';
		message = '';
		errors = [];
	};

	const handleSubmit = async () => {
		if (processing) return;

		errorMessage = '';
		successMessage = '';

		validate();
		if (errors.length) return;

		if (!submitUrl) {
			errorMessage = `The form is not available right now. Please email us at ${fallbackEmail}.`;
			return;
		}

		processing = true;

		const formData = {
			date: date.trim(),
			email: email.trim(),
			name: name.trim(),
			location: location.trim(),
			phone: phone.trim(),
			message: message.trim(),
			packageDescription: $requestData.description,
			packagePrice: $requestData.totalPrice,
			packageCoverage: $requestData.coverage,
			packageAddons: $requestData.additionalFeatures
		};

		try {
			const response = await fetch(submitUrl, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json'
				},
				body: JSON.stringify(formData)
			});

			if (!response.ok) {
				throw new Error(`Form submission failed with status ${response.status}`);
			}

			successMessage = 'Thank you. Your message has been sent';
			resetForm();
			window.location.assign('/thank-you');
		} catch {
			errorMessage = `An error occurred while sending your message. Please try again or email us at ${fallbackEmail}.`;
		} finally {
			processing = false;
		}
	};

	onDestroy(() => {
		requestData.set({
			description: null,
			totalPrice: null,
			coverage: null,
			additionalFeatures: []
		});
	});
</script>

<div class="form">
	<div class="form__info">
		{#if $requestData.description}
			<div>{$requestData.description} - €{$requestData.totalPrice?.toLocaleString('en-US')}</div>
			{$requestData.coverage?.number}h coverage
			{#if $requestData.additionalFeatures.length},{/if}
			{#if $requestData.additionalFeatures.length}
				{$requestData.additionalFeatures.map((f: { name: string }) => f.name).join(', ')}
			{/if}
		{:else}
			<div>Tell us a bit about your plans using the form below - or just send us an email to <a href="mailto:hi@enreal.studio">hi@enreal.studio</a></div>
		{/if}
	</div>

	<form class="form__main" novalidate onsubmit={preventDefault(handleSubmit)}>
		<div class="form__fields">
			<Field
				inputType="text"
				label="Event date"
				className="half-width"
				name="date"
				placeholder="e.g. 14 June 2027"
				bind:value={date}
				error={errors.includes("date")}
				errorText="Please add your event date (an approximate one is fine)"
				required
			/>
			<Field
				inputType="text"
				label="Event location <i>(optional)</i>"
				className="half-width"
				name="location"
				placeholder="City or venue"
				bind:value={location}
				error={errors.includes("location")}
			/>
			<Field
				inputType="email"
				label="Email"
				name="email"
				autocomplete="email"
				placeholder="Email"
				bind:value={email}
				error={errors.includes("email")}
				errorText="Please enter a valid email address"
				required
			/>
			<Field
				inputType="text"
				label="Name"
				className="half-width"
				name="name"
				autocomplete="name"
				placeholder="Your full name"
				bind:value={name}
			/>
			<Field
				inputType="tel"
				label="Phone"
				className="half-width"
				name="phone"
				autocomplete="tel"
				placeholder="Optional, with country code"
				bind:value={phone}
			/>
			<Field
				inputType="textarea"
				label="Message <i>(optional)</i>"
				name="message"
				placeholder="Message"
				bind:value={message}
			/>
		</div>
		<div class="form__bottom">
			{#if processing}
				<div class="form__loader overlay">
					<Loader />
				</div>
			{/if}
			<button
				class="form__button"
				type="submit"
				disabled={processing}
			>
				<span class="form__button-label">
					Send request
				</span>
			</button>
		</div>
		{#if errorMessage}
			<div class="form__error-message" role="alert" transition:slide>
				{errorMessage}
			</div>
		{/if}
		{#if successMessage}
			<div class="form__success-message" role="status" transition:slide>
				{successMessage}
			</div>
		{/if}
	</form>
</div>

<style lang="scss">
  .form {

    &__info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 3rem;
      max-width: 47.3rem;

      :global(a) {
        font-style: italic;
        line-height: 1.3;
        text-decoration: underline;
      }
    }

    &__fields {
      display: flex;
      flex-wrap: wrap;
      //gap: 2.2rem 1.4rem;
      gap: 2rem 1.4rem;
      justify-content: space-between;
    }

    &__bottom {
      align-items: center;
      display: flex;
      gap: 2rem;
      justify-content: flex-end;
      padding-top: 2.2rem;
    }

    &__error-message,
    &__success-message {
      font-size: 1.7rem;
      padding: 1rem;
      text-align: center;
    }

    &__error-message {
      color: var(--error);
    }

    &__success-message {
      color: var(--success);
    }

    &__button {
      align-items: center;
      appearance: none;
      background-color: var(--black);
      border: 1px solid currentColor;
      border-radius: .5rem;
      box-shadow: none;
      color: var(--white);
      cursor: pointer;
      display: inline-flex;
      font: 500 1.7rem / 1 'Google Sans Flex', sans-serif;
      justify-content: center;
      max-width: 100%;
      // Same size as the shared Button component: width follows the label
      min-height: 4.2rem;
      outline: none;
      overflow: hidden;
      padding: 1.1rem 1.3rem;
      position: relative;
      text-align: center;
      text-decoration: none;
      transition: all .2s ease-out, background-color .2s, color .2s;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background-color: currentColor;
        opacity: .15;
        pointer-events: none;
        visibility: hidden;
      }

      &:not(:disabled),
      &:not(.disabled) {
        &:hover,
        &:focus {
          &::before {
            visibility: visible;
          }
        }
      }

      &:disabled {
        opacity: .5;
        pointer-events: none;
      }
    }

    &__button-label {
      position: relative;
      z-index: 1;
    }

    &__loader {
      align-items: center;
      display: flex;
      justify-content: center;
    }
  }
</style>


