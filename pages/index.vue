<script setup>
const { data: home } = await useAsyncData(() => queryCollection('content').path('/').first())

useSeoMeta({
  title: home.value?.title,
  description: home.value?.description,
  ogTitle: home.value?.title,
  ogDescription: home.value?.description,
})
</script>

<template>
  <div>
    <Hero
      :heading="home.heading"
      :image="home.image"
      :roles="home.roles"
      :highlights="home.highlights"
    />
    <About
      :resume-link="home.resumeLink"
      :resume-link-text="home.resumeLinkText"
      :focus="home.focus"
    >
      <ContentRenderer :value="home.body" />
    </About>
    <Experience />
    <Projects :projects="home.githubProjects" />
    <Skills :skills="home.skills" />
    <Contact />
  </div>
</template>
