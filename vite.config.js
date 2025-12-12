import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { // Ojo: Esto intercepta llamadas que empiecen con /api
        target: 'http://localhost:8085',
        changeOrigin: true,
        secure: false,
      },
      // Agregamos esto para interceptar también /usuarios (Login/Registro)
      '/usuarios': {
        target: 'http://localhost:8085',
        changeOrigin: true,
        secure: false
      }
    }
  }
})