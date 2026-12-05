<script setup>
import { watch } from 'vue'
import gsap from 'gsap'
import HeroScene from '@/components/HeroScene.vue'
import DishStory from '@/components/DishStory.vue'
import StitchMap from '@/components/StitchMap.vue'
import FeastOrder from '@/components/FeastOrder.vue'
import StoryFinale from '@/components/StoryFinale.vue'
import SitePreloader from '@/components/SitePreloader.vue'
import { useMenu } from '@/composables/useMenu'

const { dishes, dish, reduced, prepare } = useMenu()
prepare(Math.max(0, dishes.findIndex((item) => `#${item.id}` === location.hash)))

watch(
  dish,
  (current, previous) => {
    gsap.to(document.documentElement, {
      '--dish': current.colors.dish,
      '--dish-deep': current.colors.deep,
      '--ground': current.colors.ground ?? current.colors.deep,
      '--text': current.colors.text,
      duration: reduced.value || !previous ? 0 : 1.1,
      ease: 'power2.inOut',
    })
  },
  { immediate: true },
)
</script>

<template>
  <main class="page">
    <HeroScene />
    <DishStory />
    <StitchMap />
    <FeastOrder />
    <StoryFinale />
  </main>
  <SitePreloader />
</template>
