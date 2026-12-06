import { describe, expect, it } from 'vitest'
import { filterAssetNodes, mapAssetNodes } from './map-nodes'

describe('mapAssetNodes', () => {
  it('按 fieldMap 读场站字段', () => {
    const nodes = mapAssetNodes(
      [{ stationId: 's1', stationName: '东区', runStatus: 'running', children: [] }],
      { id: 'stationId', label: 'stationName', status: 'runStatus' },
    )
    expect(nodes[0]).toMatchObject({ id: 's1', label: '东区', status: 'running' })
  })
})

describe('filterAssetNodes', () => {
  const nodes = mapAssetNodes([
    {
      id: 'site',
      label: '东区场站',
      children: [
        { id: '1', label: '逆变器 #1', children: [] },
        { id: '2', label: '箱变', children: [] },
      ],
    },
  ])

  it('命中子节点时保留场站', () => {
    const filtered = filterAssetNodes(nodes, '逆变器')
    expect(filtered[0].id).toBe('site')
    expect(filtered[0].children?.map((c) => c.id)).toEqual(['1'])
  })
})
