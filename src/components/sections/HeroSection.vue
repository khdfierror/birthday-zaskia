<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import PhotoFrame from '../PhotoFrame.vue'

const props = defineProps({
  content: {
    type: Object,
    required: true,
  },
  birthday: {
    type: Object,
    required: true,
  },
  heroPhoto: {
    type: Object,
    required: true,
  },
  accentPhotos: {
    type: Array,
    default: () => [],
  },
  shortName: {
    type: String,
    default: 'Zaskia',
  },
})

const now = ref(new Date())
let timer = null

const isBirthday = computed(() => {
  const date = now.value
  return date.getMonth() + 1 === props.birthday.month && date.getDate() === props.birthday.day
})

const targetDate = computed(() => {
  const date = new Date(now.value)
  const year = date.getFullYear()
  const candidate = new Date(year, props.birthday.month - 1, props.birthday.day, 0, 0, 0)

  if (isBirthday.value || date < candidate) {
    return candidate
  }

  return new Date(year + 1, props.birthday.month - 1, props.birthday.day, 0, 0, 0)
})

const countdownItems = computed(() => {
  if (isBirthday.value) {
    return []
  }

  const diff = Math.max(targetDate.value.getTime() - now.value.getTime(), 0)
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return [
    { label: 'Hari', value: String(days).padStart(2, '0') },
    { label: 'Jam', value: String(hours).padStart(2, '0') },
    { label: 'Menit', value: String(minutes).padStart(2, '0') },
    { label: 'Detik', value: String(seconds).padStart(2, '0') },
  ]
})

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})
</script>

<template>
  <header class="relative isolate overflow-hidden pb-10 pt-6 sm:pb-14 sm:pt-8 lg:pb-20">
    <div class="pointer-events-none absolute inset-0">
      <div class="float-slow absolute left-[-5rem] top-10 h-40 w-40 rounded-full bg-butter/50 blur-3xl sm:h-56 sm:w-56" />
      <div class="float-delay absolute right-[-4rem] top-20 h-52 w-52 rounded-full bg-peach/35 blur-3xl sm:h-72 sm:w-72" />
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-honey/50 to-transparent" />
    </div>

    <div class="container-shell">
      <div class="glass-card soft-grid relative overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-butter via-honey to-peach" />

        <div class="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div class="fade-up relative z-10">
            <p class="mb-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-choco/75 shadow-card">
              <span class="sparkle text-sm text-honey">✦</span>
              {{ content.eyebrow }}
            </p>

            <h1 class="max-w-3xl font-display text-4xl leading-[1.05] text-choco sm:text-5xl lg:text-7xl">
              {{ content.title }}
            </h1>

            <p class="mt-5 max-w-2xl text-base leading-8 text-choco/75 sm:text-lg">
              {{ content.subtitle }}
            </p>

            <p class="mt-4 max-w-2xl text-sm leading-7 text-choco/65 sm:text-base">
              {{ content.description }}
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                :href="content.primaryCta.href"
                class="inline-flex items-center justify-center rounded-full bg-choco px-6 py-3 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-choco/90"
              >
                {{ content.primaryCta.label }}
              </a>
              <a
                :href="content.secondaryCta.href"
                class="inline-flex items-center justify-center rounded-full border border-choco/10 bg-white/70 px-6 py-3 text-sm font-semibold text-choco transition hover:-translate-y-0.5 hover:bg-white"
              >
                {{ content.secondaryCta.label }}
              </a>
            </div>

            <div class="mt-8 flex flex-wrap gap-3">
              <span
                v-for="highlight in content.highlights"
                :key="highlight"
                class="inline-flex items-center rounded-full border border-white/80 bg-white/65 px-4 py-2 text-xs font-medium text-choco/75 shadow-card sm:text-sm"
              >
                {{ highlight }}
              </span>
            </div>

            <div class="mt-8 rounded-[1.75rem] border border-white/80 bg-white/65 p-5 shadow-card sm:p-6">
              <div v-if="isBirthday" class="space-y-3 text-left">
                <p class="text-xs font-semibold uppercase tracking-[0.24em] text-honey">Hari spesial kamu</p>
                <h2 class="font-display text-2xl text-choco sm:text-3xl">
                  Hari ini hari kamu, {{ shortName }} 🎉
                </h2>
                <p class="text-sm leading-7 text-choco/70 sm:text-base">
                  Semoga dari detik pertama sampai malam nanti, semuanya penuh hal baik dan orang-orang yang bikin kamu merasa disayang.
                </p>
              </div>

              <div v-else>
                <p class="text-xs font-semibold uppercase tracking-[0.24em] text-honey">
                  Menuju 12 Juni
                </p>

                <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div
                    v-for="item in countdownItems"
                    :key="item.label"
                    class="rounded-[1.5rem] border border-white/80 bg-vanilla/90 p-4 text-center"
                  >
                    <p class="font-display text-3xl text-choco sm:text-4xl">{{ item.value }}</p>
                    <p class="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-choco/55">
                      {{ item.label }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="fade-up relative z-10 lg:justify-self-end">
            <div class="absolute -left-2 -top-2 hidden rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-medium text-choco/70 shadow-card sm:block">
              manis banget di foto ini ✨
            </div>

            <div class="scene-3d relative mx-auto w-full max-w-[32rem] px-3 pb-8 pt-6 sm:px-6 lg:px-0">
              <div class="float-slow absolute left-6 top-4 h-16 w-16 rounded-full bg-butter/55 blur-2xl" />
              <div class="float-delay absolute bottom-10 right-4 h-20 w-20 rounded-full bg-peach/40 blur-2xl" />

              <div
                v-for="(photo, index) in accentPhotos"
                :key="photo.id"
                :class="[
                  'floating-card float-card-3d',
                  index === 0 ? 'floating-card-left' : 'floating-card-right hidden sm:block',
                ]"
              >
                <PhotoFrame
                  :src="photo.src"
                  :alt="photo.alt"
                  :title="photo.fallbackTitle"
                  :caption="photo.caption"
                  aspect="aspect-[3/4]"
                  :overlay="false"
                >
                  <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-transparent" />
                </PhotoFrame>
              </div>

              <div class="hero-main-card float-card-3d relative z-20">
                <PhotoFrame
                  :src="heroPhoto.src"
                  :alt="heroPhoto.alt"
                  :title="heroPhoto.fallbackTitle"
                  :caption="heroPhoto.caption"
                  aspect="aspect-[4/5] sm:aspect-[5/6] lg:w-[30rem]"
                  :overlay="false"
                >
                  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.65),_transparent_34%),linear-gradient(180deg,_transparent_0%,_rgba(0,0,0,0.12)_100%)]" />

                  <div class="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <div class="rounded-[1.5rem] border border-white/80 bg-white/72 px-4 py-4 backdrop-blur-sm">
                      <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-honey">
                        Foto pilihan
                      </p>
                      <p class="mt-2 text-sm leading-6 text-choco/75 sm:text-base">
                        {{ heroPhoto.caption }}
                      </p>
                    </div>
                  </div>
                </PhotoFrame>
              </div>

              <div class="absolute -bottom-1 left-1/2 z-30 w-full max-w-[16rem] -translate-x-1/2 px-3 sm:max-w-[18rem]">
                <div class="rounded-[1.35rem] border border-white/80 bg-white/80 px-4 py-3 text-center shadow-card backdrop-blur-sm">
                  <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-honey">
                    dipilih khusus
                  </p>
                  <p class="mt-1 text-sm text-choco/70">Sedikit foto, tapi dipilih yang paling bikin hati adem.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
