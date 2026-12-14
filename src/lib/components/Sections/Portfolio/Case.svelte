<script lang="ts">
	import MediaCard from '$lib/components/MediaCard.svelte';

	// Each case links to its own page (/portfolio/<slug>); hovering plays the clip or cycles the photos
	let { type, slug, video, image, date, category, title, place, location, hoveredImages, priority }: MediaCardProps = $props();

	let isHovered = $state(false);
</script>

<div
	class="case"
	role="group"
	onmouseenter={() => isHovered = true}
	onmouseleave={() => isHovered = false}
>
	<MediaCard
		{type}
		{slug}
		{video}
		{image}
		{date}
		{category}
		{title}
		{place}
		{location}
		{hoveredImages}
		{priority}
		play={isHovered}
	/>
</div>

<style lang="scss">
  .case {
    cursor: pointer;
  }
</style>
