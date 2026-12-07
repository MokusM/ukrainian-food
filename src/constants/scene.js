import { language } from '@/utils/language'

export const tables = {
  cloth: {
    image: 'cloth',
    alt: {
      uk: 'Круглий стіл під лляною скатертиною з червоно-чорною вишивкою хрестиком',
      en: 'A round table under a linen tablecloth with red and black cross-stitch embroidery',
    }[language],
  },
  rushnyk: {
    image: 'rushnyk',
    alt: {
      uk: 'Дубовий круглий стіл з вишитим рушником посередині',
      en: 'A round oak table with an embroidered rushnyk towel across the middle',
    }[language],
  },
}

export const layouts = {
  desktop: {
    width: 1440,
    height: 900,
    table: { x: 990, y: 505, size: 800, tilt: 57, perspective: 2400, ring: 0.36, plate: 450, thickness: 24 },
    drag: 320,
    particles: { count: 110, size: 1.25, area: [560, 60, 1430, 830] },
    backdrop: {
      x: 990,
      y: 430,
      glow: 470,
      fade: { axis: 'x', stops: [[600, 0], [740, 1]] },
      rings: [
        { r: 330, kind: 'line', speed: 0 },
        { r: 455, kind: 'stitch', speed: 0.3, spacing: 15, size: 3.2 },
        { r: 610, kind: 'stitch', speed: -0.18, spacing: 19, size: 3.6 },
        { r: 790, kind: 'line', speed: 0 },
      ],
    },
    close: [
      { layer: 'close', x: 1478, y: 420, w: 300, r: -20 },
      { layer: 'close', x: 700, y: 900, w: 300, r: 14 },
    ],
    slots: [
      { layer: 'near', x: 1290, y: 250, w: 220, r: -14 },
      { layer: 'near', x: 600, y: 752, w: 190, r: -10 },
      { layer: 'near', x: 1300, y: 790, w: 175, r: 8 },
      { layer: 'mid', x: 1075, y: 175, w: 120, r: 28 },
      { layer: 'mid', x: 705, y: 330, w: 120, r: 18 },
      { layer: 'mid', x: 1345, y: 530, w: 105, r: -20 },
      { layer: 'far', x: 860, y: 140, w: 100, r: -12 },
      { layer: 'far', x: 665, y: 175, w: 80, r: 20 },
      { layer: 'far', x: 1205, y: 105, w: 90, r: 30 },
    ],
  },
  mobile: {
    width: 390,
    height: 844,
    table: { x: 195, y: 410, size: 500, tilt: 57, perspective: 1400, ring: 0.34, plate: 280, thickness: 14 },
    drag: 160,
    particles: { count: 50, size: 0.9, area: [0, 170, 390, 640] },
    backdrop: {
      x: 195,
      y: 380,
      glow: 250,
      fade: { axis: 'y', stops: [[100, 0], [150, 1], [560, 1], [605, 0]] },
      rings: [
        { r: 170, kind: 'line', speed: 0 },
        { r: 235, kind: 'stitch', speed: 0.3, spacing: 10, size: 2 },
        { r: 315, kind: 'stitch', speed: -0.18, spacing: 12, size: 2.3 },
        { r: 420, kind: 'line', speed: 0 },
      ],
    },
    close: [
      { layer: 'close', x: 410, y: 470, w: 140, r: -20 },
      { layer: 'close', x: -25, y: 470, w: 110, r: 14 },
    ],
    slots: [
      { layer: 'near', x: 332, y: 262, w: 112, r: -14 },
      { layer: 'near', x: 40, y: 566, w: 112, r: -10 },
      { layer: 'near', x: 342, y: 560, w: 92, r: 8 },
      { layer: 'mid', x: 258, y: 205, w: 62, r: 28 },
      { layer: 'mid', x: 58, y: 290, w: 66, r: 18 },
      { layer: 'mid', x: 372, y: 400, w: 54, r: -20 },
      { layer: 'far', x: 160, y: 225, w: 52, r: -12 },
      { layer: 'far', x: 22, y: 225, w: 44, r: 20 },
      { layer: 'far', x: 366, y: 150, w: 46, r: 30 },
    ],
  },
}

export const parallax = { far: 10, mid: 22, near: 40, close: 75 }
