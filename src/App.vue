<script setup>
import { defineAsyncComponent, watch } from 'vue'
import gsap from 'gsap'
import HeroScene from '@/components/HeroScene.vue'
import SitePreloader from '@/components/SitePreloader.vue'
import { useMenu } from '@/composables/useMenu'
import { heading, labels } from '@/constants/site'

const StorySections = defineAsyncComponent(() => import('@/components/StorySections.vue'))
const { dishes, dish, reduced, prepare } = useMenu()
prepare(Math.max(0, dishes.findIndex((item) => `#${item.id}` === location.hash)))

watch(
  dish,
  (current, previous) => {
    gsap.set(document.documentElement, { '--fade': current.colors.fade ?? 1 })
    gsap.to(document.documentElement, {
      '--dish': current.colors.dish,
      '--dish-deep': current.colors.deep,
      '--ground': current.colors.ground ?? current.colors.deep,
      '--text': current.colors.text,
      '--shade': current.colors.shade ?? 0.38,
      duration: reduced.value || !previous ? 0 : 1.1,
      ease: 'power2.inOut',
    })
  },
  { immediate: true },
)
</script>

<template>
  <a class="skip" href="#dishes">{{ labels.skip }}</a>
  <main class="page">
    <h1 class="visually-hidden">{{ heading }}</h1>
    <HeroScene />
    <StorySections />
  </main>
  <SitePreloader />
</template>
