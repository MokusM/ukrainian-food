import { readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imageSizes, mobileQuery } from './src/constants/breakpoint.js'

function notFoundFonts() {
  let fonts = []
  let outDir = ''
  return {
    name: 'not-found-fonts',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    generateBundle(_, bundle) {
      fonts = Object.values(bundle).filter((file) => file.type === 'asset' && file.fileName.endsWith('.woff2'))
    },
    closeBundle() {
      const file = join(outDir, '404.html')
      const html = readFileSync(file, 'utf8').replace(/%FONT:([\w-]+)%/g, (_, name) => {
        const font = fonts.find((f) => [...(f.originalFileNames ?? []), ...(f.names ?? [])].some((n) => basename(n) === `${name}.woff2`))
        if (!font) throw new Error(`404.html asks for a font that is not in the build: ${name}`)
        return `/ukrainian-food/${font.fileName}`
      })
      writeFileSync(file, html)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    {
      name: 'image-sizes',
      transformIndexHtml: (html) => html.replace('%TABLE_SIZES%', imageSizes.table),
    },
    notFoundFonts(),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  css: {
    preprocessorOptions: {
      scss: { additionalData: `@use "@/assets/scss/variables" as * with ($mobile: '${mobileQuery}');\n` },
    },
  },
})
