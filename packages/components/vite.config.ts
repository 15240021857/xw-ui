import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { createLibConfig } from '../../internal/vite/lib'

const dir = fileURLToPath(new URL('.', import.meta.url))

export default createLibConfig({
  dir,
  entry: {
    index: 'src/index.ts',
    player: 'src/business/player/index.ts',
    'point-cloud': 'src/business/point-cloud/index.ts',
    map: 'src/business/map/index.ts',
  },
  external: [
    'vue',
    'element-plus',
    '@xw-ui/hooks',
    '@xw-ui/utils',
    'three',
    'ol',
    'mpegts.js',
    'hls.js',
  ],
  plugins: [vue()],
})
