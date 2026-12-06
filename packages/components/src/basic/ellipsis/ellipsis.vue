<script setup lang="ts">
import { useNamespace } from '@xw-ui/hooks'
import type { XwEllipsisProps } from './types'

/**
 * 设备名 / 点位名超长截断。完整内容放 native title，不绑 Element Plus Tooltip。
 *
 * @slot 覆盖 text 的展示内容；title 仍用 text，避免插槽里套组件导致 title 丢失
 */
defineOptions({ name: 'XwEllipsis' })

const props = withDefaults(defineProps<XwEllipsisProps>(), {
  line: 1,
})

const ns = useNamespace('ellipsis')
</script>

<template>
  <span
    :class="[ns.b(), ns.is('multi', props.line > 1)]"
    :style="{ webkitLineClamp: String(props.line) }"
    :title="props.text"
  >
    <slot>{{ props.text }}</slot>
  </span>
</template>

<style scoped lang="scss">
.xw-ellipsis {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  font-size: var(--xw-font-size, 14px);
  color: var(--xw-text);

  &.is-multi {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    white-space: normal;
  }
}
</style>
