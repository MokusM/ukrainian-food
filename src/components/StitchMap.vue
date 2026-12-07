<script setup>
import { computed, ref } from 'vue'
import { useElementSize, useIntersectionObserver, useMediaQuery } from '@vueuse/core'
import StitchBand from '@/components/StitchBand.vue'
import { useMenu } from '@/composables/useMenu'
import { mobileQuery } from '@/composables/useLayout'
import { atlas } from '@/constants/story'
import map from '@/constants/map.json'

const { dishes, reduced } = useMenu()
const root = ref(null)
const canvas = ref(null)
const focus = ref(null)
const sewn = ref(false)
const { width } = useElementSize(root)
const mobile = useMediaQuery(mobileQuery)
const cell = computed(() => (mobile.value ? 2.4 : 3.4))
const base = import.meta.env.BASE_URL
const rushnyk = { id: 'rushnyk', colors: { thread: '#a3162f', ink: '#1d1012' } }

const size = 10
const inset = size * 0.2
const byId = Object.fromEntries(dishes.map((dish) => [dish.id, dish]))
const everywhere = 'kutia'
const codes = { ...map.codes, o: everywhere }

const rows = map.grid.flatMap((line, row) => {
  const parts = {}
  const runs = []
  let start = 0
  for (let col = 0; col <= line.length; col++) {
    const code = line[col]
    if (code && code !== '.') {
      const x = col * size
      const y = row * size
      parts[code] = (parts[code] ?? '') +
        `M${x + inset} ${y + inset}L${x + size - inset} ${y + size - inset}M${x + size - inset} ${y + inset}L${x + inset} ${y + size - inset}`
    }
    if (code !== line[start]) {
      if (map.codes[line[start]]) runs.push({ id: map.codes[line[start]], x: start * size, y: row * size, w: (col - start) * size })
      start = col
    }
  }
  return [
    ...Object.entries(parts).map(([code, d]) => ({ key: `${row}${code}`, id: codes[code], row, d })),
    ...runs.map((run) => ({ ...run, key: `${row}-${run.x}`, hit: true })),
  ]
})
const stitches = rows.filter((item) => !item.hit)
const hits = rows.filter((item) => item.hit)

const legend = [...Object.values(map.codes), everywhere].map((id) => byId[id])
const marks = Object.entries(map.centers).map(([id, center]) => ({
  dish: byId[id],
  left: `${(center.x / map.cols) * 100}%`,
  top: `${(center.y / map.rows) * 100}%`,
}))

const color = (id) => byId[id].colors.dish
const delay = (item) => {
  const lead = item.id === everywhere ? 0.2 : 1.1
  return `${(lead + item.row * 0.022).toFixed(3)}s`
}
const state = (id) => (focus.value && focus.value !== id ? 'dim' : '')

function open(id) {
  document.getElementById(`story-${id}`)?.scrollIntoView({ behavior: reduced.value ? 'auto' : 'smooth' })
}

useIntersectionObserver(
  canvas,
  ([entry]) => {
    if (entry.isIntersecting) sewn.value = true
  },
  { threshold: 0.25 },
)
</script>

