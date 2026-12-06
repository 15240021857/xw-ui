# AssetTree 资产树

懒加载、关键字过滤、节点状态点。`fieldMap` 适配新能源场站、电网间隔、物联网网关，不写死层级名。

## 演示

<script setup>
import { ref } from 'vue'
import { XwAssetTree } from '@xw-ui/components'

const selected = ref('未选择')

const data = [
  {
    stationId: 'east',
    stationName: '东区场站',
    runStatus: 'running',
    children: [
      { stationId: 'inv-1', stationName: '逆变器 #1', runStatus: 'running', children: [] },
      { stationId: 'inv-2', stationName: '逆变器 #2', runStatus: 'alarm', children: [] },
      { stationId: 'box', stationName: '箱变', runStatus: 'standby', children: [] },
    ],
  },
  {
    stationId: 'west',
    stationName: '西区场站',
    runStatus: 'offline',
    children: [{ stationId: 'inv-9', stationName: '逆变器 #9', runStatus: 'fault', children: [] }],
  },
]

const fieldMap = { id: 'stationId', label: 'stationName', status: 'runStatus' }

function onSelect({ id, path }) {
  selected.value = `${path.join(' / ')}（${id}）`
}
</script>

<div class="demo-box">
  <XwAssetTree :data="data" :field-map="fieldMap" default-expand-all @select="onSelect" />
  <p class="demo-meta">当前：{{ selected }}</p>
</div>

<style>
.demo-box {
  padding: 16px;
  border: 1px solid var(--xw-border, #e2e8f0);
  border-radius: 8px;
  margin: 12px 0 24px;
}
.demo-meta {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--xw-text-secondary, #64748b);
}
</style>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| data | 根数据 | `unknown[]` | `[]` |
| fieldMap | `id` / `label` / `children` / `status` | `XwAssetFieldMap` | 同名字段 |
| filter | 受控关键字 | `string` | — |
| load | 懒加载 `(node) => Promise<unknown[]>` | `Function` | — |
| defaultExpandAll | 非懒加载时展开全部 | `boolean` | `false` |

### Events

| 事件 | 说明 |
|---|---|
| select | `{ id, path, node }`，path 为从根到当前的 id 链 |

### Slots

| 名称 | 说明 |
|---|---|
| default | `{ node }` 自定义节点 |
