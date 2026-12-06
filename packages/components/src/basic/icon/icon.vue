<script setup lang="ts">
import { useNamespace } from '@xw-ui/hooks'
import type { XwIconProps } from './types'

/**
 * 统一 SVG 入口，消灭各项目 iconfont 混用。
 * 颜色走 currentColor，由外层文字色或 Token 控制。
 *
 * @slot 自定义 SVG，传入后不再渲染内置图形
 */
defineOptions({ name: 'XwIcon' })

withDefaults(defineProps<XwIconProps>(), {
  size: 14,
})

const ns = useNamespace('icon')
</script>

<template>
  <i :class="ns.b()" :style="{ width: `${size}px`, height: `${size}px` }" aria-hidden="true">
    <slot>
      <svg v-if="name === 'copy'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      <svg v-else-if="name === 'check'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <svg v-else-if="name === 'warning'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
      <svg v-else-if="name === 'empty'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
      <svg v-else-if="name === 'lock'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
      <svg v-else-if="name === 'device'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6M9 13h6M9 17h4" />
      </svg>
    </slot>
  </i>
</template>

<style scoped lang="scss">
.xw-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: inherit;
  line-height: 1;

  :deep(svg) {
    width: 100%;
    height: 100%;
    display: block;
  }
}
</style>
