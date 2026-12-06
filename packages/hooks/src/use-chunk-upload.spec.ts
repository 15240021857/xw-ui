import { describe, expect, it, vi, beforeEach } from 'vitest'
import { useChunkUpload } from './use-chunk-upload'

describe('useChunkUpload', () => {
  beforeEach(() => {
    const store: Record<string, string> = {}
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store[k] ?? null,
      setItem: (k: string, v: string) => {
        store[k] = v
      },
      removeItem: (k: string) => {
        delete store[k]
      },
    })
  })

  it('秒传命中则不再切分', async () => {
    const uploadChunk = vi.fn()
    const merge = vi.fn()
    const { upload } = useChunkUpload()
    const file = new File([new Uint8Array(8)], 'a.bin')
    const url = await upload(file, {
      checkHash: async () => ({ exists: true, url: '/oss/a.bin' }),
      uploadChunk,
      merge,
    })
    expect(url).toBe('/oss/a.bin')
    expect(uploadChunk).not.toHaveBeenCalled()
    expect(merge).not.toHaveBeenCalled()
  })

  it('按片上传后 merge', async () => {
    const uploadChunk = vi.fn().mockResolvedValue(undefined)
    const merge = vi.fn().mockResolvedValue({ url: '/oss/b.bin' })
    const { upload } = useChunkUpload()
    const file = new File([new Uint8Array(10)], 'b.bin')
    const url = await upload(
      file,
      { uploadChunk, merge },
      { chunkSize: 4 },
    )
    expect(url).toBe('/oss/b.bin')
    expect(uploadChunk).toHaveBeenCalledTimes(3)
    expect(merge).toHaveBeenCalledWith({ hash: expect.any(String), filename: 'b.bin', chunks: 3 })
  })
})
