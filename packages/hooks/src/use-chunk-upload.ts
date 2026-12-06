import { ref } from 'vue'
import { createChunks, fileFingerprint, DEFAULT_CHUNK_SIZE } from '@xw-ui/utils'

/** 分片上传由业务注入的请求，组件不写 URL */
export interface ChunkUploadRequest {
  /** 秒传：hash 已存在则带 url 回来 */
  checkHash?: (hash: string) => Promise<{ exists: boolean; url?: string }>
  /** 上传第 index 片 */
  uploadChunk: (p: { hash: string; index: number; file: Blob }) => Promise<void>
  /** 全部分片成功后合并 */
  merge: (p: { hash: string; filename: string; chunks: number }) => Promise<{ url: string }>
}

export interface ChunkUploadOptions {
  /** 分片字节，默认 5MB */
  chunkSize?: number
  /** 并发数，默认 3 */
  concurrent?: number
  /** 单片失败重试次数，默认 3 */
  retry?: number
  /** 0–100 进度回调 */
  onProgress?: (percent: number) => void
}

const DONE_KEY = 'xw-upload-chunks:'

/**
 * 读出已成功分片序号，刷新页面可续传。只存序号，不存文件体。
 * @param hash 文件指纹
 */
function readDone(hash: string): Set<number> {
  if (typeof localStorage === 'undefined') {
    return new Set()
  }
  try {
    const raw = localStorage.getItem(DONE_KEY + hash)
    return new Set(raw ? (JSON.parse(raw) as number[]) : [])
  } catch {
    return new Set()
  }
}

function writeDone(hash: string, done: Set<number>) {
  if (typeof localStorage === 'undefined') {
    return
  }
  localStorage.setItem(DONE_KEY + hash, JSON.stringify([...done]))
}

function clearDone(hash: string) {
  if (typeof localStorage === 'undefined') {
    return
  }
  localStorage.removeItem(DONE_KEY + hash)
}

/**
 * 对单个任务做有限次重试。
 * @param fn 一次尝试
 * @param retry 最多次数
 */
async function withRetry(fn: () => Promise<void>, retry: number) {
  let last: unknown
  for (let i = 0; i < retry; i += 1) {
    try {
      await fn()
      return
    } catch (err) {
      last = err
    }
  }
  throw last
}

/**
 * 分片、并发、重试、续传。给 XwUpload 用，也可业务页单独调。
 */
export function useChunkUpload() {
  const uploading = ref(false)
  const percent = ref(0)

  /**
   * 上传一个文件。
   * @param file 原始文件
   * @param request 注入的 check / chunk / merge
   * @param options 切片与并发
   * @returns 合并后的 url
   */
  async function upload(
    file: File,
    request: ChunkUploadRequest,
    options: ChunkUploadOptions = {},
  ): Promise<string> {
    const chunkSize = options.chunkSize ?? DEFAULT_CHUNK_SIZE
    const concurrent = options.concurrent ?? 3
    const retry = options.retry ?? 3

    uploading.value = true
    percent.value = 0
    try {
      const hash = await fileFingerprint(file)
      const hit = await request.checkHash?.(hash)
      if (hit?.exists && hit.url) {
        percent.value = 100
        options.onProgress?.(100)
        clearDone(hash)
        return hit.url
      }

      const chunks = createChunks(file, chunkSize)
      const done = readDone(hash)
      const pending = chunks.map((_, index) => index).filter((i) => !done.has(i))

      let finished = done.size
      const total = chunks.length || 1
      const report = () => {
        const p = Math.round((finished / total) * 100)
        percent.value = p
        options.onProgress?.(p)
      }
      report()

      let cursor = 0
      const workers = Array.from({ length: Math.min(concurrent, pending.length) || 0 }, async () => {
        while (cursor < pending.length) {
          const index = pending[cursor]
          cursor += 1
          await withRetry(() => request.uploadChunk({ hash, index, file: chunks[index] }), retry)
          done.add(index)
          writeDone(hash, done)
          finished += 1
          report()
        }
      })
      await Promise.all(workers)

      const result = await request.merge({ hash, filename: file.name, chunks: chunks.length })
      clearDone(hash)
      percent.value = 100
      options.onProgress?.(100)
      return result.url
    } finally {
      uploading.value = false
    }
  }

  return { upload, uploading, percent }
}
