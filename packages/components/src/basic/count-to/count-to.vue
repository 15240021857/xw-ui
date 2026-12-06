<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import type { XwCountToProps } from './types'

/**
 * 看板 KPI 数字滚动。页面卸载时取消 rAF，避免集控大屏切页泄漏。
 */
defineOptions({ name: 'XwCountTo' })

const props = withDefaults(defineProps<XwCountToProps>(), {
  start: 0,
  duration: 1200,
  digits: 0,
})

const ns = useNamespace('count-to')
const display = ref(props.start.toFixed(props.digits))

let frame = 0

/**
 * 从 start 插值到 end。
 * @param from 起始
 * @param to 目标
 */
function animate(from: number, to: number) {
  cancelAnimationFrame(frame)
  const begin = performance.now()
  const span = Math.max(props.duration, 0)

  const tick = (now: number) => {
    const elapsed = span === 0 ? 1 : Math.min((now - begin) / span, 1)
    // ease-out：前期快、末端收住，符合 KPI 观感
    const eased = 1 - (1 - elapsed) ** 3
    display.value = (from + (to - from) * eased).toFixed(props.digits)
    if (elapsed < 1) {
      frame = requestAnimationFrame(tick)
    }
  }

  frame = requestAnimationFrame(tick)
}

watch(
  () => [props.start, props.end, props.duration, props.digits] as const,
  ([from, to]) => animate(from, to),
)

onMounted(() => animate(props.start, props.end))
onUnmounted(() => cancelAnimationFrame(frame))
</script>

<template>
  <span :class="ns.b()">
    <span v-if="prefix" :class="ns.e('affix')">{{ prefix }}</span>
    <span :class="ns.e('num')">{{ display }}</span>
    <span v-if="suffix" :class="ns.e('affix')">{{ suffix }}</span>
  </span>
</template>

<style scoped lang="scss">
.xw-count-to {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  font-size: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--xw-text);

  &__affix {
    font-size: var(--xw-font-size, 14px);
    font-weight: 400;
    color: var(--xw-text-secondary);
  }
}
</style>
