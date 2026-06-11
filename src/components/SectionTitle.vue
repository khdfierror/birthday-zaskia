<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  align: {
    type: String,
    default: 'left',
  },
})
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'">
    <p
      v-if="eyebrow"
      class="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-choco/75 shadow-card"
    >
      <span class="sparkle text-sm text-honey">✦</span>
      {{ eyebrow }}
    </p>

    <h2 class="font-display text-3xl leading-tight text-choco sm:text-4xl lg:text-5xl">
      {{ title }}
    </h2>

    <p v-if="description" class="mt-4 text-sm leading-7 text-choco/70 sm:text-base">
      {{ description }}
    </p>
  </div>
</template>
