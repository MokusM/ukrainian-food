import { computed, ref, toValue } from 'vue'

const size = 100
const font = `900 ${size}px Unbounded, sans-serif`
const pen = document.createElement('canvas').getContext('2d')

export function useTitleWidth(text, spacing = 0) {
  const ready = ref(false)
  document.fonts
    .load(font, toValue(text))
    .catch(() => {})
    .then(() => {
      ready.value = true
    })

  return computed(() => {
    if (!ready.value) return 0
    const value = toValue(text)
    pen.font = font
    return pen.measureText(value).width / size + spacing * value.length
  })
}
