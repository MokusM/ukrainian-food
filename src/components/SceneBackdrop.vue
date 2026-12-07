<script setup>
import { computed, ref } from 'vue'
import { useEntrance } from '@/composables/useEntrance'
import { useMenu } from '@/composables/useMenu'
import { ring } from '@/utils/stitch'

const props = defineProps({
  layout: { type: Object, required: true },
})

const { rotation } = useMenu()
const { onEnter } = useEntrance()
const glow = ref(null)
const circles = ref(null)
const backdrop = computed(() => props.layout.backdrop)

onEnter((timeline) => {
  const { x, y } = backdrop.value
  timeline.from(glow.value, { scale: 0.5, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0)
  timeline.from(circles.value, {
    scale: 1.3,
    opacity: 0,
    duration: 2.2,
    ease: 'power3.out',
    transformOrigin: `${x}px ${y}px`,
  }, 0.05)
})

const glowStyle = computed(() => {
  const { x, y, glow } = backdrop.value
  return { left: `${x - glow}px`, top: `${y - glow}px`, width: `${glow * 2}px`, height: `${glow * 2}px` }
})

const fade = computed(() => {
  const { axis, stops } = backdrop.value.fade
  const size = axis === 'x' ? props.layout.width : props.layout.height
  return {
    end: axis === 'x' ? { x2: size, y2: 0 } : { x2: 0, y2: size },
    stops: stops.map(([at, opacity]) => ({ offset: at / size, opacity })),
  }
})

const rings = computed(() =>
  backdrop.value.rings.map((item) => ({
    ...item,
    d: item.kind === 'stitch' ? ring(item.r, item.spacing, item.size) : '',
  })),
)
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div ref="glow" class="backdrop__glow" :style="glowStyle" />
    <svg ref="circles" class="backdrop__rings" :width="layout.width" :height="layout.height">
      <defs>
        <linearGradient id="ring-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" v-bind="fade.end">
          <stop v-for="stop in fade.stops" :key="stop.offset" :offset="stop.offset" stop-color="#fff" :stop-opacity="stop.opacity" />
        </linearGradient>
        <mask id="ring-mask" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000">
          <rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#ring-fade)" />
        </mask>
      </defs>
      <g mask="url(#ring-mask)">
        <g :transform="`translate(${backdrop.x} ${backdrop.y})`">
          <g v-for="item in rings" :key="item.r" :transform="`rotate(${(rotation * item.speed).toFixed(2)})`">
            <circle v-if="item.kind === 'line'" class="backdrop__line" :r="item.r" />
            <path v-else class="backdrop__stitch" :d="item.d" />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped lang="scss">
.backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;

  &__glow {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      color-mix(in oklab, var(--dish) 72%, #ffe6c4) 0%,
      color-mix(in oklab, var(--dish) 84%, #ffe6c4) 58%,
      color-mix(in oklab, var(--dish) 94%, #ffe6c4) 86%,
      transparent 100%
    );
  }

  &__rings {
    position: absolute;
    left: 0;
    top: 0;
    overflow: visible;
  }

  &__line {
    fill: none;
    stroke: var(--text);
    stroke-opacity: 0.16;
    stroke-width: 1;
  }

  &__stitch {
    fill: none;
    stroke: var(--text);
    stroke-opacity: 0.3;
    stroke-width: 1.3;
    stroke-linecap: round;
  }
}
</style>
