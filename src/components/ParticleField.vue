<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useDocumentVisibility } from '@vueuse/core'
import { parallax as depths } from '@/constants/scene'

const props = defineProps({
  id: { type: String, required: true },
  colors: { type: Array, required: true },
  layout: { type: Object, required: true },
  scale: { type: Number, required: true },
  origin: { type: Object, required: true },
  avoid: { type: Object, required: true },
  paused: { type: Boolean, default: false },
  pointer: { type: Object, required: true },
  reduced: { type: Boolean, default: false },
})

const canvas = ref(null)
const visibility = useDocumentVisibility()
const drag = Math.log(1 / 0.04)
let context = null
let particles = []
let request = 0
let last = 0
let time = 0

const pixelBudget = 1440 * 900 * 4
const sheet = 64
const disc = 18
const fade = 28
const falloff = [[6, 1], [10, 0.96], [13, 0.84], [15, 0.69], [17, 0.51], [19, 0.31], [21, 0.16], [23, 0.07], [25, 0.02], [fade, 0]]
const sprites = new Map()
const margin = { x: 34, y: 26 }
const scatter = { speed: 1.6, lift: 120 }

function sprite(color) {
  if (!sprites.has(color)) {
    const canvas = document.createElement('canvas')
    canvas.width = sheet
    canvas.height = sheet
    const pen = canvas.getContext('2d')
    const center = sheet / 2
    const mask = pen.createRadialGradient(center, center, 0, center, center, fade)
    falloff.forEach(([radius, alpha]) => mask.addColorStop(radius / fade, `rgba(0, 0, 0, ${alpha})`))
    pen.fillStyle = color
    pen.fillRect(0, 0, sheet, sheet)
    pen.globalCompositeOperation = 'destination-in'
    pen.fillStyle = mask
    pen.fillRect(0, 0, sheet, sheet)
    sprites.set(color, canvas)
  }
  return sprites.get(color)
}

const random = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

function target() {
  const [x0, y0, x1, y1] = props.layout.particles.area
  const { x, y, width, height } = props.avoid
  const rx = width / 2 + margin.x
  const ry = height / 2 + margin.y
  let point = [x0, y0]
  for (let i = 0; i < 50; i++) {
    point = [random(x0, x1), random(y0, y1)]
    if (((point[0] - x) / rx) ** 2 + ((point[1] - y) / ry) ** 2 > 1) break
  }
  return point
}

function spawn(arrive) {
  const { count, size } = props.layout.particles
  const reach = Math.max(props.layout.width, props.layout.height)
  return Array.from({ length: count }, () => {
    const depth = Math.random()
    const [tx, ty] = target()
    const dx = tx - props.origin.x
    const dy = ty - props.origin.y
    const length = Math.hypot(dx, dy) || 1
    const travel = arrive ? reach * random(0.45, 0.8) : 0
    const x = tx + (dx / length) * travel
    const y = ty + (dy / length) * travel
    const blurred = depth > 0.9
    return {
      x,
      y,
      tx,
      ty,
      travel,
      vx: (tx - x) * drag,
      vy: (ty - y) * drag,
      delay: arrive ? random(0.25, 0.65) : 0,
      age: 0,
      depth,
      blurred,
      radius: (0.9 + depth * 2.4) * size * (blurred ? 2.4 : 1),
      stretch: random(1, 2.3),
      angle: random(0, Math.PI),
      spin: random(-1.2, 1.2),
      color: pick(props.colors),
      alpha: blurred ? 0.55 : 0.5 + depth * 0.45,
      phase: random(0, Math.PI * 2),
      wobble: random(3, 9),
      speed: random(0.35, 0.8),
      leaving: false,
      fade: 1,
    }
  })
}

function resize() {
  if (!canvas.value) return
  const { width, height } = props.layout
  const ratio = Math.min(Math.min(window.devicePixelRatio || 1, 2) * props.scale, Math.sqrt(pixelBudget / (width * height)))
  canvas.value.width = Math.round(width * ratio)
  canvas.value.height = Math.round(height * ratio)
  context = canvas.value.getContext('2d')
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
}

function step(dt) {
  const keep = Math.exp(-drag * dt)
  particles = particles.filter((item) => item.fade > 0)
  for (const item of particles) {
    item.age += dt
    if (item.age < item.delay) continue
    item.x += item.vx * dt
    item.y += item.vy * dt
    item.vx *= keep
    item.vy *= keep
    item.angle += item.spin * dt
    if (item.leaving) item.fade -= dt * 2.2
  }
}

function draw() {
  if (!context) return
  const { width, height } = props.layout
  context.clearRect(0, 0, width, height)
  for (const item of particles) {
    if (item.age < item.delay) continue
    const appear = Math.min(1, (item.age - item.delay) / 0.25)
    const parallax = 0.25 + item.depth * 0.75
    const x = item.x + Math.sin(time * item.speed + item.phase) * item.wobble - props.pointer.x * depths.near * parallax
    const y = item.y + Math.cos(time * item.speed * 0.8 + item.phase) * item.wobble - props.pointer.y * depths.near * 0.6 * parallax
    const away = item.travel && !item.leaving ? Math.hypot(item.x - item.tx, item.y - item.ty) / item.travel : 0
    const radius = item.radius * (1 + away * 1.6)
    context.globalAlpha = item.alpha * appear * Math.max(item.fade, 0)
    if (item.blurred) {
      const half = (sheet / 2) * (radius / disc)
      context.save()
      context.translate(x, y)
      context.rotate(item.angle)
      context.scale(1, 1 / item.stretch)
      context.drawImage(sprite(item.color), -half, -half, half * 2, half * 2)
      context.restore()
      continue
    }
    context.fillStyle = item.color
    context.beginPath()
    context.ellipse(x, y, radius, radius / item.stretch, item.angle, 0, Math.PI * 2)
    context.fill()
  }
  context.globalAlpha = 1
}

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  time += dt
  step(dt)
  draw()
  request = requestAnimationFrame(tick)
}

function start() {
  cancelAnimationFrame(request)
  if (props.reduced || props.paused || visibility.value === 'hidden') {
    draw()
    return
  }
  last = performance.now()
  request = requestAnimationFrame(tick)
}

watch(
  () => props.id,
  () => {
    if (props.reduced || props.paused) {
      particles = spawn(!props.reduced)
      draw()
      return
    }
    for (const item of particles) {
      item.leaving = true
      item.vx = (item.x - props.origin.x) * scatter.speed
      item.vy = (item.y - props.origin.y) * scatter.speed - scatter.lift
    }
    particles.push(...spawn(true))
  },
)

watch(() => props.scale, () => { resize(); draw() })
watch(
  () => props.layout,
  () => {
    resize()
    particles = spawn(false)
    draw()
  },
)
watch(() => [props.reduced, props.paused, visibility.value], start)

onMounted(() => {
  resize()
  particles = spawn(!props.reduced)
  start()
})

onBeforeUnmount(() => cancelAnimationFrame(request))
</script>

<template>
  <canvas
    ref="canvas"
    class="particles"
    :style="{ width: `${layout.width}px`, height: `${layout.height}px` }"
    aria-hidden="true"
  />
</template>

<style scoped lang="scss">
.particles {
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
}
</style>
