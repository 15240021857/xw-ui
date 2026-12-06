# Skeleton 骨架屏

看板加载用，避免遥测刷新闪白。

## 演示

<script setup>
import { XwSkeleton } from '@xw-ui/components'
</script>

<div class="demo-row">
  <XwSkeleton :rows="4" />
</div>

<style>
.demo-row {
  padding: 16px;
  border: 1px solid var(--xw-border, #e2e8f0);
  border-radius: 8px;
  margin: 12px 0 24px;
}
</style>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| rows | 行数 | `number` | `3` |
| animated | 是否闪动 | `boolean` | `true` |
