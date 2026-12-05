<script setup>
import { computed, ref } from 'vue'
import { onKeyStroke, useIntersectionObserver } from '@vueuse/core'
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

const root = ref(null)
const visible = ref(true)
const { width, mobile, layout, scale, frame } = useLayout(root)
const { dishes, dish, active, neighbours, reduced, still, next, prev, select } = useMenu()
const layers = useIngredients(dish, neighbours, layout)
const shift = useParallax(reduced)
const { playing, progress, toggle } = useAutoplay(visible)

const table = new URLSearchParams(location.search).get('table') === 'rushnyk' ? 'rushnyk' : 'cloth'
const cell = computed(() => (mobile.value ? 2.4 : 3.4) * Math.max(scale.value, 0.8))
const origin = computed(() => {
  const { x, y, size } = layout.value.table
  return { x, y: y + size * 0.22 }
})
const plate = computed(() => frontPlate(layout.value.table, dish.value))

useIntersectionObserver(
  root,
  ([entry]) => {
    visible.value = entry.intersectionRatio >= 0.6
    still.value = !entry.isIntersecting
  },
  { threshold: [0, 0.6, 1] },
)

onKeyStroke('ArrowRight', () => visible.value && next())
onKeyStroke('ArrowLeft', () => visible.value && prev())
</script>

<template>
  <section ref="root" class="hero">
    <div class="hero__frame" :style="frame">
      <SceneBackdrop :layout="layout" />
      <FloatingIngredients
        :id="dish.id"
        depth="far"
        :items="layers.far.value"
        :shift="shift.far.value"
        :origin="origin"
        :reduced="reduced || still"
      />
      <DishInfo part="back" :dish="dish" :index="active" :count="dishes.length" :mobile="mobile" :reduced="reduced || still" />
      <TableScene :layout="layout" :scale="scale" :table="table" />
      <FloatingIngredients
        :id="dish.id"
        depth="mid"
        :items="layers.mid.value"
        :shift="shift.mid.value"
        :origin="origin"
        :reduced="reduced || still"
      />
      <FloatingIngredients
        :id="dish.id"
        depth="near"
        :items="layers.near.value"
        :shift="shift.near.value"
        :origin="origin"
        :reduced="reduced || still"
      />
      <FloatingIngredients
        :id="dish.id"
        depth="close"
        :items="layers.close.value"
        :shift="shift.close.value"
        :origin="origin"
        :reduced="reduced || still"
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
        :paused="!visible"
      />
      <DishInfo
        part="front"
        :announce="!playing"
        :dish="dish"
        :index="active"
        :count="dishes.length"
        :mobile="mobile"
        :reduced="reduced || still"
      />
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
    <StitchBand class="hero__band" :width="width" :cell="cell" :dish="dish" />
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  content-visibility: auto;
  contain-intrinsic-size: auto 100svh;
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

  &__frame {
    position: absolute;
    left: 0;
    top: 0;
    transform-origin: 0 0;
  }

  &__band {
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: 20;
  }
}
</style>
