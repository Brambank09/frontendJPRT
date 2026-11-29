import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDir = dirname(fileURLToPath(import.meta.url))

// Hasil build React langsung masuk ke static resources Spring Boot.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: resolve(projectDir, '../backend/src/main/resources/static'),
    emptyOutDir: true,
  },
})
