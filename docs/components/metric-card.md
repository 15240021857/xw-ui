# MetricCard 指标卡

遥测名称、实时值、环比、阈值色、超时变灰。不传 `unit` 时按 W 走 `formatUnit`。

## 演示

<script setup>
import { XwMetricCard } from '@xw-ui/components'

const now = Date.now()
</script>

<div class="demo-row">
  <XwMetricCard name="有功功率" :value="1856000" :trend="0.032" :updated-at="now" />
  <XwMetricCard name="日发电量" :value="128.4" unit="MWh" :trend="-0.018" :updated-at="now" />
  <XwMetricCard name="逆变器温度" :value="86" unit="℃" :threshold="80" :updated-at="now - 120000" />
</div>

<style>
.demo-row {
  display: flex;
  flex-wrap: wrap;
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
| name | 指标名 | `string` | — |
| value | 实时值 | `number` | — |
| unit | 自定义单位；传入则不自动进位 | `string` | — |
| digits | 小数位 | `number` | `2` |
| threshold | 绝对值达此值变告警红 | `number` | — |
| trend | 环比，`0.12` = +12% | `number` | — |
| updatedAt | 数据时间戳 ms | `number` | — |
| staleMs | 超时变灰 | `number` | `60000` |
