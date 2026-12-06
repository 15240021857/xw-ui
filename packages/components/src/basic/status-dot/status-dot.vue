<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import { XW_STATUS_LABEL, type XwStatusDotProps, type XwStatusType } from './types'

/**
 * 运行状态点：监视页、树节点、表格行最高频。
 * 零依赖 Element Plus。
 *
 * @slot 覆盖默认文案
 */
defineOptions({ name: 'XwStatusDot' })

const props = withDefaults(defineProps<XwStatusDotProps>(), {
  status: 'offline',
})

const ns = useNamespace('status-dot')

/** 无自定义 text 时用状态中文 */
const label = computed(() => props.text ?? XW_STATUS_LABEL[props.status as XwStatusType])
</script>

<template>
  <span :class="[ns.b(), ns.is(status)]">
    <i :class="ns.e('dot')" />
    <span v-if="$slots.default || label" :class="ns.e('text')">
      <slot>{{ label }}</slot>
    </span>
  </span>
</template>

<style scoped lang="scss">
.xw-status-dot {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--xw-font-size-sm, 12px);
  color: var(--xw-text, #0f172a);
  line-height: 1;

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--xw-status-offline);
    flex-shrink: 0;
  }

  &.is-running &__dot {
    background: var(--xw-status-running);
  }

  &.is-standby &__dot {
    background: var(--xw-status-standby);
  }

  &.is-fault &__dot {
    background: var(--xw-status-fault);
  }

  &.is-offline &__dot {
    background: var(--xw-status-offline);
  }

  &.is-alarm &__dot {
    background: var(--xw-status-alarm);
  }
}
</style>
