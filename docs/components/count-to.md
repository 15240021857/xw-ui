# CountTo 数字滚动

看板 KPI 用。切页会取消动画，避免集控大屏泄漏 rAF。

## 演示

<script setup>
import { XwCountTo } from '@xw-ui/components'
</script>

<div class="demo-row">
  <XwCountTo :end="12860" suffix=" kWh" />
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
| start | 起始值 | `number` | `0` |
| end | 目标值 | `number` | — |
| duration | 动画时长 ms | `number` | `1200` |
| digits | 小数位 | `number` | `0` |
| prefix | 前缀 | `string` | — |
| suffix | 后缀 | `string` | — |
