<script setup>
    const route = useRoute()

    const { data } = await useAsyncData(route.path, () => {
        return queryCollection('projects').path(route.path).first()
    })

    const heading = computed(() => {
        return data.value.heading?.length ? data.value.heading : data.value.title
    })
    
</script>
<template>
    <article class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 pb-28 pt-28 md:px-10 lg:gap-10 lg:pt-36">
        <a href="/projects" class="text-sm text-muted-foreground transition-colors hover:text-foreground">← All projects</a>
        <img :src="data.meta.image" alt="" class="w-full rounded-2xl object-contain" />
        <div class="flex flex-col gap-5">
            <h1 class="text-3xl font-bold md:text-5xl">{{ heading }}</h1>
            <BaseTags :tags="data.tags" />
        </div>
        <hr class="border-border" />
        <ContentRenderer v-if="data" :value="data" class="prose prose-invert max-w-none lg:text-lg" />
    </article>
</template>
