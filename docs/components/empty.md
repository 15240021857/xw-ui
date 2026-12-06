# Empty 空状态

无数据 / 无权限 / 无设备三种空态，文案和图标统一。

## 演示

<script setup>
import { XwEmpty } from '@xw-ui/components'
</script>

<div class="demo-grid">
  <XwEmpty type="data" />
  <XwEmpty type="permission" />
  <XwEmpty type="device" />
</div>

<style>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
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
| type | 空态语义 | `'data' \| 'permission' \| 'device'` | `'data'` |
| description | 覆盖默认说明 | `string` | — |

### Slots

| 名称 | 说明 |
|---|---|
| default | 覆盖默认说明 |
