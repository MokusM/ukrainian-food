<script setup>
import { computed, ref } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { usePlates } from '@/composables/usePlates'
import { useTableDrag } from '@/composables/useTableDrag'
import { tables } from '@/constants/scene'
import { labels } from '@/constants/site'

const props = defineProps({
  layout: { type: Object, required: true },
  scale: { type: Number, required: true },
  table: { type: String, default: 'cloth' },
})

const { dishes, step, rotation, active, select } = useMenu()
const scene = ref(null)
const geometry = computed(() => props.layout.table)
const plates = usePlates(geometry, rotation, dishes, step)
const { dragged } = useTableDrag(scene, computed(() => props.layout.drag), computed(() => props.scale))

const base = import.meta.env.BASE_URL
const edges = 10
const photo = computed(() => tables[props.table])
const tableSrcset = computed(() => `${base}img/table/${photo.value.image}-900.webp 900w, ${base}img/table/${photo.value.image}-1600.webp 1600w`)
const plateSrcset = (id) => `${base}img/dishes/${id}-600.webp 600w, ${base}img/dishes/${id}-1100.webp 1100w`

const sceneStyle = computed(() => ({
  perspective: `${geometry.value.perspective}px`,
  perspectiveOrigin: `${geometry.value.x}px ${geometry.value.y}px`,
}))

const box = computed(() => {
  const { x, y, size } = geometry.value
  return { left: `${x - size / 2}px`, top: `${y - size / 2}px`, width: `${size}px`, height: `${size}px` }
})

const tableStyle = computed(() => ({
  ...box.value,
  transform: `rotateX(${geometry.value.tilt}deg) rotateZ(${rotation.value}deg)`,
}))

const lightStyle = computed(() => ({
  ...box.value,
  transform: `rotateX(${geometry.value.tilt}deg)`,
}))

const floorStyle = computed(() => {
  const { x, y, size } = geometry.value
  return {
    left: `${x - size * 0.62}px`,
    top: `${y - size * 0.12}px`,
    width: `${size * 1.24}px`,
    height: `${size * 0.62}px`,
  }
})

function plateStyle(plate) {
  const anchor = plate.dish.plate.anchor * 100
  return {
    width: `${plate.width}px`,
    transform: `translate(${plate.x}px, ${plate.y}px) translate(-50%, -${anchor}%) scale(${plate.scale})`,
    transformOrigin: `50% ${anchor}%`,
    zIndex: 1 + Math.round(plate.depth * 100),
  }
}

function contactStyle(plate) {
  const width = plate.width * plate.scale * 0.92
  return {
    width: `${width}px`,
    height: `${width * 0.46}px`,
    transform: `translate(${plate.x - width / 2}px, ${plate.y - width * 0.2}px)`,
    opacity: 0.35 + plate.depth * 0.65,
  }
}

const steaming = computed(() => plates.value.filter((plate) => plate.dish.plate.steam && plate.depth > 0.75))

function steamStyle(plate) {
  const { anchor, ratio, steam } = plate.dish.plate
  const width = plate.width * plate.scale
  const surface = plate.y - (anchor - steam) * ratio * width
  return {
    width: `${width * 0.6}px`,
    height: `${width * 0.55}px`,
    transform: `translate(${plate.x - width * 0.3}px, ${surface - width * 0.55}px)`,
    opacity: (plate.depth - 0.75) * 4,
  }
}

const imageFilter = (plate) => `brightness(${0.42 + 0.58 * plate.depth}) saturate(${0.65 + 0.35 * plate.depth})`

function choose(index) {
  if (!dragged()) select(index)
}
</script>

<template>
  <div ref="scene" class="scene" :style="sceneStyle" role="group" :aria-label="labels.dishes">
    <div class="scene__floor" :style="floorStyle" />
    <div class="table" :style="tableStyle">
      <div
        v-for="n in edges"
        :key="n"
        class="table__edge"
        :style="{ transform: `translateZ(${(-n * geometry.thickness) / edges}px)` }"
      />
      <img
        class="table__top"
        :src="`${base}img/table/${photo.image}-1600.webp`"
        :srcset="tableSrcset"
        sizes="(max-width: 767px) 130vw, 60vw"
        :alt="photo.alt"
        draggable="false"
      >
    </div>
    <div class="scene__light" :style="lightStyle" />
    <div class="scene__contacts">
      <span v-for="plate in plates" :key="`contact-${plate.dish.id}`" class="scene__contact" :style="contactStyle(plate)" />
    </div>
    <button
      v-for="(plate, i) in plates"
      :key="plate.dish.id"
      class="plate"
      :class="{ 'plate--active': i === active }"
      :style="plateStyle(plate)"
      :aria-label="plate.dish.name"
      :aria-current="i === active"
      @click="choose(i)"
    >
      <span class="plate__drop">
        <img
          class="plate__image"
          :src="`${base}img/dishes/${plate.dish.id}-1100.webp`"
          :srcset="plateSrcset(plate.dish.id)"
          sizes="(max-width: 767px) 75vw, 38vw"
          alt=""
          draggable="false"
          :style="{ filter: imageFilter(plate) }"
        >
      </span>
    </button>
    <div v-for="plate in steaming" :key="`steam-${plate.dish.id}`" class="steam" :style="steamStyle(plate)">
      <span v-for="n in 3" :key="n" class="steam__wisp" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.scene {
  position: absolute;
  inset: 0;
  cursor: grab;
  touch-action: pan-y;

  &:active {
    cursor: grabbing;
  }

  &__floor {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.25) 55%, transparent);
    pointer-events: none;
  }

  &__light {
    position: absolute;
    border-radius: 50%;
    background:
      radial-gradient(circle at 38% 30%, rgba(255, 244, 225, 0.16), transparent 45%),
      radial-gradient(circle at 50% 45%, transparent 52%, rgba(20, 8, 4, 0.38) 100%);
    pointer-events: none;
  }

  &__contacts {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  &__contact {
    position: absolute;
    left: 0;
    top: 0;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(30, 12, 6, 0.5), rgba(30, 12, 6, 0.18) 60%, transparent);
    pointer-events: none;
  }
}

.table {
  position: absolute;
  transform-style: preserve-3d;
  pointer-events: none;

  &__edge,
  &__top {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  &__edge {
    background: #2b170d;
  }

  &__top {
    object-fit: cover;
  }
}

.steam {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 200;
  pointer-events: none;

  &__wisp {
    position: absolute;
    bottom: 0;
    left: 30%;
    width: 40%;
    height: 70%;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      rgba(255, 248, 238, 0.42),
      rgba(255, 248, 238, 0.2) 45%,
      rgba(255, 248, 238, 0.06) 75%,
      rgba(255, 248, 238, 0)
    );
    opacity: 0;
    animation: steam 5.5s ease-out infinite;

    &:nth-child(2) {
      left: 12%;
      animation-delay: -1.8s;
      animation-duration: 6.2s;
    }

    &:nth-child(3) {
      left: 50%;
      animation-delay: -3.7s;
      animation-duration: 5s;
    }
  }
}

@keyframes steam {
  0% {
    opacity: 0;
    transform: translateY(30%) scale(0.5, 0.4);
  }

  35% {
    opacity: 0.5;
  }

  100% {
    opacity: 0;
    transform: translateY(-55%) scale(1.15, 1.2) rotate(8deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .steam {
    display: none;
  }
}

.plate {
  position: absolute;
  left: 0;
  top: 0;
  padding: 0;
  cursor: pointer;

  &--active {
    cursor: inherit;
  }

  &__drop {
    display: block;
  }

  &__image {
    width: 100%;
    height: auto;
  }
}
</style>
