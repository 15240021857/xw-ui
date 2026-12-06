# DictSelect 字典选择

注入 `getter(code)`，同一编码内存缓存。组件不写死 URL。

## 演示

<script setup>
import { ref } from 'vue'
import { XwDictSelect } from '@xw-ui/components'

const status = ref()

function getDict(code) {
  if (code === 'device_status') {
    return Promise.resolve([
      { label: '运行', value: 'running' },
      { label: '故障', value: 'fault' },
      { label: '离线', value: 'offline' },
    ])
  }
  return Promise.resolve([])
}
</script>

<XwDictSelect v-model="status" code="device_status" :getter="getDict" placeholder="设备状态" />

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| code | 字典编码 | `string` | — |
| getter | `(code) => Promise<{label,value}[]>` | `Function` | — |
| multiple | 多选 | `boolean` | `false` |
| placeholder | 占位 | `string` | `请选择` |

v-model 为选中值。
