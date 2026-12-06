<script setup lang="ts">
import { useNamespace } from '@xw-ui/hooks'
import type { XwSkeletonProps } from './types'

/**
 * 看板块级骨架，避免遥测刷新时整卡闪白。
 */
defineOptions({ name: 'XwSkeleton' })

withDefaults(defineProps<XwSkeletonProps>(), {
  rows: 3,
  animated: true,
})

const ns = useNamespace('skeleton')
</script>

<template>
  <div :class="[ns.b(), ns.is('animated', animated)]">
    <div v-for="i in rows" :key="i" :class="ns.e('row')" />
  </div>
</template>

<style scoped lang="scss">
.xw-skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;

  &__row {
    height: 14px;
    border-radius: var(--xw-radius, 4px);
    background: var(--xw-border);
  }

  &__row:last-child {
    width: 62%;
  }

  &.is-animated &__row {
    background: linear-gradient(
      90deg,
      var(--xw-border) 25%,
      var(--xw-bg) 37%,
      var(--xw-border) 63%
    );
    background-size: 400% 100%;
    animation: xw-skeleton-flush 1.4s ease infinite;
  }
}

@keyframes xw-skeleton-flush {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}
</style>
