<script lang="ts">
	interface Props {
		data?: ImageAttributes | null;
		alt?: string;
		sizes?: string;
		className?: string;
		priority?: boolean;
	}

	const { data, alt, sizes, className, priority = false }: Props = $props();
</script>

{#if data?.src || data?.srcset}
	<img
		src={data.src}
		srcset={data.srcset || undefined}
		width={data.width || undefined}
		height={data.height || undefined}
		sizes={sizes || data.sizes || undefined}
		alt={alt || data.alt || ''}
		loading={priority ? 'eager' : 'lazy'}
		fetchpriority={priority ? 'high' : undefined}
		decoding="async"
		class={className}
	/>
{/if}
