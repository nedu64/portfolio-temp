<script setup>

   defineProps({
		heading: {
			type: String,
			default: '',
		},
        image: {
            type: String,
            default: ''
        },
		copy: {
			type: String,
			default: '',
		},
		link: {
			type: String,
			default: '',
		},
		tags: {
			type: Array,
			default: () => [],
		},
	});

</script>

<template>
    <a :href="link" class="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-signal">
        <img v-if="image" :src="image" alt="" class="h-40 w-full object-cover md:h-64" />
        <div class="flex grow flex-col p-6">
            <h2 class="break-words text-xl font-bold">{{ heading }}</h2>
            <p class="mt-3 grow text-sm leading-relaxed text-muted-foreground">{{ copy }}</p>
            <BaseTags :tags="tags" class="mt-6" />
        </div>
    </a>
</template>
