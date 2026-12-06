<script setup lang="ts">
import { ElDatePicker } from 'element-plus'
import { useNamespace } from '@xw-ui/hooks'
import { RANGE_SHORTCUTS } from './shortcuts'
import type { DateRange, XwRangePickerProps } from './types'

/**
 * 监视曲线查询时间窗。快捷项固定，避免每页手写一遍。
 */
defineOptions({ name: 'XwRangePicker' })

withDefaults(defineProps<XwRangePickerProps>(), {
  placeholder: () => ['开始时间', '结束时间'] as [string, string],
})

const model = defineModel<DateRange | undefined>()
const ns = useNamespace('range-picker')
</script>

<template>
  <el-date-picker
    v-model="model"
    :class="ns.b()"
    type="datetimerange"
    :shortcuts="RANGE_SHORTCUTS"
    :start-placeholder="placeholder[0]"
    :end-placeholder="placeholder[1]"
    range-separator="至"
  />
</template>
