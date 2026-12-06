import { describe, expect, it } from 'vitest'
import { formatDate, formatDuration } from './format-date'

describe('formatDate', () => {
  it('按本地时区输出默认格式', () => {
    const date = new Date(2024, 0, 2, 3, 4, 5)
    expect(formatDate(date)).toBe('2024-01-02 03:04:05')
  })

  it('支持自定义 pattern', () => {
    const date = new Date(2024, 11, 31, 23, 59, 1, 8)
    expect(formatDate(date, 'YYYY/MM/DD HH:mm:ss.SSS')).toBe('2024/12/31 23:59:01.008')
  })

  it('无效时间返回占位', () => {
    expect(formatDate('not-a-date')).toBe('--')
  })
})

describe('formatDuration', () => {
  it('拆成时分秒', () => {
    expect(formatDuration(3_661_000)).toBe('1h 1m 1s')
  })

  it('不足一秒显示 0s', () => {
    expect(formatDuration(0)).toBe('0s')
  })

  it('负数返回占位', () => {
    expect(formatDuration(-1)).toBe('--')
  })
})
