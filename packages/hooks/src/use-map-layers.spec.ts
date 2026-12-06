import { describe, expect, it } from 'vitest'
import { useMapLayers } from './use-map-layers'

describe('useMapLayers', () => {
  const source = [
    { id: 'alarm', label: '告警', visible: true },
    { id: 'device', label: '设备', visible: true },
  ]

  it('setVisible 不改原数组', () => {
    const { layers, setVisible } = useMapLayers(source)
    setVisible('alarm', false)
    expect(layers.value.find((l) => l.id === 'alarm')?.visible).toBe(false)
    expect(source[0].visible).toBe(true)
  })

  it('下钻栈可进可退', () => {
    const { drillStack, drill, drillUp } = useMapLayers(source)
    drill({ adcode: '110000', label: '示范市' })
    drill({ adcode: '110101', label: '示范区' })
    expect(drillStack.value).toHaveLength(2)
    drillUp()
    expect(drillStack.value[0].adcode).toBe('110000')
  })
})
