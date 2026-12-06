# Icon 图标

统一 SVG 入口。内置运维高频图标；颜色继承文字色，不写死色值。

## 演示

<script setup>
import { XwIcon } from '@xw-ui/components'
</script>

<div class="demo-row">
  <span class="demo-item"><XwIcon name="copy" /> copy</span>
  <span class="demo-item"><XwIcon name="check" /> check</span>
  <span class="demo-item"><XwIcon name="warning" /> warning</span>
  <span class="demo-item"><XwIcon name="empty" /> empty</span>
  <span class="demo-item"><XwIcon name="lock" /> lock</span>
  <span class="demo-item"><XwIcon name="device" /> device</span>
</div>

<style>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--xw-border, #e2e8f0);
  border-radius: 8px;
  margin: 12px 0 24px;
}
.demo-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--xw-text-secondary);
}
</style>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| name | 内置图标名 | `'copy' \| 'check' \| 'warning' \| 'empty' \| 'lock' \| 'device'` | — |
| size | 边长 px | `number` | `14` |

### Slots

| 名称 | 说明 |
|---|---|
| default | 自定义 SVG，传入后不再渲染内置图形 |
