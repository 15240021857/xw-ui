import type { ChunkUploadRequest } from '@xw-ui/hooks'

/** 普通上传成功后的地址 */
export interface SimpleUploadResult {
  url: string
}

/** 上传组件入参。请求全部注入，禁止写死 URL / OSS SDK */
export interface XwUploadProps extends Partial<ChunkUploadRequest> {
  /** 普通上传（小文件） */
  httpRequest?: (file: File) => Promise<SimpleUploadResult>
  /** 强制分片；不传则按文件是否超过 chunkThreshold */
  chunk?: boolean
  /** 超过该字节走分片，默认 10MB */
  chunkThreshold?: number
  /** 分片大小，默认 5MB */
  chunkSize?: number
  /** 数量上限 */
  limit?: number
  /** 单文件大小上限字节 */
  maxSize?: number
  /** accept，如 image/*,.bin */
  accept?: string
  /** 按钮文案 */
  buttonText?: string
}
