/** 默认分片大小 5MB，适配内网固件包 */
export const DEFAULT_CHUNK_SIZE = 5 * 1024 * 1024

/**
 * 把文件切成固定大小的 Blob 列表，最后一片可短于 chunkSize。
 * @param file 原始文件或 Blob
 * @param chunkSize 分片字节数，默认 5MB；必须大于 0
 * @returns 按序号排列的分片
 */
export function createChunks(file: Blob, chunkSize = DEFAULT_CHUNK_SIZE): Blob[] {
  if (chunkSize <= 0) {
    throw new Error('chunkSize 必须大于 0')
  }
  const chunks: Blob[] = []
  let offset = 0
  while (offset < file.size) {
    chunks.push(file.slice(offset, offset + chunkSize))
    offset += chunkSize
  }
  return chunks
}

/**
 * 用文件前 2MB + 大小做指纹，供秒传 / 续传键。不引入 spark-md5。
 * @param file 原始文件
 */
export async function fileFingerprint(file: File): Promise<string> {
  const head = file.slice(0, Math.min(file.size, 2 * 1024 * 1024))
  const buf = await head.arrayBuffer()
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', buf)
    const hex = [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
    return `${hex}-${file.size}`
  }
  return `${file.name}-${file.size}-${file.lastModified}`
}
