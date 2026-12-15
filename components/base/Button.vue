<script setup>
    const props = defineProps({
        link: {
            type: String,
            default: ''
        },
        text: {
            type: String,
            default: ''
        },
        style: {
            type: String,
            default: 'primary',
            validator: (propValue) => ['primary', 'secondary'].includes(propValue),
        },
        element: {
            type: String,
            default: 'link',
            validator: (propValue) => ['button', 'link'].includes(propValue),
        },
        target: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: ''
        }
    });

    const btnClass = computed(() => {
        const style = {
            'primary': 'bg-primary text-primary-foreground hover:opacity-85',
            'secondary': 'border border-border text-foreground hover:bg-primary hover:text-primary-foreground',
        }

        return `inline-block rounded-full px-6 py-3 text-sm font-semibold !no-underline transition disabled:opacity-70 ${style[props.style]}`;
    })
</script>
<template>
    <a v-if="element === 'link'" :href="link ?? ''" :class="btnClass" :target="target">
        {{ text ?? 'Link' }}
    </a>
    <button v-else :class="btnClass" :type="type">
        <span class="inline-flex items-center gap-1">
            <span>{{ text ?? 'Button' }}</span>
            <slot name="loading"></slot>
        </span>
    </button>
</template>