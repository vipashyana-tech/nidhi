// Copia el build de Vite (dist/) a la carpeta de estaticos del backend Django
// para que este sirva la SPA React en la ruta `/nidhi/`.
//
// Destino: D:\Workspace\Django\samatha_api\nidhi_dist\
import { cpSync, rmSync, existsSync, mkdirSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const srcDir = path.resolve(__dirname, '../dist')
const destDir = path.resolve(__dirname, '../../../Django/samatha_api/nidhi_dist')

if (!existsSync(srcDir)) {
  console.error('No existe dist/. Ejecuta primero el build (npm run build).')
  process.exit(1)
}

// Limpiar el destino para no dejar archivos obsoletos.
rmSync(destDir, { recursive: true, force: true })
mkdirSync(destDir, { recursive: true })

cpSync(srcDir, destDir, { recursive: true })

console.log(`Build copiado a ${destDir}`)
