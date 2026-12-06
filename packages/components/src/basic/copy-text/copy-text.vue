<script setup lang="ts">
import { useClipboard, useNamespace } from '@xw-ui/hooks'
import XwIcon from '../icon/icon.vue'
import type { XwCopyTextEmits, XwCopyTextProps } from './types'

/**
 * 一键复制设备 SN、工单号、点表 ID。
 *
 * @event copied 写入剪贴板成功，参数为原文
 */
defineOptions({ name: 'XwCopyText' })

const props = defineProps<XwCopyTextProps>()
const emit = defineEmits<XwCopyTextEmits>()

const ns = useNamespace('copy-text')
const { copy, copied } = useClipboard()

/** 点击复制；成功后约 1.2s 收回勾 */
async function onCopy() {
  const ok = await copy(props.text)
  if (ok) {
    emit('copied', props.text)
    window.setTimeout(() => {
      copied.value = false
    }, 1200)
  }
}
</script>

<template>
  <span :class="ns.b()">
    <span :class="ns.e('value')">{{ text }}</span>
    <button type="button" :class="ns.e('btn')" :title="copied ? '已复制' : '复制'" @click="onCopy">
      <XwIcon :name="copied ? 'check' : 'copy'" :size="14" />
    </button>
  </span>
</template>

<style scoped lang="scss">
.xw-copy-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--xw-font-size-sm, 12px);
  color: var(--xw-text);

  &__value {
    font-variant-numeric: tabular-nums;
  }

  &__btn {
    display: inline-flex;
    border: 0;
    padding: 0;
    background: transparent;
    color: var(--xw-color-primary);
    cursor: pointer;
    line-height: 1;
  }
}
</style>
