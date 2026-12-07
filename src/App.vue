<script setup>
import { onBeforeUnmount, onMounted, watch } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from '@/utils/gsap'
import HeroScene from '@/components/HeroScene.vue'
import DishStory from '@/components/DishStory.vue'
import StitchMap from '@/components/StitchMap.vue'
import FeastOrder from '@/components/FeastOrder.vue'
import StoryFinale from '@/components/StoryFinale.vue'
import SitePreloader from '@/components/SitePreloader.vue'
import { useMenu } from '@/composables/useMenu'
import { heading, labels } from '@/constants/site'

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

let timer = 0
const refresh = () => {
  clearTimeout(timer)
  timer = setTimeout(() => ScrollTrigger.refresh(), 200)
}

onMounted(() => {
  document.addEventListener('load', refresh, true)
  document.fonts.ready.then(refresh)
})

onBeforeUnmount(() => {
  document.removeEventListener('load', refresh, true)
  clearTimeout(timer)
})
</script>

<template>
  <a class="skip" href="#dishes">{{ labels.skip }}</a>
  <main class="page">
    <h1 class="visually-hidden">{{ heading }}</h1>
    <HeroScene />
    <DishStory />
    <StitchMap />
    <FeastOrder />
    <StoryFinale />
  </main>
  <SitePreloader />
</template>
