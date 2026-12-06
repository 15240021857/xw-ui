<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ElInput, ElTree } from 'element-plus'
import { useNamespace } from '@xw-ui/hooks'
import XwStatusDot from '../../basic/status-dot/status-dot.vue'
import { mapAssetNode, mapAssetNodes } from './map-nodes'
import type { XwAssetTreeEmits, XwAssetTreeNode, XwAssetTreeProps } from './types'

/**
 * 资产树：懒加载、关键字过滤、节点状态点。选中回传 id 路径。
 * fieldMap 适配场站 / 间隔 / 网关，不写死行业层级名。
 *
 * @slot default 自定义节点内容，参数 `{ node }`
 * @event select 选中，含 path
 */
defineOptions({ name: 'XwAssetTree' })

const props = withDefaults(defineProps<XwAssetTreeProps>(), {
  data: () => [],
  defaultExpandAll: false,
})
const emit = defineEmits<XwAssetTreeEmits>()

const ns = useNamespace('asset-tree')
const keyword = ref(props.filter ?? '')
const treeRef = ref<InstanceType<typeof ElTree>>()

watch(
  () => props.filter,
  (v) => {
    if (v != null) {
      keyword.value = v
    }
  },
)

const lazy = computed(() => typeof props.load === 'function')
const treeData = computed(() => mapAssetNodes(props.data, props.fieldMap, lazy.value))

const treeProps = {
  label: 'label',
  children: 'children',
  isLeaf: 'isLeaf',
}

function filterNode(value: string, data: XwAssetTreeNode) {
  if (!value) {
    return true
  }
  return data.label.includes(value)
}

watch(keyword, (v) => {
  treeRef.value?.filter(v)
})

/**
 * ElTree 懒加载回调。根节点展开时 data 可能是占位。
 */
async function onLazyLoad(
  node: { level: number; data: XwAssetTreeNode },
  resolve: (data: XwAssetTreeNode[]) => void,
) {
  if (!props.load) {
    resolve(node.data?.children ?? [])
    return
  }
  const current =
    node.level === 0
      ? { id: '', label: '', raw: {}, children: treeData.value }
      : node.data
  const raw = await props.load(current)
  resolve(raw.map((item) => mapAssetNode(item, props.fieldMap, true)))
}

function onNodeClick(data: XwAssetTreeNode) {
  const elNode = treeRef.value?.getNode(data.id)
  const path: string[] = []
  let cur = elNode as { data?: XwAssetTreeNode; parent?: unknown; level?: number } | undefined
  // 从当前走到根，拼 id 路径给台账/集控联动
  while (cur && (cur.level ?? 0) >= 1) {
    if (cur.data?.id) {
      path.unshift(cur.data.id)
    }
    cur = cur.parent as typeof cur
  }
  emit('select', { id: data.id, path, node: data })
}
</script>

<template>
  <div :class="ns.b()">
    <el-input
      v-model="keyword"
      :class="ns.e('search')"
      clearable
      placeholder="搜索资产"
    />
    <el-tree
      ref="treeRef"
      :class="ns.e('tree')"
      :data="treeData"
      node-key="id"
      :props="treeProps"
      :lazy="lazy"
      :load="lazy ? onLazyLoad : undefined"
      :filter-node-method="filterNode"
      :default-expand-all="defaultExpandAll && !lazy"
      highlight-current
      @node-click="onNodeClick"
    >
      <template #default="{ data }">
        <slot :node="data">
          <span :class="ns.e('node')">
            <XwStatusDot v-if="data.status" :status="data.status" :text="data.label" />
            <span v-else>{{ data.label }}</span>
          </span>
        </slot>
      </template>
    </el-tree>
  </div>
</template>

<style scoped lang="scss">
.xw-asset-tree {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;

  &__search {
    width: 100%;
  }

  &__node {
    display: inline-flex;
    align-items: center;
    min-width: 0;
  }
}
</style>
