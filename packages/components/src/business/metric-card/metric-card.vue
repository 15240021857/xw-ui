<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useNamespace, usePolling } from '@xw-ui/hooks'
import XwCountTo from '../../basic/count-to/count-to.vue'
import XwUnitValue from '../../basic/unit-value/unit-value.vue'
import type { XwMetricCardProps } from './types'

/**
 * 遥测指标卡：名称、实时值、环比、阈值色、超时变灰。
 * 集控看板 / 设备详情 / 能量管理共用。
 */
defineOptions({ name: 'XwMetricCard' })

const props = withDefaults(defineProps<XwMetricCardProps>(), {
  digits: 2,
  staleMs: 60_000,
})

const ns = useNamespace('metric-card')
const now = ref(Date.now())
const { stop } = usePolling(() => {
  now.value = Date.now()
}, 5000, { immediate: false })
onUnmounted(stop)

/** 超过 staleMs 未更新则视为数据不新鲜 */
const stale = computed(() => {
  if (props.updatedAt == null) {
    return false
  }
  return now.value - props.updatedAt > props.staleMs
})

const trendText = computed(() => {
  if (props.trend == null || !Number.isFinite(props.trend)) {
    return ''
  }
  const pct = props.trend * 100
  const sign = pct > 0 ? '+' : ''
  return `${sign}${pct.toFixed(1)}%`
})

const trendUp = computed(() => (props.trend ?? 0) > 0)
const trendDown = computed(() => (props.trend ?? 0) < 0)
</script>

<template>
  <div :class="[ns.b(), ns.is('stale', stale)]">
    <div :class="ns.e('name')">{{ name }}</div>
    <div :class="ns.e('value')">
      <XwUnitValue v-if="!unit" :value="value" :digits="digits" :threshold="threshold" />
      <span v-else :class="ns.e('raw')">
        <XwCountTo :end="value ?? 0" :digits="digits" />
        <span :class="ns.e('unit')">{{ unit }}</span>
      </span>
    </div>
    <div :class="ns.e('meta')">
      <span
        v-if="trendText"
        :class="[ns.e('trend'), ns.is('up', trendUp), ns.is('down', trendDown)]"
      >
        {{ trendText }}
      </span>
      <span v-if="stale" :class="ns.e('fresh')">数据超时</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xw-metric-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--xw-border);
  border-radius: var(--xw-radius, 4px);
  background: var(--xw-bg, #fff);
  min-width: 140px;

  &__name {
    font-size: var(--xw-font-size-sm, 12px);
    color: var(--xw-text-secondary);
  }

  &__raw {
    display: inline-flex;
    align-items: baseline;
    gap: 4px;
    font-weight: 600;
  }

  &__unit {
    font-size: var(--xw-font-size-sm, 12px);
    font-weight: 400;
    color: var(--xw-text-secondary);
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 16px;
    font-size: var(--xw-font-size-sm, 12px);
  }

  &__trend.is-up {
    color: var(--xw-status-running);
  }

  &__trend.is-down {
    color: var(--xw-alarm-critical);
  }

  &__fresh {
    color: var(--xw-text-secondary);
  }

  &.is-stale {
    opacity: 0.55;
    filter: grayscale(0.4);
  }
}
</style>
