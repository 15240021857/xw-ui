import { describe, expect, it } from 'vitest'
import { createStorage } from './storage'

function memoryStorage(): Storage {
  const map = new Map<string, string>()
  return {
    get length() {
      return map.size
    },
    clear() {
      map.clear()
    },
    getItem(key: string) {
      return map.get(key) ?? null
    },
    key(index: number) {
      return [...map.keys()][index] ?? null
    },
    removeItem(key: string) {
      map.delete(key)
    },
    setItem(key: string, value: string) {
      map.set(key, value)
    },
  }
}

describe('createStorage', () => {
  it('空命名空间抛错', () => {
    expect(() => createStorage('  ')).toThrow(/namespace/)
  })

  it('读写带前缀，互不影响', () => {
    const area = memoryStorage()
    const oms = createStorage('oms', area)
    const ems = createStorage('ems', area)
    oms.set('token', { v: 1 })
    ems.set('token', { v: 2 })
    expect(oms.get('token')).toEqual({ v: 1 })
    expect(ems.get('token')).toEqual({ v: 2 })
    expect(area.getItem('xw:oms:token')).toBeTruthy()
  })

  it('clear 只清本命名空间', () => {
    const area = memoryStorage()
    const oms = createStorage('oms', area)
    const ems = createStorage('ems', area)
    oms.set('a', 1)
    ems.set('b', 2)
    oms.clear()
    expect(oms.get('a')).toBeUndefined()
    expect(ems.get('b')).toBe(2)
  })

  it('坏 JSON 回落到 fallback', () => {
    const area = memoryStorage()
    area.setItem('xw:oms:bad', '{')
    const oms = createStorage('oms', area)
    expect(oms.get('bad', 0)).toBe(0)
  })
})
