<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import { formatUnit } from '@xw-ui/utils'
import type { XwUnitValueProps } from './types'

/**
 * 数值 + 单位 + 超限变色。功率进位复用 formatUnit，避免五套系统精度对不上。
 */
defineOptions({ name: 'XwUnitValue' })

const props = withDefaults(defineProps<XwUnitValueProps>(), {
  digits: 2,
})

const ns = useNamespace('unit-value')

/** 进位后的展示值和单位 */
const formatted = computed(() => formatUnit(props.value ?? Number.NaN, props.digits))

/** 绝对值达到阈值则告警红，否则运行绿 */
const overLimit = computed(() => {
  const raw = props.value
  const limit = props.threshold
  if (limit == null || raw == null || !Number.isFinite(raw)) {
    return false
  }
  return Math.abs(raw) >= limit
})
</script>

<template>
  <span :class="[ns.b(), ns.is('over', overLimit), ns.is('ok', !overLimit && Number.isFinite(value))]">
    <span :class="ns.e('num')">{{ formatted.value }}</span>
    <span v-if="formatted.unit" :class="ns.e('unit')">{{ formatted.unit }}</span>
  </span>
</template>

<style scoped lang="scss">
.xw-unit-value {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  font-size: var(--xw-font-size, 14px);
  color: var(--xw-text);

  &__num {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }

  &__unit {
    font-size: var(--xw-font-size-sm, 12px);
    color: var(--xw-text-secondary);
  }

  &.is-ok {
    color: var(--xw-status-running);
  }

  &.is-over {
    color: var(--xw-alarm-critical);

    .xw-unit-value__unit {
      color: var(--xw-alarm-critical);
    }
  }
}
</style>
