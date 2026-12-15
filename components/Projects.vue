<script setup>
    defineProps({
        projects: {
            type: Array,
            default: () => [],
        },
    });
</script>

<template>
    <section id="projects" class="border-t border-border bg-card/40">
        <div class="mx-auto max-w-7xl px-6 py-28 md:px-10">
            <BaseHeading>Projects</BaseHeading>
            <p class="mt-4 max-w-2xl text-muted-foreground">A selection from my GitHub.</p>
            <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <a
                    v-for="project in projects"
                    :key="project.link"
                    :href="project.link"
                    target="_blank"
                    rel="noreferrer"
                    class="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-signal"
                >
                    <span class="text-xs uppercase tracking-widest text-signal">{{ project.language }}</span>
                    <h3 class="mt-3 break-words text-xl font-bold">{{ project.name }}</h3>
                    <p class="mt-3 grow text-sm leading-relaxed text-muted-foreground">{{ project.description }}</p>
                    <span class="mt-6 text-sm font-medium">View on GitHub →</span>
                </a>
            </div>
            <div class="mt-12 flex justify-center">
                <BaseButton link="/projects" text="Read project write-ups" />
            </div>
        </div>
    </section>
</template>
