# StatusDot 状态点

监视页、树节点、表格行用来标运行 / 待机 / 故障 / 离线 / 告警。不依赖 Element Plus。

## 演示

<script setup>
import { XwStatusDot } from '@xw-ui/components'
</script>

<div class="demo-row">
  <XwStatusDot status="running" />
  <XwStatusDot status="standby" />
  <XwStatusDot status="fault" />
  <XwStatusDot status="offline" />
  <XwStatusDot status="alarm" />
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
</style>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| status | 运行状态 | `'running' \| 'standby' \| 'fault' \| 'offline' \| 'alarm'` | `'offline'` |
| text | 点右侧文案，不传则用状态中文 | `string` | — |

### Slots

| 名称 | 说明 |
|---|---|
| default | 覆盖默认文案 |
