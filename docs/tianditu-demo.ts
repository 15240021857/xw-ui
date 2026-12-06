import { tiandituXyz } from '@xw-ui/components/map'

declare const __XW_WORLD_KEY__: string

/** 文档演示用底图。tk 编译期注入（本地 .env 或 Pages 的 WORLD_KEY），不进组件源码。 */
export const demoBasemap = {
  urls: tiandituXyz(__XW_WORLD_KEY__),
  attribution: '天地图',
}
