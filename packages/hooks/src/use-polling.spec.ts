import { describe, expect, it, vi, afterEach } from 'vitest'
import { usePolling } from './use-polling'

describe('usePolling', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('immediate 时立刻调用一次', async () => {
    const fn = vi.fn()
    const { stop } = usePolling(fn, 10_000, { immediate: true })
    await Promise.resolve()
    expect(fn).toHaveBeenCalledTimes(1)
    stop()
  })

  it('按间隔继续调用', async () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const { stop } = usePolling(fn, 1000, { immediate: false })
    await vi.advanceTimersByTimeAsync(3000)
    expect(fn).toHaveBeenCalledTimes(3)
    stop()
  })

  it('pause 后不再调用', async () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const { pause, stop } = usePolling(fn, 1000, { immediate: false })
    pause()
    await vi.advanceTimersByTimeAsync(3000)
    expect(fn).not.toHaveBeenCalled()
    stop()
  })
})
