/** unplugin-vue-components 的组件解析结果 */
export interface ComponentResolveResult {
  name: string
  from: string
}

/** 播放器 / 点云 / 地图走子路径，避免工单系统背上 three / ol */
const SUBPATH: Record<string, string> = {
  XwPlayer: '@xw-ui/components/player',
  XwPointCloud: '@xw-ui/components/point-cloud',
  XwMap: '@xw-ui/components/map',
}

/**
 * 把模板里的 `XwStatusDot` 解析到 `@xw-ui/components`。
 * 业务项目配进 unplugin-vue-components 的 `resolvers`。
 * @param name 模板中的组件名
 * @returns 匹配到的包路径；非 Xw 前缀返回空
 */
export function XwUiResolver(name: string): ComponentResolveResult | undefined {
  if (!name.startsWith('Xw')) {
    return undefined
  }
  return { name, from: SUBPATH[name] ?? '@xw-ui/components' }
}
