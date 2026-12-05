import { computed, watch } from 'vue'

const base = import.meta.env.BASE_URL
const source = (name) => `${base}img/pieces/${name}.webp`

export function useIngredients(dish, neighbours, layout) {
  const place = (names, slots, shift = 0) =>
    names.map((name, i) => ({
      name,
      src: source(name),
      ...slots[i],
      duration: 3.2 + ((i + shift) % 4) * 0.6,
      delay: -(i + shift) * 0.9,
    }))

  const items = computed(() => [
    ...place(dish.value.pieces, layout.value.slots),
    ...place(dish.value.close, layout.value.close, 2),
  ].filter((item) => item.layer))

  const layer = (name) => computed(() => items.value.filter((item) => item.layer === name))

  watch(
    neighbours,
    (list) => list.forEach((item) => [...item.pieces, ...item.close].forEach((name) => { new Image().src = source(name) })),
    { immediate: true },
  )

  return { far: layer('far'), mid: layer('mid'), near: layer('near'), close: layer('close') }
}
