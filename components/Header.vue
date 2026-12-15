<script setup>
    const navOpen = ref(false);

    const navigation = [
        { link: '/#about', linkText: 'About' },
        { link: '/#experience', linkText: 'Experience' },
        { link: '/#projects', linkText: 'Projects' },
        { link: '/#skills', linkText: 'Skills' },
        { link: '/#contact', linkText: 'Contact' },
    ];
</script>

<template>
    <header class="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-background/90 to-transparent px-6 py-5 md:px-10">
        <a href="/" class="text-lg font-extrabold tracking-tight">Benjamin<span class="text-signal">.</span></a>
        <nav class="hidden gap-8 text-lg text-muted-foreground md:flex">
            <a v-for="item in navigation" :key="item.link" :href="item.link" class="transition-colors hover:text-foreground">{{ item.linkText }}</a>
        </nav>
        <button
            type="button"
            aria-label="Menu"
            aria-controls="mobile-nav"
            :aria-expanded="navOpen"
            class="flex flex-col gap-1.5 md:hidden"
            @click="navOpen = !navOpen"
        >
            <span v-for="n in 3" :key="n" class="h-0.5 w-7 bg-foreground"></span>
        </button>
        <nav v-show="navOpen" id="mobile-nav" class="absolute inset-x-0 top-full flex flex-col gap-4 bg-card px-6 py-6 md:hidden">
            <a v-for="item in navigation" :key="item.link" :href="item.link" @click="navOpen = false">{{ item.linkText }}</a>
        </nav>
    </header>
</template>
