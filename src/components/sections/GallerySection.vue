<script setup>
import { ref } from 'vue'
import PhotoFrame from '../PhotoFrame.vue'
import SectionTitle from '../SectionTitle.vue'

defineProps({
  content: {
    type: Object,
    required: true,
  },
  photos: {
    type: Array,
    required: true,
  },
})

const selectedPhoto = ref(null)

const deckClasses = [
  'gallery-stack-card gallery-stack-card-left',
  'gallery-stack-card gallery-stack-card-center',
  'gallery-stack-card gallery-stack-card-right',
]
</script>

<template>
  <section id="gallery" class="section-anchor section-pad">
    <div class="container-shell">
      <SectionTitle
        :eyebrow="content.eyebrow"
        :title="content.title"
        :description="content.description"
        align="center"
      />

      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <span class="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-choco/65 shadow-card">
          3 foto pilihan
        </span>
        <span class="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-choco/65 shadow-card">
          Kartu kenangan
        </span>
        <span class="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-choco/65 shadow-card">
          Ketuk untuk melihat
        </span>
      </div>

      <div class="gallery-stage mt-12 hidden lg:block">
        <button
          v-for="(photo, index) in photos"
          :key="photo.id"
          type="button"
          :class="['group text-left', deckClasses[index] ?? 'gallery-stack-card gallery-stack-card-center']"
          @click="selectedPhoto = photo"
        >
          <PhotoFrame
            :src="photo.src"
            :alt="photo.alt"
            :title="photo.fallbackTitle"
            :caption="photo.caption"
            aspect="aspect-[4/5]"
          >
            <div class="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <div class="rounded-[1.4rem] border border-white/70 bg-black/20 px-4 py-3 backdrop-blur-sm transition group-hover:bg-black/35">
                <p class="text-sm font-medium text-white">{{ photo.caption }}</p>
              </div>
            </div>
          </PhotoFrame>
        </button>
      </div>

      <div class="mt-10 grid gap-4 lg:hidden">
        <button
          v-for="photo in photos"
          :key="photo.id"
          type="button"
          class="group text-left transition hover:-translate-y-1"
          @click="selectedPhoto = photo"
        >
          <PhotoFrame
            :src="photo.src"
            :alt="photo.alt"
            :title="photo.fallbackTitle"
            :caption="photo.caption"
            aspect="aspect-[4/5]"
          >
            <div class="absolute inset-x-0 bottom-0 p-4">
              <div class="rounded-[1.4rem] border border-white/70 bg-black/20 px-4 py-3 backdrop-blur-sm transition group-hover:bg-black/35">
                <p class="text-sm font-medium text-white">{{ photo.caption }}</p>
              </div>
            </div>
          </PhotoFrame>
        </button>
      </div>
    </div>

    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="selectedPhoto"
        class="fixed inset-0 z-50 flex items-center justify-center bg-choco/65 px-4 py-6 backdrop-blur-sm"
        @click.self="selectedPhoto = null"
      >
        <div class="w-full max-w-4xl rounded-[2rem] border border-white/20 bg-white/95 p-4 shadow-soft sm:p-6">
          <div class="mb-4 flex items-center justify-between gap-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-honey">Lihat lebih dekat</p>
              <h3 class="mt-1 font-display text-2xl text-choco sm:text-3xl">
                {{ selectedPhoto.fallbackTitle }}
              </h3>
            </div>

            <button
              type="button"
              class="rounded-full border border-choco/10 bg-cream px-4 py-2 text-sm font-semibold text-choco transition hover:bg-butter/25"
              @click="selectedPhoto = null"
            >
              Tutup
            </button>
          </div>

          <PhotoFrame
            :src="selectedPhoto.src"
            :alt="selectedPhoto.alt"
            :title="selectedPhoto.fallbackTitle"
            :caption="selectedPhoto.caption"
            aspect="aspect-[4/5] md:aspect-[16/10]"
            :overlay="false"
          />

          <p class="mt-4 text-sm leading-7 text-choco/70 sm:text-base">
            {{ selectedPhoto.caption }}
          </p>
        </div>
      </div>
    </transition>
  </section>
</template>
