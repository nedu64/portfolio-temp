<script setup>
    const route = useRoute()

    const { data } = await useAsyncData(route.path, () => {
        return queryCollection('projects').path(route.path).first()
    })

    const { data: projects } = await useAsyncData(() => queryCollection('projects').where('path', '<>', '/projects').all())
</script>
<template>
    <div class="mx-auto w-full max-w-7xl px-6 pb-28 pt-28 md:px-10 lg:pt-36">
        <BaseHeading heading-level="1">{{ data.heading ?? 'Projects' }}</BaseHeading>
        <p class="mt-4 max-w-2xl text-muted-foreground">{{ data.description }}</p>
        <BaseTags :tags="data.tags" class="mt-6" />
        <div class="mt-12 grid gap-5 sm:grid-cols-2">
            <BaseCard
                v-for="project in projects"
                :key="project.id"
                :heading="project.title"
                :image="project.meta.image"
                :copy="project.description"
                :link="project.path"
                :tags="project.tags"
            />
        </div>
    </div>
</template>
