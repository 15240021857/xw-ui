import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitepress'

const require = createRequire(import.meta.url)

/**
 * 停掉 VitePress 自带 Vite 5 的 esbuild 长驻进程，避免构建结束后留下 esbuild.exe。
 */
async function stopBundledEsbuild() {
  const vitepressPkg = require.resolve('vitepress/package.json')
  const vitePkg = require.resolve('vite/package.json', {
    paths: [path.dirname(vitepressPkg)],
  })
  const esbuildEntry = require.resolve('esbuild', {
    paths: [path.dirname(vitePkg)],
  })
  const esbuild = await import(pathToFileURL(esbuildEntry).href)
  await esbuild.stop?.()
}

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
const env = loadEnv('development', repoRoot, '')
/** 本地 `/`；GitHub Pages 由 CI 注入 `DOCS_BASE=/xw-ui/` */
const docsBase = process.env.DOCS_BASE || '/'
/** 本地 .env 优先，Pages 构建用仓库 Secret WORLD_KEY。只进文档 Demo，不进组件库 */
const worldKey = env.world_key || process.env.WORLD_KEY || process.env.world_key || ''

/**
 * 给全员看的文档站。发 GitHub Pages 或把 dist 挂内网 nginx。
 * Playground 不部署。
 */
export default defineConfig({
  title: 'xw-ui',
  description: '新能源 / 电网 / 物联网中台组件库',
  async buildEnd() {
    await stopBundledEsbuild()
    // 停掉 esbuild 后，Node 22 上 stdout/stderr 管道仍占着事件循环。日志写完再退出。
    setImmediate(() => {
      process.exit(0)
    })
  },
  lang: 'zh-CN',
  base: docsBase,
  lastUpdated: true,
  vite: {
    server: {
      port: 8082,
      strictPort: true,
    },
    envDir: repoRoot,
    envPrefix: ['VITE_', 'world_'],
    plugins: [
      {
        name: 'xw-world-key',
        transform(code, id) {
          if (id.replace(/\\/g, '/').endsWith('tianditu-demo.ts')) {
            return code.replaceAll('__XW_WORLD_KEY__', JSON.stringify(worldKey))
          }
        },
      },
    ],
    ssr: {
      noExternal: ['@xw-ui/components', '@xw-ui/hooks', '@xw-ui/utils'],
    },
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' },
      },
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '组件', link: '/components/icon' },
      { text: 'Hooks', link: '/guide/hooks' },
      { text: 'Utils', link: '/guide/utils' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '介绍', link: '/guide/introduction' },
            { text: '快速开始', link: '/guide/getting-started' },
            { text: 'Hooks', link: '/guide/hooks' },
            { text: 'Utils', link: '/guide/utils' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'StatusDot 状态点', link: '/components/status-dot' },
            { text: 'UnitValue 量纲', link: '/components/unit-value' },
            { text: 'CountTo 数字滚动', link: '/components/count-to' },
            { text: 'Ellipsis 截断', link: '/components/ellipsis' },
            { text: 'CopyText 复制', link: '/components/copy-text' },
            { text: 'Empty 空状态', link: '/components/empty' },
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: 'Watermark 水印', link: '/components/watermark' },
            { text: 'VirtualList 虚拟列表', link: '/components/virtual-list' },
          ],
        },
        {
          text: 'EP 增强',
          items: [
            { text: 'SearchForm 查询表单', link: '/components/search-form' },
            { text: 'ProTable 表格', link: '/components/pro-table' },
            { text: 'DictSelect 字典', link: '/components/dict-select' },
            { text: 'ModalForm 弹窗表单', link: '/components/modal-form' },
            { text: 'RangePicker 时间范围', link: '/components/range-picker' },
            { text: 'Upload 上传', link: '/components/upload' },
          ],
        },
        {
          text: '业务组件',
          items: [
            { text: 'AssetTree 资产树', link: '/components/asset-tree' },
            { text: 'MetricCard 指标卡', link: '/components/metric-card' },
            { text: 'Player 播放器', link: '/components/player' },
            { text: 'PointCloud 点云', link: '/components/point-cloud' },
            { text: 'Map 地图壳', link: '/components/map' },
          ],
        },
      ],
    },
    socialLinks: [],
    outline: { label: '本页' },
    search: { provider: 'local' },
  },
})
