import { useEventListener } from '@vueuse/core'
import { useMenu } from './useMenu'

const threshold = 8
const throwWindow = 120
const throwTime = 240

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
    if (!event.buttons) {
      end(event)
      return
    }
    const dx = event.clientX - start.x
    if (!moved && Math.abs(dx) < threshold) return
    if (!moved) target.value.setPointerCapture(start.id)
    moved = true
    drag(start.rotation - toDegrees(dx))
    const dt = event.timeStamp - last.t
    if (dt > 0) last = { x: event.clientX, t: event.timeStamp, v: (event.clientX - last.x) / dt }
  })

  function end(event) {
    if (!start || event.pointerId !== start.id) return
    if (moved) {
      const fresh = event.timeStamp - last.t < throwWindow
      release(fresh ? -toDegrees(last.v * throwTime) : 0)
      setTimeout(() => {
        moved = false
      })
    }
    start = null
  }

  useEventListener(window, 'pointerup', end)
  useEventListener(window, 'pointercancel', end)

  return { dragged: () => moved }
}
