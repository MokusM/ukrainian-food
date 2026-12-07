import { computed } from 'vue'

const farScale = 0.3
const depthCurve = 3

function project(table, angle) {
  const { x, y, size, tilt, perspective, ring } = table
  const beta = (tilt * Math.PI) / 180
  const radius = size * ring
  const px = radius * Math.sin(angle)
  const py = radius * Math.cos(angle)
  const s = perspective / (perspective - py * Math.sin(beta))
  return { x: x + px * s, y: y + py * Math.cos(beta) * s, s }
}

export function usePlates(table, rotation, dishes, step) {
  return computed(() =>
    dishes.map((dish, i) => {
      const angle = ((i * step - rotation.value) * Math.PI) / 180
      const { x, y, s } = project(table.value, angle)
      const depth = (1 + Math.cos(angle)) / 2
      return {
        dish,
        x,
        y,
        width: table.value.plate * dish.plate.size,
        scale: s * (farScale + (1 - farScale) * depth ** depthCurve),
        depth,
      }
    }),
  )
}

export function frontPlate(table, dish) {
  const { x, y, s } = project(table, 0)
  const width = table.plate * dish.plate.size * s
  const height = width * dish.plate.ratio
  return { x, y: y + (0.5 - dish.plate.anchor) * height, width, height }
}
