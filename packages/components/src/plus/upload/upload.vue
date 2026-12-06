<script setup lang="ts">
import { ElButton, ElMessage, ElUpload } from 'element-plus'
import type { UploadRequestOptions } from 'element-plus'
import { useChunkUpload, useNamespace } from '@xw-ui/hooks'
import type { XwUploadProps } from './types'

/** 默认 10MB，超过则分片 */
const DEFAULT_THRESHOLD = 10 * 1024 * 1024

/**
 * 普通上传 + 大文件分片。一个组件、chunk 开关，禁止再拆两个壳。
 * 传输协议由 httpRequest / uploadChunk / merge / checkHash 注入。
 */
defineOptions({ name: 'XwUpload' })

const props = withDefaults(defineProps<XwUploadProps>(), {
  chunk: false,
  chunkThreshold: DEFAULT_THRESHOLD,
  buttonText: '选择文件',
})

const ns = useNamespace('upload')
const { upload: chunkUpload } = useChunkUpload()

/**
 * 是否走分片：显式 chunk，或体积超过阈值且注入了分片函数。
 * @param file 待传文件
 */
function shouldChunk(file: File) {
  if (!props.uploadChunk || !props.merge) {
    return false
  }
  return props.chunk || file.size >= props.chunkThreshold
}

async function customRequest(options: UploadRequestOptions) {
  const file = options.file as File
  try {
    if (props.maxSize && file.size > props.maxSize) {
      throw new Error('文件超过大小限制')
    }
    let url = ''
    if (shouldChunk(file)) {
      url = await chunkUpload(
        file,
        {
          checkHash: props.checkHash,
          uploadChunk: props.uploadChunk!,
          merge: props.merge!,
        },
        {
          chunkSize: props.chunkSize,
          onProgress: (percent) => {
            options.onProgress?.({ percent } as never)
          },
        },
      )
    } else if (props.httpRequest) {
      const res = await props.httpRequest(file)
      url = res.url
      options.onProgress?.({ percent: 100 } as never)
    } else {
      throw new Error('未注入 httpRequest 或分片函数')
    }
    options.onSuccess?.({ url })
  } catch (err) {
    const message = err instanceof Error ? err.message : '上传失败'
    ElMessage.error(message)
    options.onError?.(err as never)
  }
}
</script>

<template>
  <el-upload
    :class="ns.b()"
    :http-request="customRequest"
    :limit="limit"
    :accept="accept"
    :on-exceed="() => ElMessage.warning('超出数量限制')"
  >
    <template #trigger>
      <el-button type="primary">{{ buttonText }}</el-button>
    </template>
  </el-upload>
</template>
