# UnitValue 量纲数值

功率自动进位为 kW / MW，超限改告警色。原始值约定为 W。

## 演示

<script setup>
import { XwUnitValue } from '@xw-ui/components'
</script>

<div class="demo-row">
  <XwUnitValue :value="500" />
  <XwUnitValue :value="12500" />
  <XwUnitValue :value="2500000" />
  <XwUnitValue :value="1800000" :threshold="1000000" />
</div>

<style>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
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
| value | 原始数值，单位 W | `number` | — |
| digits | 小数位 | `number` | `2` |
| threshold | 超限阈值（W），达到后告警红 | `number` | — |
