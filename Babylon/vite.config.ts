import path from 'node:path'
import { readFile, readdir, stat } from 'node:fs/promises'
import { defineConfig, normalizePath } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import react from '@vitejs/plugin-react'
import { liteCompat } from '@babylonjs/lite-compat/vite'

const havokWasmPath = normalizePath(
  path.resolve(
    import.meta.dirname,
    '../node_modules/@babylonjs/havok/lib/esm/HavokPhysics.wasm'
  )
)

async function directorySize(directory: string): Promise<number> {
  const entries = await readdir(directory, { withFileTypes: true })
  const sizes = await Promise.all(entries.map(async entry => {
    const entryPath = path.join(directory, entry.name)
    return entry.isDirectory()
      ? directorySize(entryPath)
      : (await stat(entryPath)).size
  }))
  return sizes.reduce((total, size) => total + size, 0)
}

export default defineConfig({
  base: './',
  cacheDir: '../node_modules/.vite/babylon',
  plugins: [
    liteCompat(),
    react(),
    {
      name: 'local-build-size',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use(async (request, response, next) => {
          if (request.url?.split('?')[0] !== '/environment.json') {
            next()
            return
          }

          try {
            const file = path.resolve('public/environment.json')
            const environment = JSON.parse(await readFile(file, 'utf8'))
            environment.downloadSize = await directorySize(
              path.resolve('dist')
            )
            response.setHeader('Content-Type', 'application/json')
            response.setHeader('Cache-Control', 'no-store')
            response.end(JSON.stringify(environment))
          } catch {
            next()
          }
        })
      }
    },
    viteStaticCopy({
      targets: [
        {
          src: havokWasmPath,
          dest: '.'
        }
      ]
    })
  ],
  worker: {
    format: 'es'
  }
})
