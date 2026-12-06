import type { DateRange } from './types'

/**
 * 工业监视常用快捷项：近 1h / 4h / 今天 / 昨天 / 近 7 天 / 近 30 天。
 */
export const RANGE_SHORTCUTS = [
  {
    text: '近 1 小时',
    value: (): DateRange => {
      const end = new Date()
      return [new Date(end.getTime() - 3600 * 1000), end]
    },
  },
  {
    text: '近 4 小时',
    value: (): DateRange => {
      const end = new Date()
      return [new Date(end.getTime() - 4 * 3600 * 1000), end]
    },
  },
  {
    text: '今天',
    value: (): DateRange => {
      const end = new Date()
      const start = new Date()
      start.setHours(0, 0, 0, 0)
      return [start, end]
    },
  },
  {
    text: '昨天',
    value: (): DateRange => {
      const start = new Date()
      start.setDate(start.getDate() - 1)
      start.setHours(0, 0, 0, 0)
      const end = new Date(start)
      end.setHours(23, 59, 59, 999)
      return [start, end]
    },
  },
  {
    text: '近 7 天',
    value: (): DateRange => {
      const end = new Date()
      return [new Date(end.getTime() - 7 * 24 * 3600 * 1000), end]
    },
  },
  {
    text: '近 30 天',
    value: (): DateRange => {
      const end = new Date()
      return [new Date(end.getTime() - 30 * 24 * 3600 * 1000), end]
    },
  },
]
