<script lang="ts">

  interface Props {
	  inputType?: any;
	  label?: string;
	  className?: string;
    value?: string;
	  required?: boolean;
    error?: boolean;
	  placeholder?: string;
	  name?: string;
	  autocomplete?: HTMLInputElement['autocomplete'];
	  /** Shown (and announced) when error is true */
	  errorText?: string;
  }

  let { inputType, label, className, placeholder, name, autocomplete, errorText, value = $bindable(''), required, error }: Props = $props();

  const type = $derived(inputType?.toLowerCase());
  const visible = $derived(type && ['text', 'email', 'textarea', 'tel'].includes(type))

	const id = $props.id();
	const errorId = `${id}-error`;
</script>

{#if visible}
	<div class={`field ${className} ${error ? 'error' : ''}`}>
    {#if label}
      <label class="field__label" for={id}>{@html label}{required ? ' *' : ''}</label>
    {/if}
    {#if type === 'textarea'}
      <textarea
				{id}
				{name}
				bind:value={value}
				class="field__textarea"
				{placeholder}
			></textarea>
    {:else}
      <input
        {id}
				{type}
				{name}
				{autocomplete}
				bind:value={value}
        class="field__input"
        {required}
				aria-invalid={error ? 'true' : undefined}
				aria-describedby={error && errorText ? errorId : undefined}
				{placeholder}
      />
    {/if}
    {#if error && errorText}
      <div class="field__error" id={errorId}>{errorText}</div>
    {/if}
  </div>
{/if}

<style lang="scss">
  .field {
    width: 100%;

		&.half-width {
			@include media(tablet-up) {
        width: calc(50% - .7rem);
			}
		}

		&__label {
      display: inline-block;
      line-height: 1;
      margin-bottom: .9rem;

			.error & {
        color: var(--error);
			}
		}

		&__error {
			color: var(--error);
			font-size: 1.4rem;
			margin-top: .6rem;
		}

		&__input,
		&__textarea {
      border: 1px solid currentColor;
      border-radius: .5rem;
      display: block;
      padding: 1.8rem 1.3rem;
      width: 100%;

			&:focus {
				box-shadow: none;
				outline: none;
			}

			&::placeholder {
				color: #9E9E9E;
			}
		}

		&__input {
			-moz-appearance: textfield;
			appearance: textfield;
			height: 5rem;

			&::-webkit-outer-spin-button,
			&::-webkit-inner-spin-button {
				-webkit-appearance: none;
				appearance: none;
				margin: 0;
			}

      .error & {
        color: var(--error);
      }
		}

		&__textarea {
			height: 10rem;
			overflow: auto;
			resize: none;
      padding-top: 1.3rem;
		}
	}
</style>