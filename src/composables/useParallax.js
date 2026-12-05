import { computed } from 'vue'
import { useMouse, useWindowSize } from '@vueuse/core'
import { parallax } from '@/constants/scene'

export function useParallax(reduced) {
  const { x, y, sourceType } = useMouse({ touch: false, type: 'client' })
  const { width, height } = useWindowSize()

  const offset = (layer) =>
    computed(() => {
      if (reduced.value || sourceType.value !== 'mouse') return { x: 0, y: 0 }
      const depth = parallax[layer]
      return {
        x: -(x.value / width.value - 0.5) * depth,
        y: -(y.value / height.value - 0.5) * depth * 0.6,
      }
    })

  return { far: offset('far'), mid: offset('mid'), near: offset('near'), close: offset('close') }
}
