<script setup lang="ts">
import { ElOption, ElSelect } from 'element-plus'
import { useDict, useNamespace } from '@xw-ui/hooks'
import type { XwDictSelectProps } from './types'

/**
 * 数据字典下拉。同一 code 走 useDict 内存缓存，避免每个表单各打一遍。
 */
defineOptions({ name: 'XwDictSelect' })

const props = withDefaults(defineProps<XwDictSelectProps>(), {
  placeholder: '请选择',
})

const model = defineModel<string | string[] | undefined>()

const ns = useNamespace('dict-select')
const { options, loading } = useDict(
  () => props.code,
  (code) => props.getter(code),
)
</script>

<template>
  <el-select
    v-model="model"
    :class="ns.b()"
    :multiple="multiple"
    :placeholder="placeholder"
    :disabled="disabled"
    :loading="loading"
    clearable
    filterable
  >
    <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
  </el-select>
</template>
