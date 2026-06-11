<script setup>
import { ref } from 'vue'
import SectionTitle from '../SectionTitle.vue'

defineProps({
  content: {
    type: Object,
    required: true,
  },
})

const open = ref(false)
</script>

<template>
  <section id="surprise" class="section-anchor section-pad">
    <div class="container-shell">
      <div class="glass-card relative overflow-hidden px-6 py-10 text-center sm:px-8 sm:py-12">
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_35%),radial-gradient(circle_at_bottom,_rgba(244,182,166,0.18),_transparent_30%)]" />
        <div class="relative z-10">
          <SectionTitle
            :eyebrow="content.eyebrow"
            :title="content.title"
            :description="content.description"
            align="center"
          />

          <button
            type="button"
            class="mt-8 inline-flex items-center justify-center rounded-full bg-choco px-8 py-4 text-sm font-semibold text-cream shadow-card transition hover:-translate-y-0.5 hover:bg-choco/90 sm:text-base"
            @click="open = true"
          >
            {{ content.buttonLabel }}
          </button>
        </div>
      </div>
    </div>

    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-choco/70 px-4 py-6 backdrop-blur-sm"
        @click.self="open = false"
      >
        <div class="glass-card relative w-full max-w-2xl overflow-hidden p-6 sm:p-8">
          <div class="confetti pointer-events-none absolute inset-0 overflow-hidden">
            <span v-for="index in 6" :key="index" />
          </div>

          <div class="relative z-10">
            <p class="text-xs font-semibold uppercase tracking-[0.24em] text-honey">Pesan kecil</p>
            <h3 class="mt-2 font-display text-3xl text-choco sm:text-4xl">
              {{ content.modalTitle }}
            </h3>

            <div class="mt-6 space-y-4 text-left">
              <p
                v-for="line in content.modalLines"
                :key="line"
                class="text-sm leading-8 text-choco/75 sm:text-base"
              >
                {{ line }}
              </p>
            </div>

            <button
              type="button"
              class="mt-8 inline-flex items-center justify-center rounded-full border border-choco/10 bg-butter/30 px-6 py-3 text-sm font-semibold text-choco transition hover:bg-butter/45"
              @click="open = false"
            >
              {{ content.closeLabel }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>
