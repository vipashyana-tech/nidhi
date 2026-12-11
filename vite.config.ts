import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuracion de Vite para la SPA Nidhi.
 *
 * El `base` real se inyecta en el script `build:copy` (`--base /static/nidhi/`)
 * para que Django sirva los assets desde `/static/nidhi/` (STATICFILES_DIRS
 * con el prefijo `nidhi`). En desarrollo (`npm run dev`) se usa el base por
 * defecto.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5175,
    strictPort: true,
    // Permite accesos desde cualquier host (ngrok, LAN) durante el desarrollo.
    allowedHosts: true,
    proxy: {
      // Redirige las llamadas a la API hacia el backend Django durante el desarrollo.
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
