<script setup>
import { computed, useId } from 'vue'
import { band, columns } from '@/utils/stitch'

const props = defineProps({
  width: { type: Number, required: true },
  cell: { type: Number, required: true },
  dish: { type: Object, required: true },
  still: { type: Boolean, default: false },
  waiting: { type: Boolean, default: false },
})

const rows = 17
const pattern = useId()
const height = computed(() => (rows + 2) * props.cell)
const length = computed(() => Math.ceil(props.width / props.cell) + 1)
const stitches = computed(() => columns(band(length.value), props.cell, props.still ? length.value : 6))
const colors = computed(() => ({ a: props.dish.colors.thread, b: props.dish.colors.ink }))
const delay = (x) => `${(0.35 + Math.abs(x - length.value / 2) * (1.1 / length.value)).toFixed(3)}s`
</script>

<template>
  <svg
    class="band"
    :class="{ 'band--waiting': waiting }"
    :width="width"
    :height="height"
    :viewBox="`0 0 ${width} ${height}`"
    aria-hidden="true"
  >
    <defs>
      <pattern :id="pattern" width="3" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 0.5H3M0.5 0V3" stroke="#000" stroke-opacity="0.05" stroke-width="0.6" />
      </pattern>
    </defs>
    <rect :width="width" :height="height" class="band__cloth" />
    <rect :width="width" :height="height" :fill="`url(#${pattern})`" />
    <g :key="dish.id" :transform="`translate(0 ${cell})`">
      <path
        v-for="item in stitches"
        :key="`${item.x}${item.color}`"
        class="band__stitch"
        :class="{ 'band__stitch--still': still }"
        :d="item.d"
        :stroke="colors[item.color]"
        :stroke-width="cell * 0.32"
        :style="{ animationDelay: delay(item.x) }"
      />
    </g>
  </svg>
</template>

<style scoped lang="scss">
.band {
  display: block;
  @include fixed-palette;
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.25);

  &__cloth {
    fill: $linen;
  }

  &__stitch {
    fill: none;
    stroke-linecap: round;
    transform-box: fill-box;
    transform-origin: center;
    animation: stitch 0.45s cubic-bezier(0.3, 1.7, 0.5, 1) backwards;

    &--still {
      animation: none;
    }
  }

  &--waiting &__stitch {
    animation-play-state: paused;
  }
}

@keyframes stitch {
  from {
    opacity: 0;
    transform: scaleY(0.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .band__stitch {
    animation: none;
  }
}
</style>
