# CopyText 复制文本

复制 SN、工单号、点表 ID。成功后图标短暂变成勾。

## 演示

<script setup>
import { XwCopyText } from '@xw-ui/components'
</script>

<div class="demo-row">
  <XwCopyText text="INV-SN-2024-00881" />
</div>

<style>
.demo-row {
  padding: 16px;
  border: 1px solid var(--xw-border, #e2e8f0);
  border-radius: 8px;
  margin: 12px 0 24px;
}
</style>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| text | 展示并复制的内容 | `string` | — |

### Events

| 名称 | 说明 | 参数 |
|---|---|---|
| copied | 写入剪贴板成功 | `(text: string)` |
