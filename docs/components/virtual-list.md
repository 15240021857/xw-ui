# VirtualList 虚拟列表

固定行高，只渲染可视区附近的行。适合千级逆变器、电表、告警。

## 演示

<script setup>
import { XwVirtualList } from '@xw-ui/components'

const data = Array.from({ length: 1000 }, (_, i) => `INV-${String(i + 1).padStart(4, '0')}`)
</script>

<XwVirtualList :data="data" :item-height="36" :height="240">
  <template #default="{ item, index }">
    {{ index + 1 }}. {{ item }}
  </template>
</XwVirtualList>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| data | 列表数据 | `unknown[]` | — |
| itemHeight | 单行高度 px，必须固定 | `number` | — |
| height | 容器高度 px | `number` | `240` |
| buffer | 上下额外渲染行数 | `number` | `4` |

### Slots

| 名称 | 说明 |
|---|---|
| default | 行内容，参数 `{ item, index }` |
