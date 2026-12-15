<script setup>
    defineProps({
        resumeLink: {
            type: String,
            default: '',
        },
        resumeLinkText: {
            type: String,
            default: '',
        },
        focus: {
            type: Array,
            default: () => [],
        },
    });
</script>

<template>
    <section id="about" class="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[3fr_2fr] md:px-10">
        <div>
            <BaseHeading>About me</BaseHeading>
            <div class="mt-8 text-xl leading-relaxed text-muted-foreground md:text-2xl md:leading-relaxed [&_p+p]:mt-5 [&_strong]:text-foreground">
                <slot></slot>
            </div>
            <a
                v-if="resumeLink && resumeLinkText"
                :href="resumeLink"
                download
                class="mt-9 inline-flex rounded-md bg-primary px-6 py-3 text-lg font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >{{ resumeLinkText }}</a>
        </div>
        <div class="rounded-2xl border border-border bg-card p-8">
            <h3 class="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Focus</h3>
            <ol class="mt-6 space-y-6">
                <li v-for="(step, index) in focus" :key="step.title" class="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span class="flex size-8 items-center justify-center rounded-full bg-signal text-sm font-bold text-primary-foreground">{{ index + 1 }}</span>
                    <div>
                        <p class="font-semibold">{{ step.title }}</p>
                        <p class="text-sm text-muted-foreground">{{ step.description }}</p>
                    </div>
                </li>
            </ol>
        </div>
    </section>
</template>
