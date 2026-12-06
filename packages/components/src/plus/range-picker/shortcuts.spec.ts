import { describe, expect, it } from 'vitest'
import { RANGE_SHORTCUTS } from './shortcuts'

describe('RANGE_SHORTCUTS', () => {
  it('六项快捷且返回起止 Date', () => {
    expect(RANGE_SHORTCUTS).toHaveLength(6)
    const [start, end] = RANGE_SHORTCUTS[0].value()
    expect(start).toBeInstanceOf(Date)
    expect(end).toBeInstanceOf(Date)
    expect(end.getTime() - start.getTime()).toBe(3600 * 1000)
  })
})
