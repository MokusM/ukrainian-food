import { computed, ref } from 'vue'
import gsap from 'gsap'
import { usePreferredReducedMotion } from '@vueuse/core'
import { dishes } from '@/constants/dishes'

const count = dishes.length
const step = 360 / count
const rotation = ref(0)
const active = ref(0)
const clock = { elapsed: 0 }
const holding = ref(false)
const still = ref(false)
const motion = usePreferredReducedMotion()
let target = 0

const wrap = (i) => ((i % count) + count) % count

function turnTo(value, duration = 1.2, ease = 'power3.inOut') {
  target = value
  clock.elapsed = 0
  holding.value = false
  active.value = wrap(Math.round(value / step))
  gsap.to(rotation, {
    value,
    duration: motion.value === 'reduce' || still.value ? 0 : duration,
    ease,
    overwrite: true,
  })
}

function next() {
  turnTo(target + step)
}

function prev() {
  turnTo(target - step)
}

function select(index) {
  let diff = wrap(index - active.value)
  if (diff > count / 2) diff -= count
  if (diff) turnTo(target + diff * step, 1 + Math.abs(diff) * 0.15)
}

function drag(value) {
  gsap.killTweensOf(rotation)
  clock.elapsed = 0
  holding.value = true
  rotation.value = value
  active.value = wrap(Math.round(value / step))
}

function release(throwBy = 0) {
  const limit = step * 1.5
  const shift = Math.max(-limit, Math.min(limit, throwBy))
  turnTo(Math.round((rotation.value + shift) / step) * step, 0.9, 'power3.out')
}

function prepare(start = 0) {
  target = start * step
  active.value = start
  rotation.value = (start - 1.5) * step
}

function intro() {
  turnTo(target, 2.4, 'power3.out')
}

export function useMenu() {
  const dish = computed(() => dishes[active.value])
  const neighbours = computed(() => [dishes[wrap(active.value + 1)], dishes[wrap(active.value - 1)]])
  const reduced = computed(() => motion.value === 'reduce')
  return {
    dishes,
    step,
    rotation,
    active,
    clock,
    holding,
    still,
    dish,
    neighbours,
    reduced,
    next,
    prev,
    select,
    drag,
    release,
    prepare,
    intro,
  }
}
