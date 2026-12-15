<script setup>
    const { data: experience } = await useAsyncData('experience', () => queryCollection('experience').all())
</script>

<template>
    <section id="experience" class="border-t border-border">
        <div class="mx-auto max-w-7xl px-6 py-28 md:px-10">
            <BaseHeading>Experience</BaseHeading>
            <p class="mt-4 max-w-3xl text-muted-foreground">Where I have worked and what I was responsible for.</p>
            <ol class="mt-14">
                <li v-for="(job, index) in experience" :key="job.id" class="flex gap-5 md:gap-10">
                    <div class="w-24 shrink-0 pt-0.5 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground md:w-44 md:text-xs">
                        {{ job.period }}
                    </div>
                    <div class="relative w-px shrink-0" :class="{ 'bg-border': index < experience.length - 1 }">
                        <span class="absolute -left-[5px] top-1 size-[11px] rounded-full bg-signal ring-4 ring-background"></span>
                    </div>
                    <div class="min-w-0" :class="index < experience.length - 1 ? 'pb-14' : 'pb-1'">
                        <h3 class="text-xl font-bold md:text-2xl">{{ job.title }}</h3>
                        <p class="mt-1 text-sm font-medium uppercase tracking-[0.12em] text-signal">{{ job.company }}</p>
                        <ContentRenderer :value="job.meta.body" class="mt-3 max-w-xl leading-relaxed text-muted-foreground" />
                    </div>
                </li>
            </ol>
        </div>
    </section>
</template>
