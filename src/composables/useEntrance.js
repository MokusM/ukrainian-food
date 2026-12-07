import { computed, onScopeDispose, ref } from 'vue'

const phases = ['loading', 'loaded', 'revealed', 'staged', 'entered']
const phase = ref('loading')
const total = ref(0)
const settled = ref(0)
const parts = new Set()

const reached = (name) => computed(() => phases.indexOf(phase.value) >= phases.indexOf(name))
const loaded = reached('loaded')
const revealed = reached('revealed')
const staged = reached('staged')
const entered = reached('entered')

function advance(name) {
  if (phases.indexOf(name) > phases.indexOf(phase.value)) phase.value = name
}

function wait(tasks) {
  total.value += tasks.length
  tasks.forEach((task) => {
    Promise.resolve(task)
      .catch(() => {})
      .finally(() => {
        settled.value += 1
      })
  })
}

function decodeImage(image) {
  return image.decode()
}

function decodeSource(src) {
  const image = new Image()
  image.src = src
  return image.decode()
}

function settle(done, limit = 2000) {
  const began = performance.now()
  let last = began
  let calm = 0
  const frame = (now) => {
    calm = now - last < 50 ? calm + 1 : 0
    last = now
    if (calm >= 4 || now - began > limit) done()
    else requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

function onEnter(part) {
  parts.add(part)
  onScopeDispose(() => parts.delete(part))
}

function compose(timeline) {
  parts.forEach((part) => part(timeline))
}

export function useEntrance() {
  const progress = computed(() => (total.value ? settled.value / total.value : 0))
  return { progress, loaded, revealed, staged, entered, advance, wait, decodeImage, decodeSource, settle, onEnter, compose }
}
