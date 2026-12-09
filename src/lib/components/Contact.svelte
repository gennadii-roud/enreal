<script lang="ts">
	interface Props {
		opened?: boolean;
		contactData?: ContactDataProps[];
	}

	let { opened = $bindable(false), contactData }: Props = $props();
</script>

<div class="contact">
	{#if contactData?.length}
		{#each contactData as item}
			<div class="contact__item">
				<p class="contact__label">{item.label}</p>
				<div class="contact__links">
					{#each item.links as link (link.linkLabel)}
						{#if !link.url}
							<span>{link.linkLabel}</span>
						{:else if link.url.startsWith('http')}
							<a href={link.url} onclick={() => opened = false} target="_blank" rel="noopener noreferrer">{link.linkLabel}</a>
						{:else}
							<a href={link.url} onclick={() => opened = false}>{link.linkLabel}</a>
						{/if}
					{/each}
				</div>
			</div>
		{/each}
	{/if}
</div>

<style lang="scss">
  .contact {
    display: grid;
    gap: 2.2rem;

    &__item {
      font-weight: 500;
      line-height: 1.1;
    }

    &__label {
      color: var(--grey);
      margin-bottom: .7rem;
    }

    &__links {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
  }
</style>

