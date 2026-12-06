import { ref, watch } from 'vue'
import { useRafFn } from '@vueuse/core'
import { useMenu } from './useMenu'

const delay = 6

export function useAutoplay(active, bar) {
  const { clock, holding, reduced, next } = useMenu()
  const playing = ref(!reduced.value)
  let shown = -1

  watch(reduced, (value) => {
    if (value) playing.value = false
  })

  useRafFn(({ delta }) => {
    if (playing.value && !holding.value && active.value) {
      clock.elapsed += Math.min(delta, 100) / 1000
      if (clock.elapsed >= delay) next()
    }
    const progress = Math.round(Math.min(clock.elapsed / delay, 1) * 1000) / 1000
    if (progress !== shown && bar.value) {
      shown = progress
      bar.value.style.setProperty('--progress', progress)
    }
  })

  const toggle = () => {
    playing.value = !playing.value
  }

  return { playing, toggle }
}
