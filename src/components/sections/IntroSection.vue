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
  <section class="section-anchor section-pad" id="intro">
    <div class="container-shell">
      <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
        <SectionTitle
          :eyebrow="content.eyebrow"
          :title="content.title"
          :description="content.description"
        />

        <div class="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <article
            v-for="card in content.cards"
            :key="card.title"
            class="glass-card relative overflow-hidden p-5 sm:p-6"
          >
            <div class="absolute right-0 top-0 h-16 w-16 rounded-bl-[2rem] bg-butter/25" />
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-honey">Catatan kecil</p>
            <h3 class="mt-3 font-display text-2xl text-choco">{{ card.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-choco/70">{{ card.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
