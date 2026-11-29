import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Every supported WebView and browser reads woff2, so the older .woff copies of the fonts only add size.
  css: { postcss: { plugins: [{ postcssPlugin: 'woff2-only', Declaration: { src: (d) => { d.value = d.value.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '') } } }] } },
  test: { include: ['tests/**/*.test.ts'] },
})
