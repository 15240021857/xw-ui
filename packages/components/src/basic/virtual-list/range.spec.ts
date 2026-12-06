import { describe, expect, it } from 'vitest'
import { getVirtualRange } from './range'

describe('getVirtualRange', () => {
  it('滚到中部时带 buffer 切片', () => {
    const range = getVirtualRange(400, 40, 200, 100, 2)
    expect(range.start).toBe(8)
    expect(range.end).toBe(17)
    expect(range.totalHeight).toBe(4000)
    expect(range.offset).toBe(320)
  })

  it('顶部不会出现负 start', () => {
    const range = getVirtualRange(0, 40, 200, 10, 4)
    expect(range.start).toBe(0)
    expect(range.end).toBe(10)
  })
})
