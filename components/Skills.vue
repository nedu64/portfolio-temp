<script setup>
    defineProps({
        skills: {
            type: Array,
            default: () => [],
        },
    });
</script>

<template>
    <section id="skills" class="mx-auto max-w-7xl px-6 py-28 md:px-10">
        <BaseHeading>Skills</BaseHeading>
        <ul class="mt-10 flex flex-wrap gap-3">
            <li v-for="skill in skills" :key="skill" class="flex items-center gap-2 rounded-full border border-border px-5 py-2.5">
                <span class="size-1.5 rounded-full bg-signal"></span>{{ skill }}
            </li>
        </ul>
    </section>
</template>
