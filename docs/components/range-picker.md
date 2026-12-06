# RangePicker 时间范围

监视曲线快捷窗：近 1 小时 / 4 小时 / 今天 / 昨天 / 近 7 天 / 近 30 天。

## 演示

<script setup>
import { ref } from 'vue'
import { XwRangePicker } from '@xw-ui/components'

const range = ref()
</script>

<XwRangePicker v-model="range" />

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| placeholder | 起止占位 | `[string, string]` | `['开始时间','结束时间']` |

v-model 为 `[Date, Date]`。
