import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración para GitHub Pages en https://javierc30111-ops.github.io/aprendiendo-a-amarte/
export default defineConfig({
  base: '/aprendiendo-a-amarte/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
