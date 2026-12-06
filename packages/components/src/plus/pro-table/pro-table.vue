<script setup lang="ts">
import { ElPagination, ElTable, ElTableColumn } from 'element-plus'
import { useNamespace } from '@xw-ui/hooks'
import XwEmpty from '../../basic/empty/empty.vue'
import type { XwProTableEmits, XwProTableProps } from './types'

/**
 * 后台列表骨架：loading、空态、分页、多选。列仍用 ElTableColumn，不造表格内核。
 *
 * @slot 表格列
 * @slot toolbar 表格上方工具栏
 * @event selection-change 多选变化
 */
defineOptions({ name: 'XwProTable' })

withDefaults(defineProps<XwProTableProps>(), {
  data: () => [],
  loading: false,
  total: 0,
  selection: false,
})
const emit = defineEmits<XwProTableEmits>()

const page = defineModel<number>('page', { default: 1 })
const pageSize = defineModel<number>('pageSize', { default: 20 })

const ns = useNamespace('pro-table')

function onSelectionChange(rows: unknown[]) {
  emit('selection-change', rows)
}
</script>

<template>
  <div :class="ns.b()">
    <div v-if="$slots.toolbar" :class="ns.e('toolbar')">
      <slot name="toolbar" />
    </div>
    <el-table v-loading="loading" :data="data" size="small" @selection-change="onSelectionChange">
      <el-table-column v-if="selection" type="selection" width="48" />
      <slot />
      <template #empty>
        <XwEmpty v-if="!loading" type="data" />
      </template>
    </el-table>
    <div :class="ns.e('pager')">
      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next"
        size="small"
        background
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.xw-pro-table {
  &__toolbar {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 8px;
  }

  &__pager {
    display: flex;
    justify-content: flex-end;
    padding-top: 12px;
  }
}
</style>
