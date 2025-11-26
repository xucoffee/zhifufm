import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  outDir: 'dist',
  format: ['cjs', 'esm', 'iife'],
  globalName:'zhifufm',
  dts: true,
  sourcemap: true,
  clean: true,
})
