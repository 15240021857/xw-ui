import fs from 'node:fs'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'

function findRepoRoot(start: string) {
  let dir = start
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, 'pnpm-workspace.yaml'))) {
      return dir
    }
    dir = path.dirname(dir)
  }
  return start
}

const repoRoot = findRepoRoot(process.cwd())

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, repoRoot, '')
  return {
    plugins: [
      vue(),
      {
        name: 'xw-world-key',
        transform(code, id) {
          if (id.replace(/\\/g, '/').endsWith('tianditu-demo.ts')) {
            return code.replaceAll('__XW_WORLD_KEY__', JSON.stringify(env.world_key ?? ''))
          }
        },
      },
    ],
    envDir: repoRoot,
    envPrefix: ['VITE_', 'world_'],
    server: {
      port: 5174,
    },
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' },
      },
    },
  }
})
