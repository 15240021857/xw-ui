<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import type { XwWatermarkProps } from './types'

/**
 * 页面水印（姓名+工号）。用 CSS 重复绘制，不截屏业务内容。
 *
 * @slot 被盖在水印下面的业务内容
 */
defineOptions({ name: 'XwWatermark' })

const props = withDefaults(defineProps<XwWatermarkProps>(), {
  fontSize: 14,
  rotate: -22,
  gap: 160,
})

const ns = useNamespace('watermark')

/** 规范化为多行文案 */
const lines = computed(() => {
  const raw = props.content
  if (raw == null || raw === '') {
    return []
  }
  return Array.isArray(raw) ? raw.filter(Boolean) : [raw]
})

/**
 * 用 SVG data URI 做平铺背景，避免 canvas 跨域和清晰度问题。
 */
const bg = computed(() => {
  if (!lines.value.length) {
    return ''
  }
  const size = props.gap
  const font = props.fontSize
  const rows = lines.value
    .map(
      (line, i) =>
        `<text x="0" y="${font + i * (font + 6)}" fill="${ink()}" fill-opacity="0.08" font-size="${font}" font-family="sans-serif">${escapeXml(line)}</text>`,
    )
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><g transform="rotate(${props.rotate} ${size / 2} ${size / 2})">${rows}</g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})

/**
 * 水印颜色取 --xw-text。data URI 无法直接写 CSS 变量。
 */
function ink() {
  if (typeof document === 'undefined') {
    return '#0f172a'
  }
  return getComputedStyle(document.documentElement).getPropertyValue('--xw-text').trim() || '#0f172a'
}

/**
 * SVG 文本转义，防止工号里的 & 弄坏 data URI。
 * @param value 原始水印字
 */
function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
</script>

<template>
  <div :class="ns.b()">
    <div :class="ns.e('content')">
      <slot />
    </div>
    <div
      v-if="bg"
      :class="ns.e('mark')"
      :style="{ backgroundImage: bg, backgroundSize: `${gap}px ${gap}px` }"
    />
  </div>
</template>

<style scoped lang="scss">
.xw-watermark {
  position: relative;
  min-height: 120px;

  &__content {
    position: relative;
    z-index: 1;
  }

  &__mark {
    pointer-events: none;
    position: absolute;
    inset: 0;
    z-index: 2;
    background-repeat: repeat;
  }
}
</style>
