import { describe, expect, it, vi, beforeEach } from 'vitest'
import { clearDictCache, useDict } from './use-dict'

describe('useDict', () => {
  beforeEach(() => {
    clearDictCache()
  })

  it('同一 code 只请求一次', async () => {
    const getter = vi.fn().mockResolvedValue([{ label: '运行', value: 'running' }])
    const a = useDict('status', getter)
    const b = useDict('status', getter)
    await Promise.resolve()
    await Promise.resolve()
    expect(a.options.value[0].value).toBe('running')
    expect(b.options.value[0].value).toBe('running')
    expect(getter).toHaveBeenCalledTimes(1)
  })

  it('refresh 会再次请求', async () => {
    const getter = vi.fn().mockResolvedValue([{ label: '运行', value: 'running' }])
    const { refresh } = useDict('status', getter)
    await Promise.resolve()
    await refresh()
    expect(getter).toHaveBeenCalledTimes(2)
  })
})
