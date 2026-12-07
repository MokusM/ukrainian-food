export function outward(element, origin, distance) {
  const dx = element.parentElement.offsetLeft - origin.x
  const dy = element.parentElement.offsetTop - origin.y
  const length = Math.hypot(dx, dy) || 1
  return { x: (dx / length) * distance, y: (dy / length) * distance }
}
