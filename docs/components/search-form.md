# SearchForm 查询表单

列表页查询区：展开收起、查询、重置。表单项仍用 ElFormItem，不封装 Input。

## 演示

<script setup>
import { reactive } from 'vue'
import { XwSearchForm } from '@xw-ui/components'

const q = reactive({ name: '', station: '', inverter: '', line: '' })
</script>

<XwSearchForm :model="q" @search="() => {}" @reset="() => { q.name = ''; q.station = ''; q.inverter = ''; q.line = '' }">
  <el-form-item label="名称">
    <el-input v-model="q.name" placeholder="设备名称" clearable />
  </el-form-item>
  <el-form-item label="场站">
    <el-input v-model="q.station" placeholder="场站" clearable />
  </el-form-item>
  <el-form-item label="逆变器">
    <el-input v-model="q.inverter" placeholder="逆变器" clearable />
  </el-form-item>
  <el-form-item label="线路">
    <el-input v-model="q.line" placeholder="收起后隐藏" clearable />
  </el-form-item>
</XwSearchForm>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| model | ElForm 的 model | `object` | — |
| collapsedCount | 收起时保留前几项（当前样式按 3 项） | `number` | `3` |
| expandable | 是否显示展开/收起 | `boolean` | `true` |

### Events

| 名称 | 说明 |
|---|---|
| search | 点查询或回车 |
| reset | 点重置 |

### Slots

| 名称 | 说明 |
|---|---|
| default | ElFormItem 列表 |
