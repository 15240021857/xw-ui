<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import XwIcon from '../icon/icon.vue'
import type { XwEmptyProps, XwEmptyType } from './types'

/**
 * 统一空状态：无数据 / 无权限 / 无设备，避免各页面文案和图标不一致。
 *
 * @slot 覆盖默认说明
 */
defineOptions({ name: 'XwEmpty' })

const props = withDefaults(defineProps<XwEmptyProps>(), {
  type: 'data',
})

const ns = useNamespace('empty')

/** 类型 → 默认中文说明 */
const DEFAULT_DESC: Record<XwEmptyType, string> = {
  data: '暂无数据',
  permission: '暂无权限',
  device: '暂无设备',
}

/** 类型 → 内置图标 */
const ICON: Record<XwEmptyType, 'empty' | 'lock' | 'device'> = {
  data: 'empty',
  permission: 'lock',
  device: 'device',
}

const desc = computed(() => props.description ?? DEFAULT_DESC[props.type])
</script>

<template>
  <div :class="[ns.b(), ns.is(type)]">
    <XwIcon :name="ICON[type]" :size="36" />
    <p :class="ns.e('desc')">
      <slot>{{ desc }}</slot>
    </p>
  </div>
</template>

<style scoped lang="scss">
.xw-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 32px 16px;
  color: var(--xw-text-secondary);
  font-size: var(--xw-font-size, 14px);

  &__desc {
    margin: 0;
  }
}
</style>
