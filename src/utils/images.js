const base = import.meta.env.BASE_URL

const srcset = (image, widths) => widths.map((width) => `${image(width)} ${width}w`).join(', ')

export const tableImage = (width) => `${base}img/table/cloth-${width}.webp`
export const tableSrcset = srcset(tableImage, [900, 1600])
export const dishImage = (id, width) => `${base}img/dishes/${id}-${width}.webp`
export const dishSrcset = (id) => srcset((width) => dishImage(id, width), [600, 1100])
export const pieceImage = (name) => `${base}img/pieces/${name}.webp`
