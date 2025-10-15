import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  },
  base: '/nikolai-strom-portfolio/', // Замените на имя вашего репозитория
  preview: {
    port: 3000
  }
})
