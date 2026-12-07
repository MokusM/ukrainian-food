<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { onKeyStroke, useEventListener, useIntersectionObserver } from '@vueuse/core'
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
import { useEntrance } from '@/composables/useEntrance'
import { frontPlate } from '@/composables/usePlates'

const root = ref(null)
const visible = ref(true)
const focused = ref(false)
const menuOpen = ref(false)
const { width, mobile, layout, scale, frame } = useLayout(root)
const { dishes, dish, active, neighbours, reduced, still, next, prev, select, intro } = useMenu()
const { loaded, revealed, staged, entered, advance, wait, decodeImage, decodeSource, compose } = useEntrance()
const layers = useIngredients(dish, neighbours, layout)
const controls = ref(null)
const band = ref(null)
const pointer = useParallax(root, computed(() => !reduced.value && !still.value))
const { playing, toggle } = useAutoplay(
  computed(() => visible.value && staged.value && !focused.value && !menuOpen.value),
  computed(() => controls.value?.bar),
)

const cell = computed(() => (mobile.value ? 2.4 : 3.4) * Math.max(scale.value, 0.8))
const origin = computed(() => {
  const { x, y, size } = layout.value.table
  return { x, y: y + size * 0.22 }
})
const plate = computed(() => frontPlate(layout.value.table, dish.value))
const staging = computed(() => loaded.value && !entered.value && !reduced.value)

useIntersectionObserver(
  root,
  ([entry]) => {
    visible.value = entry.intersectionRatio >= 0.6
    still.value = !entry.isIntersecting
  },
  { threshold: [0, 0.6, 1] },
)

let entrance = null

function collect() {
  const images = [...root.value.querySelectorAll('img')]
  const pieces = new Set(Object.values(layers).flatMap((layer) => layer.value.map((item) => item.src)))
  wait([
    ...images.map(decodeImage),
    ...[...pieces].map(decodeSource),
    document.fonts.load('900 1em Unbounded', dish.value.name),
    document.fonts.load('1em Arsenal', dish.value.description),
  ])
}

function enter() {
  intro()
  if (reduced.value || still.value) {
    advance('entered')
    return
  }
  entrance = gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: { clearProps: 'transform,opacity' },
      onComplete: () => advance('entered'),
    })
    timeline.from(band.value.$el, { yPercent: 100, duration: 1.1, ease: 'power3.out' }, 0.25)
    timeline.call(() => advance('staged'), null, 0.75)
    compose(timeline)
  }, root.value)
}

watch(revealed, (value) => value && enter())

onMounted(() => {
  collect()
  if (revealed.value) advance('staged')
})

onBeforeUnmount(() => entrance?.revert())

useEventListener(root, 'focusin', (event) => {
  focused.value = event.target.matches(':focus-visible')
})
useEventListener(root, 'focusout', () => {
  focused.value = false
})

const plain = (event) => !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
onKeyStroke('ArrowRight', (event) => plain(event) && visible.value && staged.value && next())
onKeyStroke('ArrowLeft', (event) => plain(event) && visible.value && staged.value && prev())
</script>

<template>
  <section ref="root" class="hero" :class="{ 'hero--hidden': !loaded, 'hero--staging': staging }">
    <div class="hero__frame" :style="frame">
      <SiteHeader v-model:open="menuOpen" />
      <SceneBackdrop :layout="layout" />
      <FloatingIngredients
        :id="dish.id"
        depth="far"
        :items="layers.far.value"
        :origin="origin"
        :reduced="reduced || still"
      />
      <DishInfo
        part="back"
        :announce="!playing"
        :dish="dish"
        :index="active"
        :count="dishes.length"
        :mobile="mobile"
        :reduced="reduced || still"
      />
      <TableScene :layout="layout" :scale="scale" />
      <FloatingIngredients
        :id="dish.id"
        depth="mid"
        :items="layers.mid.value"
        :origin="origin"
        :reduced="reduced || still"
      />
      <FloatingIngredients
        :id="dish.id"
        depth="near"
        :items="layers.near.value"
        :origin="origin"
        :reduced="reduced || still"
      />
      <FloatingIngredients
        :id="dish.id"
        depth="close"
        :items="layers.close.value"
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
        :pointer="pointer"
        :reduced="reduced"
        :paused="!visible || !staged"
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
        ref="controls"
        :dishes="dishes"
        :active="active"
        :playing="playing"
        @prev="prev"
        @next="next"
        @select="select"
        @toggle="toggle"
      />
    </div>
    <StitchBand ref="band" class="hero__band" :width="width" :cell="cell" :dish="dish" :waiting="!revealed" />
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
    radial-gradient(70% 75% at 64% 46%, transparent 55%, rgba(8, 2, 2, var(--shade)) 100%),
    radial-gradient(
      120% 95% at 66% 48%,
      var(--dish) 0%,
      color-mix(in oklab, var(--dish) 55%, var(--dish-deep)) 48%,
      var(--dish-deep) 100%
    );

  @include mobile {
    background:
      radial-gradient(90% 60% at 50% 45%, transparent 50%, rgba(8, 2, 2, var(--shade)) 100%),
      radial-gradient(
        150% 80% at 50% 48%,
        var(--dish) 0%,
        color-mix(in oklab, var(--dish) 55%, var(--dish-deep)) 50%,
        var(--dish-deep) 100%
      );
  }

  &--hidden {
    visibility: hidden;
  }

  &--staging {
    :deep(.backdrop__glow),
    :deep(.backdrop__rings),
    :deep(.scene),
    :deep(.plate__drop),
    :deep(.piece__fly),
    :deep(.info__char),
    :deep(.info__fade),
    .hero__band {
      will-change: transform, opacity;
    }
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
