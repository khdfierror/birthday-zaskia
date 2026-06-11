<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: 'Foto spesial',
  },
  caption: {
    type: String,
    default: '',
  },
  aspect: {
    type: String,
    default: 'aspect-[4/5]',
  },
  overlay: {
    type: Boolean,
    default: true,
  },
})

const imageMissing = ref(!props.src)

watch(
  () => props.src,
  (value) => {
    imageMissing.value = !value
  },
)
</script>

<template>
  <div
    :class="[
      'romantic-ring relative overflow-hidden rounded-[2rem] border border-white/75 bg-gradient-to-br from-butter/70 via-cream to-white',
      aspect,
    ]"
  >
    <img
      v-if="!imageMissing"
      :src="src"
      :alt="alt"
      class="h-full w-full object-cover"
      loading="lazy"
      @error="imageMissing = true"
    />

    <div v-if="overlay" class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

    <div
      v-if="imageMissing"
      class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_40%),linear-gradient(135deg,_rgba(246,211,101,0.85),_rgba(255,248,231,1)_55%,_rgba(244,182,166,0.55))] px-6 text-center"
    >
      <span class="rounded-full border border-white/75 bg-white/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-choco/75">
        Foto pilihan
      </span>
      <h3 class="font-display text-2xl leading-tight text-choco sm:text-3xl">{{ title }}</h3>
      <p class="max-w-xs text-sm leading-6 text-choco/70">
        {{ caption || 'Kalau fotonya belum masuk, nanti bagian ini bakal menampilkan momen terbaik kamu.' }}
      </p>
    </div>

    <slot />
  </div>
</template>
