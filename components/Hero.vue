<script setup>
    const props = defineProps({
        heading: {
            type: String,
            default: '',
        },
        image: {
            type: String,
            default: '',
        },
        roles: {
            type: Array,
            default: () => [],
        },
        highlights: {
            type: Array,
            default: () => [],
        },
    });

    const typed = ref('');
    let timer;

    /** Types each role out, pauses, deletes it, then moves on to the next one. */
    const startTyping = () => {
        let roleIndex = 0;
        let length = 0;
        let deleting = false;

        const tick = () => {
            const role = props.roles[roleIndex];
            length += deleting ? -1 : 1;
            typed.value = role.slice(0, length);

            let delay = deleting ? 40 : 90;
            if (!deleting && length >= role.length) {
                deleting = true;
                delay = 1600;
            } else if (deleting && length <= 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % props.roles.length;
            }
            timer = setTimeout(tick, delay);
        };

        tick();
    };

    onMounted(() => {
        if (!props.roles.length) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            typed.value = props.roles[0];
            return;
        }
        startTyping();
    });

    onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
    <section id="top" class="relative flex min-h-screen items-end overflow-hidden pb-24 md:items-center md:pb-0">
        <img
            v-if="image"
            :src="image"
            :alt="heading"
            class="portrait absolute inset-x-0 top-0 h-3/4 w-full object-cover object-top opacity-80 contrast-[1.1] grayscale md:inset-0 md:left-auto md:h-full md:w-3/5"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent md:bg-gradient-to-r md:from-background md:via-background/70 md:to-background/10"></div>
        <div class="relative mx-auto w-full max-w-7xl px-6 md:px-10">
            <h1 class="max-w-min text-5xl font-extrabold tracking-tight md:text-8xl">{{ heading }}</h1>
            <p class="mt-5 h-10 text-2xl font-medium md:text-4xl">
                <span class="sr-only">{{ roles.join(', ') }}</span>
                <span aria-hidden="true">{{ typed }}<span class="caret">|</span></span>
            </p>
            <ul class="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium uppercase tracking-[0.2em] md:text-sm">
                <li v-for="highlight in highlights" :key="highlight" class="flex items-center gap-2">
                    <span class="size-2 rounded-full bg-signal"></span>{{ highlight }}
                </li>
            </ul>
            <div class="mt-10 flex gap-3">
                <a
                    v-for="item in socialLinks"
                    :key="item.link"
                    :href="item.link"
                    target="_blank"
                    rel="noreferrer"
                    class="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                >{{ item.label }}</a>
            </div>
        </div>
    </section>
</template>

<style scoped>
    .portrait {
        -webkit-mask-image: radial-gradient(ellipse 62% 70% at 50% 42%, #000 45%, transparent 80%);
        mask-image: radial-gradient(ellipse 62% 70% at 50% 42%, #000 45%, transparent 80%);
    }
</style>
