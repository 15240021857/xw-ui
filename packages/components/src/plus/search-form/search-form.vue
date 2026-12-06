<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElForm } from 'element-plus'
import { useNamespace } from '@xw-ui/hooks'
import type { XwSearchFormEmits, XwSearchFormProps } from './types'

/**
 * 列表页查询区：展开收起、查询、重置。表单项走默认插槽，不封装 Input。
 *
 * @slot 放置 ElFormItem
 */
defineOptions({ name: 'XwSearchForm' })

withDefaults(defineProps<XwSearchFormProps>(), {
  collapsedCount: 3,
  expandable: true,
})
const emit = defineEmits<XwSearchFormEmits>()

const ns = useNamespace('search-form')
const expanded = ref(false)

function onSearch() {
  emit('search')
}

function onReset() {
  emit('reset')
}
</script>

<template>
  <el-form :class="ns.b()" :model="model" @submit.prevent="onSearch">
    <div
      :class="[ns.e('fields'), ns.is('collapsed', expandable && !expanded)]"
      :style="{ '--xw-search-collapsed': String(collapsedCount) }"
    >
      <slot />
    </div>
    <div :class="ns.e('actions')">
      <el-button native-type="submit" type="primary">查询</el-button>
      <el-button native-type="button" @click="onReset">重置</el-button>
      <el-button v-if="expandable" native-type="button" link @click="expanded = !expanded">
        {{ expanded ? '收起' : '展开' }}
      </el-button>
    </div>
  </el-form>
</template>

<style scoped lang="scss">
.xw-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  align-items: flex-start;
  margin-bottom: 12px;

  &__fields {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    flex: 1;
  }

  &__fields.is-collapsed :deep(.el-form-item:nth-child(n + 4)) {
    display: none;
  }

  &__actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
    padding-top: 2px;
  }
}
</style>
