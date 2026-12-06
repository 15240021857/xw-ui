import { describe, expect, it } from 'vitest'
import { XwUiResolver } from './index'

describe('XwUiResolver', () => {
  it('重型组件走子路径', () => {
    expect(XwUiResolver('XwMap')).toEqual({ name: 'XwMap', from: '@xw-ui/components/map' })
    expect(XwUiResolver('XwPlayer')).toEqual({
      name: 'XwPlayer',
      from: '@xw-ui/components/player',
    })
    expect(XwUiResolver('XwPointCloud')).toEqual({
      name: 'XwPointCloud',
      from: '@xw-ui/components/point-cloud',
    })
  })

  it('其余 Xw 前缀走主入口', () => {
    expect(XwUiResolver('XwStatusDot')).toEqual({
      name: 'XwStatusDot',
      from: '@xw-ui/components',
    })
  })

  it('非 Xw 不解析', () => {
    expect(XwUiResolver('ElButton')).toBeUndefined()
  })
})
