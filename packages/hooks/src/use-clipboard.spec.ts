import { describe, expect, it, vi } from 'vitest'
import { useClipboard } from './use-clipboard'

describe('useClipboard', () => {
  it('clipboard API 成功时 copied 为 true', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const { copy, copied } = useClipboard()
    const ok = await copy('INV-001')

    expect(ok).toBe(true)
    expect(copied.value).toBe(true)
    expect(writeText).toHaveBeenCalledWith('INV-001')
    vi.unstubAllGlobals()
  })

  it('clipboard 抛错时返回 false', async () => {
    vi.stubGlobal('navigator', {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    })

    const { copy, copied } = useClipboard()
    const ok = await copy('INV-001')

    expect(ok).toBe(false)
    expect(copied.value).toBe(false)
    vi.unstubAllGlobals()
  })
})
