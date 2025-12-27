import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cambia esta URL si tu backend está en otro puerto o dirección
const BACKEND_URL = 'https://localhost:7291'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: BACKEND_URL,
        changeOrigin: true,
        secure: false // Permite certificados auto-firmados
      }
    }
  }
})
