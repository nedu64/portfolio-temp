<script setup>
    /** Props definition */

	defineProps({
		/** Which heading is rendered? h1, h2, h3, etc... */
        headingLevel: {
            type: [Number, String],
            default: 2,
            validator: (propValue) => [1, 2, 3, 4, 5, 6].includes(parseInt(propValue)),
        },
        /** Used to set the id attr */
        id: {
            type: String,
            default: '',
            required: false,
        },
	});
</script>

<template>
    <component
		:is="`h${headingLevel}`"
		:id="id || undefined"
		class="text-5xl font-bold md:text-6xl"
	>
        <!-- @slot The main content slot -->
        <slot />
	</component>
</template>