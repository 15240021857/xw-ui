# Upload 上传

普通上传 + 分片续传。超过 10MB（或 `chunk`）走分片。请求函数全部注入，不绑 OSS。

## 演示

下面用 mock 函数，不连真实网关。

<script setup>
import { XwUpload } from '@xw-ui/components'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

async function httpRequest(file) {
  await delay(300)
  return { url: `/mock/${file.name}` }
}

async function uploadChunk() {
  await delay(80)
}

async function merge({ filename }) {
  await delay(100)
  return { url: `/mock/${filename}` }
}
</script>

<XwUpload :http-request="httpRequest" :upload-chunk="uploadChunk" :merge="merge" chunk :chunk-size="1024" />

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| httpRequest | 小文件上传 `(file) => { url }` | `Function` | — |
| uploadChunk | 分片 `( { hash, index, file } )` | `Function` | — |
| merge | 合并 | `Function` | — |
| checkHash | 秒传 | `Function` | — |
| chunk | 强制分片 | `boolean` | `false` |
| chunkThreshold | 超过则分片，字节 | `number` | `10MB` |
| chunkSize | 分片大小 | `number` | `5MB` |
| limit / maxSize / accept | 数量、大小、类型 | — | — |
