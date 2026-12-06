# ModalForm 弹窗表单

校验失败不关闭。确定按钮可挂 loading。

## 演示

<script setup>
import { reactive, ref } from 'vue'
import { XwModalForm } from '@xw-ui/components'

const visible = ref(false)
const form = reactive({ name: '' })
const rules = { name: [{ required: true, message: '请输入名称', trigger: 'blur' }] }
</script>

<el-button type="primary" @click="visible = true">新增设备</el-button>

<XwModalForm v-model="visible" title="新增设备" :model="form" :rules="rules" @confirm="visible = false">
  <el-form-item label="名称" prop="name">
    <el-input v-model="form.name" />
  </el-form-item>
</XwModalForm>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| modelValue | 是否可见 | `boolean` | `false` |
| title | 标题 | `string` | `编辑` |
| model | 表单数据 | `object` | — |
| rules | 校验规则 | `FormRules` | — |
| confirmLoading | 确定 loading | `boolean` | `false` |

### Events

| 名称 | 说明 |
|---|---|
| confirm | 校验通过 |
| cancel | 取消或关窗 |
