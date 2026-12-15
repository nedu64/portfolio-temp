<script setup>
    defineProps({
        tags: {
            type: Array,
            default: () => [],
        },
    });
</script>

<template>
    <ul v-if="tags.length" class="flex flex-wrap gap-2">
        <li v-for="tag in tags" :key="tag" class="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{{ tag }}</li>
    </ul>
</template>
