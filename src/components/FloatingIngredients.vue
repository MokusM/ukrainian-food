<script setup>
import { ref } from 'vue'
import gsap from 'gsap'
import { useEntrance } from '@/composables/useEntrance'
import { parallax } from '@/constants/scene'
import { outward } from '@/utils/outward'

const props = defineProps({
  id: { type: String, required: true },
  depth: { type: String, required: true },
  items: { type: Array, required: true },
  origin: { type: Object, required: true },
  reduced: { type: Boolean, default: false },
})

const root = ref(null)
const { onEnter } = useEntrance()

function pieces(el) {
  return [...el.querySelectorAll('.piece__fly')]
}

const reachOf = (el) => Math.max(el.offsetWidth, el.offsetHeight) * 0.7

function arrival(list, reach) {
  const starts = list.map((fly) => outward(fly, props.origin, reach))
  return [
    { x: (i) => starts[i].x, y: (i) => starts[i].y, scale: 1.7, opacity: 0 },
    { x: 0, y: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out', stagger: 0.05 },
  ]
}

onEnter((timeline) => {
  const list = pieces(root.value)
  if (list.length) timeline.fromTo(list, ...arrival(list, reachOf(root.value)), 1)
})

function enter(el, done) {
  const list = pieces(el)
  if (props.reduced || !list.length) {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4, onComplete: done })
    return
  }
  const [from, to] = arrival(list, reachOf(el))
  gsap.fromTo(list, from, { ...to, delay: 0.35, onComplete: done })
}

function leave(el, done) {
  const list = pieces(el)
  if (props.reduced || !list.length) {
    gsap.to(el, { opacity: 0, duration: 0.3, onComplete: done })
    return
  }
  gsap.to(list, {
    x: (i, fly) => outward(fly, props.origin, 160).x,
    y: (i, fly) => outward(fly, props.origin, 160).y - 40,
    scale: 0.7,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.in',
    stagger: 0.025,
    overwrite: 'auto',
    onComplete: done,
  })
}

function pieceStyle(item) {
  return {
    left: `${item.x}px`,
    top: `${item.y}px`,
    width: `${item.w}px`,
  }
}

function floatStyle(item) {
  return {
    rotate: `${item.r}deg`,
    animationDuration: `${item.duration}s`,
    animationDelay: `${item.delay}s`,
  }
}
</script>

<template>
  <div
    ref="root"
    class="layer"
    :class="`layer--${depth}`"
    :style="{ '--depth': parallax[depth] }"
    aria-hidden="true"
  >
    <Transition :css="false" @enter="enter" @leave="leave">
      <div :key="id" class="layer__group">
        <div v-for="item in items" :key="item.name" class="piece" :style="pieceStyle(item)">
          <div class="piece__fly">
            <div class="piece__float" :style="floatStyle(item)">
              <img class="piece__image" :src="item.src" alt="" draggable="false">
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform: translate(calc(var(--pointer-x, 0) * var(--depth) * -1px), calc(var(--pointer-y, 0) * var(--depth) * -0.6px));
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);

  &__group {
    position: absolute;
    inset: 0;
  }

  &--far .piece__image {
    filter: blur(2.5px) brightness(0.82);
    opacity: 0.85;
  }

  &--close .piece__image {
    filter: blur(7px);
  }

  &--near .piece__image {
    filter: drop-shadow(0 22px 22px rgba(10, 0, 4, 0.45));
  }

  &--mid .piece__image {
    filter: drop-shadow(0 12px 14px rgba(10, 0, 4, 0.35));
  }
}

.piece {
  position: absolute;
  translate: -50% -50%;

  &__float {
    animation: float 4s ease-in-out infinite alternate;
  }

  &__image {
    width: 100%;
    height: auto;
  }
}

@keyframes float {
  from {
    transform: translateY(-9px) rotate(-3deg);
  }

  to {
    transform: translateY(11px) rotate(3deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .piece__float {
    animation: none;
  }
}
</style>
