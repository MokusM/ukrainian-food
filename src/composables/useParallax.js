import { watch } from 'vue'
import { useEventListener } from '@vueuse/core'

export function useParallax(target, enabled) {
  const pointer = { x: 0, y: 0 }
  let frame = 0

  const paint = () => {
    frame = 0
    target.value?.style.setProperty('--pointer-x', pointer.x.toFixed(4))
    target.value?.style.setProperty('--pointer-y', pointer.y.toFixed(4))
  }

  useEventListener(
    window,
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || !enabled.value) return
      pointer.x = event.clientX / window.innerWidth - 0.5
      pointer.y = event.clientY / window.innerHeight - 0.5
      if (!frame) frame = requestAnimationFrame(paint)
    },
    { passive: true },
  )

  watch(enabled, (value) => {
    if (value) return
    pointer.x = 0
    pointer.y = 0
    paint()
  })

  return pointer
}
