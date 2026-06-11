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
  <section id="letter" class="section-anchor section-pad">
    <div class="container-shell">
      <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        <SectionTitle
          :eyebrow="content.eyebrow"
          :title="content.title"
          :description="content.description"
        />

        <div class="glass-card relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div class="absolute -left-3 top-4 font-display text-8xl leading-none text-butter/30">“</div>
          <div class="absolute -bottom-8 right-4 font-display text-8xl leading-none text-butter/30">”</div>

          <div class="relative space-y-5">
            <p
              v-for="paragraph in content.paragraphs"
              :key="paragraph"
              class="text-sm leading-8 text-choco/75 sm:text-base"
            >
              {{ paragraph }}
            </p>

            <div class="flex flex-wrap gap-3 pt-2">
              <span
                v-for="wish in content.wishes"
                :key="wish"
                class="rounded-full border border-butter/45 bg-butter/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-choco/70"
              >
                {{ wish }}
              </span>
            </div>

            <p class="pt-2 font-display text-2xl text-choco/85">
              {{ content.signature }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
