<script setup>
import SectionTitle from '../SectionTitle.vue'

defineProps({
  content: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="section-anchor section-pad" id="reasons">
    <div class="container-shell">
      <SectionTitle
        :eyebrow="content.eyebrow"
        :title="content.title"
        :description="content.description"
        align="center"
      />

      <div class="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="(item, index) in content.items"
          :key="item"
          class="glass-card relative overflow-hidden p-6"
        >
          <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-butter via-honey to-peach" />
          <div class="flex items-start gap-4">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-butter/35 font-display text-2xl text-choco">
              {{ String(index + 1).padStart(2, '0') }}
            </div>

            <p class="pt-1 text-sm leading-7 text-choco/75 sm:text-base">
              {{ item }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
