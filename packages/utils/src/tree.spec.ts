import { describe, expect, it } from 'vitest'
import { filterTree, findNode, listToTree } from './tree'

describe('listToTree', () => {
  it('按 parentId 挂到父节点下', () => {
    const tree = listToTree([
      { id: 'a', parentId: '', name: '场站' },
      { id: 'b', parentId: 'a', name: '逆变器' },
      { id: 'c', parentId: 'b', name: '组串' },
    ])
    expect(tree).toHaveLength(1)
    expect((tree[0].children as { id: string }[])[0].id).toBe('b')
  })

  it('找不到父的节点当根', () => {
    const tree = listToTree([
      { id: '1', parentId: 'missing' },
      { id: '2', parentId: '1' },
    ])
    expect(tree.map((n) => n.id)).toEqual(['1'])
  })
})

describe('findNode / filterTree', () => {
  const tree = [
    {
      id: 'site',
      label: '东区场站',
      children: [
        { id: 'inv', label: '逆变器 #1', children: [] },
        { id: 'box', label: '箱变', children: [] },
      ],
    },
  ]

  it('按 id 找到深层节点', () => {
    expect(findNode(tree, (n) => n.id === 'inv')?.label).toBe('逆变器 #1')
  })

  it('关键字命中子节点时保留父路径', () => {
    const filtered = filterTree(tree, (n) => n.label.includes('逆变器'))
    expect(filtered).toHaveLength(1)
    expect(filtered[0].id).toBe('site')
    expect(filtered[0].children).toHaveLength(1)
    expect(filtered[0].children[0].id).toBe('inv')
  })
})
