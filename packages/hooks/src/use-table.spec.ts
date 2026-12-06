import { describe, expect, it } from 'vitest'
import { useTable } from './use-table'

describe('useTable', () => {
  it('默认第一页 20 条', () => {
    const { query } = useTable()
    expect(query.value).toEqual({ page: 1, pageSize: 20 })
  })

  it('resetPage 回到第一页', () => {
    const { page, resetPage } = useTable()
    page.value = 3
    resetPage()
    expect(page.value).toBe(1)
  })
})
