<script setup>
import { computed, watch } from 'vue'
import gsap from 'gsap'
import { onKeyStroke } from '@vueuse/core'
import SiteHeader from '@/components/SiteHeader.vue'
import TableScene from '@/components/TableScene.vue'
import FloatingIngredients from '@/components/FloatingIngredients.vue'
import DishInfo from '@/components/DishInfo.vue'
import DishControls from '@/components/DishControls.vue'
import StitchBand from '@/components/StitchBand.vue'
import SceneBackdrop from '@/components/SceneBackdrop.vue'
import ParticleField from '@/components/ParticleField.vue'
import { useLayout } from '@/composables/useLayout'
import { useMenu } from '@/composables/useMenu'
import { useIngredients } from '@/composables/useIngredients'
import { useParallax } from '@/composables/useParallax'
import { useAutoplay } from '@/composables/useAutoplay'
import { frontPlate } from '@/composables/usePlates'

const { width, mobile, layout, scale, frame } = useLayout()
const { dishes, dish, active, neighbours, reduced, next, prev, select, intro } = useMenu()
intro(Math.max(0, dishes.findIndex((item) => `#${item.id}` === location.hash)))
const layers = useIngredients(dish, neighbours, layout)
const shift = useParallax(reduced)
const { playing, progress, toggle } = useAutoplay()

const table = new URLSearchParams(location.search).get('table') === 'rushnyk' ? 'rushnyk' : 'cloth'
const cell = computed(() => (mobile.value ? 2.4 : 3.4) * Math.max(scale.value, 0.8))
const origin = computed(() => {
  const { x, y, size } = layout.value.table
  return { x, y: y + size * 0.22 }
})
const plate = computed(() => frontPlate(layout.value.table, dish.value))

watch(
  dish,
  (current, previous) => {
    gsap.to(document.documentElement, {
      '--dish': current.colors.dish,
      '--dish-deep': current.colors.deep,
      '--text': current.colors.text,
      duration: reduced.value || !previous ? 0 : 1.1,
      ease: 'power2.inOut',
    })
  },
  { immediate: true },
)

onKeyStroke('ArrowRight', next)
onKeyStroke('ArrowLeft', prev)
</script>

<template>
  <main class="page">
    <div class="frame" :style="frame">
      <SceneBackdrop :layout="layout" />
      <FloatingIngredients
        :id="dish.id"
        depth="far"
        :items="layers.far.value"
        :shift="shift.far.value"
        :origin="origin"
        :reduced="reduced"
      />
      <DishInfo part="back" :dish="dish" :index="active" :count="dishes.length" :mobile="mobile" :reduced="reduced" />
      <TableScene :layout="layout" :scale="scale" :table="table" />
      <FloatingIngredients
        :id="dish.id"
        depth="mid"
        :items="layers.mid.value"
        :shift="shift.mid.value"
        :origin="origin"
        :reduced="reduced"
      />
      <FloatingIngredients
        :id="dish.id"
        depth="near"
        :items="layers.near.value"
        :shift="shift.near.value"
        :origin="origin"
        :reduced="reduced"
      />
      <FloatingIngredients
        :id="dish.id"
        depth="close"
        :items="layers.close.value"
        :shift="shift.close.value"
        :origin="origin"
        :reduced="reduced"
      />
      <ParticleField
        :id="dish.id"
        :colors="dish.crumbs"
        :layout="layout"
        :scale="scale"
        :origin="origin"
        :avoid="plate"
        :shift="shift.near.value"
        :reduced="reduced"
      />
      <DishInfo part="front" :announce="!playing" :dish="dish" :index="active" :count="dishes.length" :mobile="mobile" :reduced="reduced" />
      <DishControls
        :dishes="dishes"
        :active="active"
        :playing="playing"
        :progress="progress"
        @prev="prev"
        @next="next"
        @select="select"
        @toggle="toggle"
      />
      <SiteHeader />
    </div>
    <StitchBand :width="width" :cell="cell" :dish="dish" />
  </main>
</template>

<style scoped lang="scss">
.page {
  position: fixed;
  inset: 0;
  overflow: hidden;
  background:
    radial-gradient(70% 75% at 64% 46%, transparent 55%, rgba(8, 2, 2, 0.38) 100%),
    radial-gradient(
      120% 95% at 66% 48%,
      var(--dish) 0%,
      color-mix(in oklab, var(--dish) 55%, var(--dish-deep)) 48%,
      var(--dish-deep) 100%
    );

  @include mobile {
    background:
      radial-gradient(90% 60% at 50% 45%, transparent 50%, rgba(8, 2, 2, 0.38) 100%),
      radial-gradient(
        150% 80% at 50% 48%,
        var(--dish) 0%,
        color-mix(in oklab, var(--dish) 55%, var(--dish-deep)) 50%,
        var(--dish-deep) 100%
      );
  }
}

.frame {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
}
</style>
