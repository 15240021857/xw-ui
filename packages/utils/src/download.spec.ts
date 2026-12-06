import { afterEach, describe, expect, it, vi } from 'vitest'
import { downloadBlob, sanitizeFilename } from './download'

describe('sanitizeFilename', () => {
  it('替换非法字符', () => {
    expect(sanitizeFilename('a/b:c?.csv')).toBe('a_b_c_.csv')
  })

  it('空串回落到 download', () => {
    expect(sanitizeFilename('   ')).toBe('download')
  })
})

describe('downloadBlob', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('无 DOM 时返回 false', () => {
    vi.stubGlobal('document', undefined)
    expect(downloadBlob('hi', 'a.txt')).toBe(false)
  })

  it('挂 a 标签并 revoke', () => {
    const clicks: string[] = []
    const link = {
      href: '',
      download: '',
      rel: '',
      click() {
        clicks.push(this.download)
      },
    }
    const body = {
      appendChild: vi.fn(),
      removeChild: vi.fn(),
    }
    vi.stubGlobal('document', {
      createElement: () => link,
      body,
    })
    vi.stubGlobal('URL', {
      createObjectURL: () => 'blob:mock',
      revokeObjectURL: vi.fn(),
    })
    expect(downloadBlob('hello', '工单.csv')).toBe(true)
    expect(link.download).toBe('工单.csv')
    expect(clicks).toEqual(['工单.csv'])
    expect(body.appendChild).toHaveBeenCalled()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock')
  })
})
