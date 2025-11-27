import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8085', // Tu Gateway
        changeOrigin: true,
        secure: false,
        // 👇 ESTA LÍNEA ES MÁGICA:
        // Convierte "/api/usuarios" -> "/usuarios" antes de enviarlo a Java
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    }
  }
})