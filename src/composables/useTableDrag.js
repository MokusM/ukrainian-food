import { useEventListener } from '@vueuse/core'
import { useMenu } from './useMenu'

export function useTableDrag(target, distance, scale) {
  const { rotation, step, drag, release } = useMenu()
  let start = null
  let moved = false
  let last = { x: 0, t: 0, v: 0 }

  const toDegrees = (px) => (px / scale.value) * (step / distance.value)

  useEventListener(target, 'pointerdown', (event) => {
    if (event.button !== 0) return
    start = { x: event.clientX, id: event.pointerId, rotation: rotation.value }
    last = { x: event.clientX, t: event.timeStamp, v: 0 }
    moved = false
  })

  useEventListener(target, 'pointermove', (event) => {
    if (!start || event.pointerId !== start.id) return
    const dx = event.clientX - start.x
    if (!moved && Math.abs(dx) < 8) return
    if (!moved) target.value.setPointerCapture(start.id)
    moved = true
    drag(start.rotation - toDegrees(dx))
    const dt = event.timeStamp - last.t
    if (dt > 0) last = { x: event.clientX, t: event.timeStamp, v: (event.clientX - last.x) / dt }
  })

  const end = (event) => {
    if (!start) return
    if (moved) {
      const fresh = event.timeStamp - last.t < 120
      release(fresh ? -toDegrees(last.v * 240) : 0)
    }
    start = null
  }

  useEventListener(target, 'pointerup', end)
  useEventListener(target, 'pointercancel', end)

  return { dragged: () => moved }
}
