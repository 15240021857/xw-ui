import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type PluginOption, type UserConfig } from 'vite'
import dts from 'vite-plugin-dts'

/**
 * 把 import 对上要 external 的包名（含子路径）。
 * @param id Rollup 模块 id
 * @param names 包名列表，如 vue、ol
 */
export function isExternalId(id: string, names: string[]): boolean {
  return names.some((name) => id === name || id.startsWith(`${name}/`))
}

/**
 * 多入口时在 dist 根写 player.d.ts 等，给 publishConfig 对齐 js 文件名。
 */
function writeSubpathDts(
  dir: string,
  entry: string | Record<string, string>,
): PluginOption {
  if (typeof entry === 'string') {
    return { name: 'xw-entry-dts', apply: 'build' }
  }
  return {
    name: 'xw-entry-dts',
    apply: 'build',
    closeBundle() {
      for (const [name, file] of Object.entries(entry)) {
        if (name === 'index') {
          continue
        }
        const rel = file.replace(/^src\//, './').replace(/\.ts$/, '')
        writeFileSync(
          resolve(dir, 'dist', `${name}.d.ts`),
          `export * from '${rel}'\nexport { default } from '${rel}'\n`,
        )
      }
    },
  }
}

/**
 * 各包装 ESM + dts 的共用 Vite 配置。不打 CJS。
 * @param options.dir 包根目录
 * @param options.entry 单入口路径或多入口表
 * @param options.external 不打进产物的包名
 */
export function createLibConfig(options: {
  dir: string
  entry: string | Record<string, string>
  external?: string[]
  plugins?: PluginOption[]
}): UserConfig {
  const names = options.external ?? []
  return defineConfig({
    root: options.dir,
    plugins: [
      ...(options.plugins ?? []),
      dts({
        include: ['src'],
        exclude: ['src/**/*.spec.ts'],
        tsconfigPath: resolve(options.dir, 'tsconfig.json'),
        entryRoot: 'src',
      }),
      writeSubpathDts(options.dir, options.entry),
    ],
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' },
      },
    },
    build: {
      sourcemap: true,
      emptyOutDir: true,
      cssCodeSplit: false,
      lib: {
        entry: options.entry,
        formats: ['es'],
        fileName: (_format, name) => `${name}.js`,
      },
      rollupOptions: {
        external: (id) => isExternalId(id, names),
        output: {
          assetFileNames: (asset) => {
            if (asset.name?.endsWith('.css')) {
              return 'style.css'
            }
            return '[name][extname]'
          },
        },
      },
    },
  })
}
