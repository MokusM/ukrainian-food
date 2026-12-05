import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const source = resolve(process.argv[2] ?? '../portfolio/frames/ukrainian-food/series')
const out = resolve('public/img')

const dishes = ['borshch', 'varenyky', 'deruny', 'holubtsi', 'kutia', 'salo']
const dishWidths = [600, 1100]

const tables = {
  cloth: { size: 1980, x: 30, y: 30 },
  rushnyk: { size: 1940, x: 55, y: 54 },
}
const tableWidths = [900, 1600]

const pieces = {
  'borshch-01': 'beet',
  'borshch-02': 'beet-half',
  'borshch-03': 'garlic-bulb',
  'borshch-04': 'garlic-clove',
  'borshch-05': 'garlic-clove-small',
  'borshch-06': 'bay-leaf',
  'borshch-07': 'pampushka',
  'borshch-08': 'sour-cream-spoon',
  'deruny-01': 'potato',
  'deruny-02': 'potato-half',
  'deruny-03': 'onion',
  'deruny-04': 'onion-half',
  'deruny-05': 'deruny',
  'deruny-06': 'deruny-crisp',
  'deruny-07': 'cracklings',
  'greens-01': 'dill',
  'greens-03': 'spring-onion',
  'greens-05': 'mint',
  'greens-06': 'bay-leaf-dry',
  'greens-07': 'wheat',
  'holubtsi-01': 'cabbage-leaf',
  'holubtsi-02': 'holubets',
  'holubtsi-03': 'carrot',
  'holubtsi-04': 'carrot-slice',
  'holubtsi-05': 'tomato',
  'holubtsi-06': 'tomato-half',
  'kutia-01': 'walnut',
  'kutia-02': 'walnut-kernel',
  'kutia-03': 'garlic-clove-wide',
  'kutia-05': 'raisins',
  'kutia-06': 'raisins-golden',
  'kutia-07': 'honey-spoon',
  'salo-01': 'salo-paprika',
  'salo-02': 'salo-slice',
  'salo-03': 'rye-bread',
  'salo-04': 'chili',
  'salo-05': 'garlic-clove-bare',
  'varenyky-01': 'cherries',
  'varenyky-02': 'cherries-pair',
  'varenyky-03': 'cherry',
  'varenyky-04': 'cherries-branch',
  'varenyky-05': 'cherry-half',
  'varenyky-06': 'varenyk',
  'varenyky-07': 'varenyk-sugar',
  'varenyky-09': 'sugar-cube',
}

const cutout = '[0]format=rgba,split[c][a];[a]alphaextract,erosion[al];[c][al]alphamerge'

function webp(input, output, filter, alpha) {
  execFileSync('ffmpeg', [
    '-v', 'error', '-y', '-i', input,
    '-filter_complex', filter,
    '-c:v', 'libwebp', '-quality', '80',
    '-pix_fmt', alpha ? 'yuva420p' : 'yuv420p',
    output,
  ])
  console.log(output)
}

for (const dir of ['dishes', 'table', 'pieces']) mkdirSync(join(out, dir), { recursive: true })

for (const dish of dishes) {
  for (const width of dishWidths) {
    webp(
      join(source, 'dishes', `${dish}.png`),
      join(out, 'dishes', `${dish}-${width}.webp`),
      `${cutout},scale=${width}:-2:flags=lanczos`,
      true,
    )
  }
}

for (const [name, crop] of Object.entries(tables)) {
  for (const width of tableWidths) {
    webp(
      join(source, 'table', `table-${name}.png`),
      join(out, 'table', `${name}-${width}.webp`),
      `crop=${crop.size}:${crop.size}:${crop.x}:${crop.y},scale=${width}:${width}:flags=lanczos`,
      false,
    )
  }
}

for (const [file, name] of Object.entries(pieces)) {
  webp(
    join(source, 'pieces', `${file}.png`),
    join(out, 'pieces', `${name}.webp`),
    `${cutout},scale=400:400:force_original_aspect_ratio=decrease:flags=lanczos`,
    true,
  )
}
