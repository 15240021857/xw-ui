import { fileURLToPath } from 'node:url'
import { createLibConfig } from '../../internal/vite/lib'

const dir = fileURLToPath(new URL('.', import.meta.url))

export default createLibConfig({
  dir,
  entry: 'src/index.ts',
  external: ['vue', '@xw-ui/utils', 'mpegts.js', 'hls.js'],
})
