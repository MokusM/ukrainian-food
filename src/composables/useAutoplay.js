import { computed, ref, watch } from 'vue'
import { useRafFn } from '@vueuse/core'
import { useMenu } from './useMenu'

const delay = 6

export function useAutoplay(active) {
  const { elapsed, holding, reduced, next } = useMenu()
  const playing = ref(!reduced.value)

  watch(reduced, (value) => {
    if (value) playing.value = false
  })

  useRafFn(({ delta }) => {
    if (!playing.value || holding.value || !active.value) return
    elapsed.value += Math.min(delta, 100) / 1000
    if (elapsed.value >= delay) next()
  })

  const progress = computed(() => Math.min(elapsed.value / delay, 1))
  const toggle = () => {
    playing.value = !playing.value
  }

  return { playing, progress, toggle }
}
