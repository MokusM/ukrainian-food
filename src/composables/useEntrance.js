import { computed, ref } from 'vue'

const total = ref(0)
const settled = ref(0)
const loaded = ref(false)
const revealed = ref(false)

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

function show() {
  loaded.value = true
}

function reveal() {
  revealed.value = true
}

export function useEntrance() {
  const progress = computed(() => (total.value ? settled.value / total.value : 0))
  return { progress, loaded, revealed, wait, decodeImage, decodeSource, settle, show, reveal }
}
