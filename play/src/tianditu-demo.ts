import { tiandituXyz } from '@xw-ui/components/map'

declare const __XW_WORLD_KEY__: string

/** Playground 演示用底图。tk 编译期从根目录 .env 注入。 */
export const demoBasemap = {
  urls: tiandituXyz(__XW_WORLD_KEY__),
  attribution: '天地图',
}
