<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import gsap from 'gsap'
import { useMenu } from '@/composables/useMenu'
import { useEntrance } from '@/composables/useEntrance'
import { brand, labels } from '@/constants/site'
import { field } from '@/utils/stitch'

const { reduced } = useMenu()
const { progress, loaded, settle, advance } = useEntrance()
const root = ref(null)
const motif = ref(null)
const caption = ref(null)
const gone = ref(false)
const lettered = ref(false)
const meter = reactive({ value: 0 })

const size = 21
const cell = 8
const middle = (size - 1) / 2
const crosses = field(size)
  .flatMap((row, y) => [...row].map((thread, x) => ({ thread, x, y })))
  .filter((item) => item.thread !== '.')
  .map((item) => {
    const dx = item.x - middle
    const dy = item.y - middle
    const turn = (Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2)
    const x0 = item.x * cell + cell * 0.18
    const y0 = item.y * cell + cell * 0.18
    const x1 = x0 + cell * 0.64
    const y1 = y0 + cell * 0.64
    return {
      key: `${item.x}-${item.y}`,
      thread: item.thread,
      order: Math.abs(dx) + Math.abs(dy) + turn * 0.9,
      d: `M${x0} ${y0}L${x1} ${y1}M${x1} ${y0}L${x0} ${y1}`,
    }
  })
  .sort((a, b) => a.order - b.order)

const sewn = computed(() => Math.round(meter.value * crosses.length))
const limit = 6000
let fill = null
let timer = 0

function finish() {
  gone.value = true
}

function complete() {
  if (loaded.value) return
  clearTimeout(timer)
  fill?.kill()
  meter.value = 1
  advance('loaded')
  settle(leave)
}

const reveal = () => advance('revealed')

function leave() {
  if (reduced.value) {
    reveal()
    gsap.to(root.value, { opacity: 0, duration: 0.45, ease: 'power1.out', onComplete: finish })
    return
  }
  const timeline = gsap.timeline({ delay: 0.15, onComplete: finish })
  timeline.call(reveal, null, 0.1)
  timeline.to(motif.value, { scale: 2.8, rotate: 45, opacity: 0, duration: 0.9, ease: 'power3.in' }, 0)
  timeline.to(caption.value, { y: 28, duration: 0.7, ease: 'power2.in' }, 0)
  timeline.to(root.value, { opacity: 0, duration: 0.75, ease: 'power2.inOut' }, 0.35)
}

watch(
  progress,
  (value) => {
    if (loaded.value) return
    fill?.kill()
    fill = gsap.to(meter, {
      value,
      duration: reduced.value ? 0.2 : 0.7,
      ease: 'power1.out',
      onComplete: () => meter.value >= 1 && complete(),
    })
  },
  { immediate: true },
)

onMounted(() => {
  timer = setTimeout(complete, limit)
  document.fonts
    .load('700 1em Unbounded', brand)
    .catch(() => {})
    .then(() => {
      lettered.value = true
    })
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  fill?.kill()
})
</script>

<template>
  <div
    v-if="!gone"
    ref="root"
    class="preloader"
    :class="{ 'preloader--still': reduced, 'preloader--sewn': sewn === crosses.length }"
    aria-hidden="true"
  >
    <div class="preloader__mark">
      <svg ref="motif" class="preloader__motif" :viewBox="`0 0 ${size * cell} ${size * cell}`">
        <path
          v-for="(cross, i) in crosses"
          :key="cross.key"
          class="preloader__cross"
          :class="[`preloader__cross--${cross.thread}`, { 'preloader__cross--on': i < sewn }]"
          :d="cross.d"
        />
      </svg>
    </div>
    <div ref="caption" class="preloader__caption" :class="{ 'preloader__caption--on': lettered }">
      <strong>{{ brand }}</strong>
      <span>{{ labels.loading }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.preloader {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  opacity: 0.99;
  color: var(--text);
  background: radial-gradient(
    60% 60% at 50% 46%,
    color-mix(in oklab, var(--dish) 42%, var(--dish-deep)) 0%,
    var(--dish-deep) 100%
  );

  &--sewn &__mark {
    animation: breathe 0.9s ease-in-out infinite alternate;
  }

  &--still &__mark {
    animation: none;
  }

  &__motif {
    display: block;
    width: 176px;
    height: 176px;
    overflow: visible;
  }

  &__cross {
    fill: none;
    stroke-width: 2.4;
    stroke-linecap: round;
    transform-box: fill-box;
    transform-origin: center;
    opacity: 0;
    transform: scale(0.15);
    transition: opacity 0.25s, transform 0.45s cubic-bezier(0.3, 1.7, 0.5, 1);

    &--a {
      stroke: var(--text);
    }

    &--b {
      stroke: color-mix(in oklab, var(--dish) 62%, #ffe6c4);
    }

    &--on {
      opacity: 1;
      transform: none;
    }
  }

  &--still &__cross {
    transform: none;
    transition: opacity 0.2s;
  }

  &__caption {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    opacity: 0;
    transition: opacity 0.5s;

    &--on {
      opacity: 1;
    }

    strong {
      font-family: $font-display;
      font-weight: 700;
      font-size: 15px;
      letter-spacing: 0.32em;
      text-transform: uppercase;
    }

    span {
      font-size: 17px;
      font-style: italic;
      opacity: muted(0.7);
    }
  }

  @include mobile {
    gap: 32px;

    &__motif {
      width: 144px;
      height: 144px;
    }
  }
}

@keyframes breathe {
  to {
    transform: scale(1.06);
  }
}
</style>
