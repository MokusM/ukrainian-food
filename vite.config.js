import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { imageSizes, mobileQuery } from './src/constants/breakpoint.js'

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    {
      name: 'image-sizes',
      transformIndexHtml: (html) => html.replace('%TABLE_SIZES%', imageSizes.table),
    },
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
