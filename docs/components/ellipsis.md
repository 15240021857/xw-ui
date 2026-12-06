# Ellipsis 文本截断

设备名、点位名超长时截断，完整内容放 native `title`。

## 演示

<script setup>
import { XwEllipsis } from '@xw-ui/components'
</script>

<div class="demo-row" style="max-width: 240px">
  <XwEllipsis text="#3 逆变器-东区组串 12-A 相电压越限测点" />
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
| text | 完整文案，同时用于展示和 title | `string` | — |
| line | 展示行数 | `number` | `1` |

### Slots

| 名称 | 说明 |
|---|---|
| default | 覆盖展示内容；title 仍用 `text` |
