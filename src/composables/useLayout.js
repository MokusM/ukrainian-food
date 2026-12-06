import { computed } from 'vue'
import { useElementSize, useMediaQuery } from '@vueuse/core'
import { layouts } from '@/constants/scene'

export const mobileQuery = '(max-width: 767px), (max-aspect-ratio: 9/10)'

export function useLayout(target) {
  const { width, height } = useElementSize(target, { width: window.innerWidth, height: window.innerHeight })
  const mobile = useMediaQuery(mobileQuery)
  const layout = computed(() => layouts[mobile.value ? 'mobile' : 'desktop'])
  const scale = computed(() => Math.min(width.value / layout.value.width, height.value / layout.value.height))

  const frame = computed(() => {
    const { width: w, height: h } = layout.value
    const x = (width.value - w * scale.value) / 2
    const y = (height.value - h * scale.value) / 2
    return {
      width: `${w}px`,
      height: `${h}px`,
      transform: `translate(${x}px, ${y}px) scale(${scale.value})`,
      '--scale': scale.value,
    }
  })

  return { width, height, mobile, layout, scale, frame }
}