<template>
  <section id="map" ref="root" class="atlas" :class="{ 'atlas--sewn': sewn || reduced }">
    <StitchBand class="atlas__band" :width="width" :cell="cell" :dish="rushnyk" still />
    <div class="atlas__inner">
      <div class="atlas__side">
        <h2 class="atlas__title">{{ atlas.title }}</h2>
        <p class="atlas__text">{{ atlas.text }}</p>
        <ul class="atlas__legend">
          <li v-for="dish in legend" :key="dish.id">
            <a
              class="atlas__item"
              :class="{ 'atlas__item--on': focus === dish.id }"
              :href="`#story-${dish.id}`"
              @mouseenter="focus = dish.id"
              @mouseleave="focus = null"
              @focus="focus = dish.id"
              @blur="focus = null"
            >
              <svg class="atlas__swatch" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M2 2L8 8M8 2L2 8" :stroke="color(dish.id)" />
              </svg>
              <span class="atlas__name">{{ dish.name }}</span>
              <span class="atlas__place">{{ dish.id === everywhere ? atlas.everywhere : dish.place }}</span>
            </a>
          </li>
        </ul>
      </div>
      <div ref="canvas" class="atlas__map">
        <svg
          class="atlas__svg"
          :viewBox="`0 0 ${map.cols * size} ${map.rows * size}`"
          role="img"
          :aria-label="atlas.title"
        >
          <path
            v-for="item in stitches"
            :key="item.key"
            class="atlas__stitch"
            :class="[`atlas__stitch--${item.id === everywhere ? 'base' : 'region'}`, state(item.id)]"
            :d="item.d"
            :stroke="color(item.id)"
            :style="{ animationDelay: delay(item) }"
          />
          <rect
            v-for="item in hits"
            :key="item.key"
            class="atlas__hit"
            :x="item.x"
            :y="item.y"
            :width="item.w"
            :height="size"
            @mouseenter="focus = item.id"
            @mouseleave="focus = null"
            @click="open(item.id)"
          />
        </svg>
        <a
          v-for="mark in marks"
          :key="mark.dish.id"
          class="atlas__mark"
          :class="{ 'atlas__mark--on': focus === mark.dish.id }"
          :style="{ left: mark.left, top: mark.top }"
          :href="`#story-${mark.dish.id}`"
          @mouseenter="focus = mark.dish.id"
          @mouseleave="focus = null"
          @focus="focus = mark.dish.id"
          @blur="focus = null"
        >
          <img :src="`${base}img/dishes/${mark.dish.id}-600.webp`" alt="" loading="lazy" decoding="async" draggable="false">
          <span>{{ mark.dish.name }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.atlas {
  @include fixed-palette;
  color: #2a1606;
  background: $linen;

  &__band {
    position: relative;
  }

  &__inner {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: u(32);
    align-items: center;
    padding: u(110) u(96) u(40);
  }

  &__side {
    grid-column: 1 / 5;
  }

  &__title {
    font-family: $font-display;
    font-weight: 700;
    font-size: clamp(u(40), 4.4vw, u(72));
    line-height: 1.02;
  }

  &__text {
    margin-top: u(24);
    font-size: u(19);
    line-height: 1.55;
  }

  &__legend {
    margin-top: u(34);
    list-style: none;
    border-top: 1px solid rgba(42, 22, 6, 0.25);
  }

  &__item {
    display: grid;
    grid-template-columns: u(26) 1fr auto;
    align-items: center;
    padding: u(11) 0;
    border-bottom: 1px solid rgba(42, 22, 6, 0.25);
    transition: padding 0.3s, background-color 0.3s;

    &:hover,
    &--on {
      padding-left: u(10);
      background: rgba(42, 22, 6, 0.06);
    }
  }

  &__swatch {
    width: u(14);
    stroke-width: 2;
    stroke-linecap: round;
  }

  &__name {
    font-family: $font-display;
    font-weight: 700;
    font-size: u(16);
  }

  &__place {
    font-size: u(15);
    opacity: 0.75;
  }

  &__map {
    position: relative;
    grid-column: 5 / -1;
  }

  &__svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  &__stitch {
    fill: none;
    stroke-width: 2.1;
    stroke-linecap: round;
    transform-box: fill-box;
    transform-origin: center;
    opacity: 0;
    transition: opacity 0.35s;

    &--base {
      stroke-width: 1.6;
    }

    &.dim {
      opacity: 0.18 !important;
    }
  }

  &--sewn &__stitch {
    opacity: 1;
    animation: sew 0.5s cubic-bezier(0.3, 1.7, 0.5, 1) backwards;
  }

  &--sewn &__stitch--base {
    opacity: 0.68;
  }

  &__hit {
    fill: transparent;
    cursor: pointer;
  }

  &__mark {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 10%;
    translate: -50% -62%;
    opacity: 0;
    transition: opacity 0.5s, scale 0.35s $ease;

    img {
      width: 100%;
      height: auto;
      filter: drop-shadow(0 u(10) u(10) rgba(42, 22, 6, 0.35));
    }

    span {
      margin-top: u(4);
      padding: 2px u(8);
      font-family: $font-display;
      font-size: u(11);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      white-space: nowrap;
      color: $linen;
      background: #2a1606;
    }

    &:hover,
    &--on {
      scale: 1.12;
      z-index: 1;
    }
  }

  &--sewn &__mark {
    opacity: 1;
    transition-delay: 2.2s;
  }

  &--sewn &__mark:hover,
  &--sewn &__mark--on {
    transition-delay: 0s;
  }

  @include mobile {
    &__inner {
      display: flex;
      flex-direction: column;
      padding: u(72) u(22) u(24);
    }

    &__title {
      font-size: u(36);
    }

    &__text {
      font-size: u(17);
    }

    &__map {
      order: 2;
      width: 100%;
      margin-top: u(36);
    }

    &__side {
      display: contents;
    }

    &__legend {
      order: 3;
      width: 100%;
      margin-top: u(28);
    }

    &__mark {
      width: 13%;

      span {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
      }
    }
  }
}

@keyframes sew {
  from {
    opacity: 0;
    transform: scaleY(0.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .atlas--sewn .atlas__stitch {
    animation: none;
  }

  .atlas__item {
    transition: background-color 0.3s;

    &:hover,
    &--on {
      padding-left: 0;
    }
  }

  .atlas__mark {
    transition: opacity 0.5s;

    &:hover,
    &--on {
      scale: none;
    }
  }

  .atlas--sewn .atlas__mark {
    transition-delay: 0s;
  }
}
</style>
