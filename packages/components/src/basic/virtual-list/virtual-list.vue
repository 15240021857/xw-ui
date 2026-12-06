<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import { getVirtualRange } from './range'
import type { XwVirtualListProps } from './types'

/**
 * 固定行高虚拟列表。千级逆变器 / 电表 / 告警不要一次性挂节点。
 *
 * @slot 行内容，参数 `{ item, index }`
 */
defineOptions({ name: 'XwVirtualList' })

const props = withDefaults(defineProps<XwVirtualListProps>(), {
  height: 240,
  buffer: 4,
})

const ns = useNamespace('virtual-list')
const scrollTop = ref(0)

const range = computed(() =>
  getVirtualRange(scrollTop.value, props.itemHeight, props.height, props.data.length, props.buffer),
)

const slice = computed(() => props.data.slice(range.value.start, range.value.end))

function onScroll(e: Event) {
  const el = e.target
  if (el instanceof HTMLElement) {
    scrollTop.value = el.scrollTop
  }
}
</script>

<template>
  <div :class="ns.b()" :style="{ height: `${height}px` }" @scroll="onScroll">
    <div :class="ns.e('phantom')" :style="{ height: `${range.totalHeight}px` }" />
    <div :class="ns.e('window')" :style="{ transform: `translateY(${range.offset}px)` }">
      <div
        v-for="(item, i) in slice"
        :key="range.start + i"
        :class="ns.e('item')"
        :style="{ height: `${itemHeight}px` }"
      >
        <slot :item="item" :index="range.start + i" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xw-virtual-list {
  position: relative;
  overflow: auto;
  border: 1px solid var(--xw-border);
  border-radius: var(--xw-radius, 4px);
  font-size: var(--xw-font-size-sm, 12px);
  color: var(--xw-text);

  &__phantom {
    width: 100%;
  }

  &__window {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }

  &__item {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    padding: 0 12px;
    border-bottom: 1px solid var(--xw-border);
  }
}
</style>
