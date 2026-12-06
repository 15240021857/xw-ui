<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElDialog, ElForm } from 'element-plus'
import type { FormInstance } from 'element-plus'
import { useNamespace } from '@xw-ui/hooks'
import type { XwModalFormEmits, XwModalFormProps } from './types'

/**
 * 新增/编辑弹窗表单。校验失败不关闭；确定按钮可挂 loading。
 *
 * @slot 表单项（ElFormItem）
 * @event confirm 校验通过
 * @event cancel 点取消或关窗
 */
defineOptions({ name: 'XwModalForm' })

const props = withDefaults(defineProps<XwModalFormProps>(), {
  title: '编辑',
  confirmLoading: false,
  width: 480,
})
const emit = defineEmits<XwModalFormEmits>()

const visible = defineModel<boolean>({ default: false })
const ns = useNamespace('modal-form')
const formRef = ref<FormInstance>()

async function onConfirm() {
  if (!formRef.value) {
    emit('confirm')
    return
  }
  try {
    await formRef.value.validate()
    emit('confirm')
  } catch {
    // 校验失败保持打开
  }
}

function onCancel() {
  visible.value = false
  emit('cancel')
}
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :width="width"
    :close-on-click-modal="false"
    :class="ns.b()"
    @close="emit('cancel')"
  >
    <el-form ref="formRef" :model="model" :rules="rules" label-width="88px">
      <slot />
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="props.confirmLoading" @click="onConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>
