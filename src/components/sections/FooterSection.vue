<script setup>
defineProps({
  content: {
    type: Object,
    required: true,
  },
})

const links = [
  { label: 'Intro', href: '#intro' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Surat', href: '#letter' },
  { label: 'Kejutan', href: '#surprise' },
]
</script>

<template>
  <footer class="pb-8 pt-4 sm:pb-10">
    <div class="container-shell">
      <div class="glass-card flex flex-col gap-5 px-5 py-6 text-center sm:px-6 sm:py-7 lg:flex-row lg:items-center lg:justify-between lg:text-left">
        <div>
          <p class="font-display text-2xl text-choco">{{ content.closing }}</p>
          <p class="mt-2 text-sm leading-6 text-choco/65">
            {{ content.note }}
          </p>
        </div>

        <nav class="flex flex-wrap items-center justify-center gap-3 lg:justify-end">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-choco/75 transition hover:-translate-y-0.5 hover:bg-white"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>
    </div>
  </footer>
</template>
