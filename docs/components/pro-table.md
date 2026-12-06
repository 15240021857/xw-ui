# ProTable 表格

loading、空态、分页、多选。列继续写 ElTableColumn。

## 演示

<script setup>
import { ref } from 'vue'
import { XwProTable, XwStatusDot } from '@xw-ui/components'

const page = ref(1)
const pageSize = ref(10)
const data = [
  { name: '东区 #1 逆变器', status: 'running' },
  { name: '东区 #2 逆变器', status: 'fault' },
]
</script>

<XwProTable v-model:page="page" v-model:page-size="pageSize" :data="data" :total="2">
  <el-table-column prop="name" label="名称" />
  <el-table-column label="状态">
    <template #default="{ row }">
      <XwStatusDot :status="row.status" />
    </template>
  </el-table-column>
</XwProTable>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| data | 当前页数据 | `unknown[]` | `[]` |
| loading | 加载中 | `boolean` | `false` |
| total | 总条数 | `number` | `0` |
| selection | 多选列 | `boolean` | `false` |
| page / pageSize | 分页，支持 v-model | `number` | `1` / `20` |

### Slots

| 名称 | 说明 |
|---|---|
| default | ElTableColumn |
| toolbar | 表格上方工具栏 |
