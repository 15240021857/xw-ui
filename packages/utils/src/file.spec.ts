import { describe, expect, it } from 'vitest'
import { createChunks } from './file'

describe('createChunks', () => {
  it('按大小切开，末片可更短', () => {
    const blob = new Blob([new Uint8Array(10)])
    const chunks = createChunks(blob, 3)
    expect(chunks).toHaveLength(4)
    expect(chunks[0].size).toBe(3)
    expect(chunks[3].size).toBe(1)
  })

  it('空文件返回空数组', () => {
    expect(createChunks(new Blob([]), 3)).toEqual([])
  })

  it('非法 chunkSize 抛错', () => {
    expect(() => createChunks(new Blob([1]), 0)).toThrow()
  })
})
