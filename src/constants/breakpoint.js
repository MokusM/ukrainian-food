const mobileWidth = 767
const mobileAspect = '9/10'

export const mobileQuery = `(max-width: ${mobileWidth}px), (max-aspect-ratio: ${mobileAspect})`

const sizes = (mobile, desktop) => `(max-width: ${mobileWidth}px) ${mobile}, (max-aspect-ratio: ${mobileAspect}) ${mobile}, ${desktop}`

export const imageSizes = {
  table: sizes('130vw', '60vw'),
  plate: sizes('75vw', '38vw'),
  chapter: sizes('100vw', '55vw'),
}
