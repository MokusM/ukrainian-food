<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import DishStory from '@/components/DishStory.vue'
import StitchMap from '@/components/StitchMap.vue'
import FeastOrder from '@/components/FeastOrder.vue'
import StoryFinale from '@/components/StoryFinale.vue'
import { ScrollTrigger } from '@/utils/gsap'

let timer = 0
const refresh = () => {
  clearTimeout(timer)
  timer = setTimeout(() => (ScrollTrigger.isScrolling() ? refresh() : ScrollTrigger.refresh()), 200)
}

onMounted(() => {
  document.addEventListener('load', refresh, true)
  document.fonts.ready.then(refresh)
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
})

onBeforeUnmount(() => {
  document.removeEventListener('load', refresh, true)
  clearTimeout(timer)
})
</script>

<template>
  <DishStory />
  <StitchMap />
  <FeastOrder />
  <StoryFinale />
</template>
