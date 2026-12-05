import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const [input, output = 'src/constants/map.json', size = '100'] = process.argv.slice(2)
if (!input) {
  console.log('usage: node scripts/build-map.mjs <geoBoundaries-UKR-ADM1.geojson> [out.json] [columns]')
  process.exit(1)
}

const regions = {
  'UA-53': 'b',
  'UA-71': 'v',
  'UA-18': 'd',
  'UA-46': 'h',
  'UA-26': 'h',
  'UA-61': 'h',
  'UA-21': 's',
}
const dishes = { b: 'borshch', v: 'varenyky', d: 'deruny', h: 'holubtsi', s: 'salo' }

const geo = JSON.parse(readFileSync(resolve(input), 'utf8'))
const features = geo.features.map((feature) => {
  const { type, coordinates } = feature.geometry
  return {
    code: regions[feature.properties.shapeISO] ?? 'o',
    polygons: type === 'Polygon' ? [coordinates] : coordinates,
  }
})

const points = features.flatMap((f) => f.polygons.flat(3))
const lons = points.filter((_, i) => i % 2 === 0)
const lats = points.filter((_, i) => i % 2 === 1)
const [west, east] = [lons.reduce((a, b) => Math.min(a, b)), lons.reduce((a, b) => Math.max(a, b))]
const [south, north] = [lats.reduce((a, b) => Math.min(a, b)), lats.reduce((a, b) => Math.max(a, b))]
const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180)

const cols = Number(size)
const step = ((east - west) * squeeze) / cols
const rows = Math.ceil((north - south) / step)

function inside(lon, lat, rings) {
  let hit = false
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i]
      const [xj, yj] = ring[j]
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit
    }
  }
  return hit
}

const grid = []
const sums = {}
for (let row = 0; row < rows; row++) {
  let line = ''
  for (let col = 0; col < cols; col++) {
    const lon = west + ((col + 0.5) * step) / squeeze
    const lat = north - (row + 0.5) * step
    const feature = features.find((f) => f.polygons.some((rings) => inside(lon, lat, rings)))
    const code = feature ? feature.code : '.'
    line += code
    if (dishes[code]) {
      const sum = (sums[code] ??= { x: 0, y: 0, n: 0 })
      sum.x += col + 0.5
      sum.y += row + 0.5
      sum.n += 1
    }
  }
  grid.push(line)
}

const centers = Object.fromEntries(
  Object.entries(sums).map(([code, { x, y, n }]) => [dishes[code], { x: +(x / n).toFixed(1), y: +(y / n).toFixed(1) }]),
)

writeFileSync(resolve(output), `${JSON.stringify({ cols, rows, codes: dishes, centers, grid }, null, 2)}\n`)
console.log(`${output}: ${cols} × ${rows}`)
console.log(grid.join('\n'))
