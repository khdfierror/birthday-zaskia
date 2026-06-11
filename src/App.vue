<script setup>
import HeroSection from './components/sections/HeroSection.vue'
import IntroSection from './components/sections/IntroSection.vue'
import GallerySection from './components/sections/GallerySection.vue'
import ReasonsSection from './components/sections/ReasonsSection.vue'
import LetterSection from './components/sections/LetterSection.vue'
import SurpriseSection from './components/sections/SurpriseSection.vue'
import FooterSection from './components/sections/FooterSection.vue'
import { photos, siteContent } from './data/content'

const heroPhoto = photos[0]
const accentPhotos = photos.slice(1, 3)
const galleryPhotos = photos.slice(1)
</script>

<template>
  <div class="relative overflow-hidden">
    <HeroSection
      :content="siteContent.hero"
      :birthday="siteContent.birthday"
      :hero-photo="heroPhoto"
      :accent-photos="accentPhotos"
      :short-name="siteContent.shortName"
    />

    <main>
      <IntroSection :content="siteContent.intro" />
      <GallerySection :photos="galleryPhotos" :content="siteContent.gallery" />
      <ReasonsSection :content="siteContent.reasons" />
      <LetterSection :content="siteContent.letter" />
      <SurpriseSection :content="siteContent.surprise" />
    </main>

    <FooterSection :content="siteContent.footer" />
  </div>
</template>
