import type { XwStatusType } from '../../basic/status-dot'

/**
 * 资产树字段映射。新能源 / 电网 / 物联网用同一套树，只换字段名。
 */
export interface XwAssetFieldMap {
  /** 节点 id，默认 id */
  id?: string
  /** 展示名，默认 label */
  label?: string
  /** 子节点，默认 children */
  children?: string
  /** 运行状态，默认 status */
  status?: string
}

/** 映射后的树节点，raw 留给业务拿原始行 */
export interface XwAssetTreeNode {
  id: string
  label: string
  status?: XwStatusType
  children?: XwAssetTreeNode[]
  isLeaf?: boolean
  raw: unknown
}

/** 资产树入参 */
export interface XwAssetTreeProps {
  /** 根数据；懒加载时可以只给第一层 */
  data?: unknown[]
  fieldMap?: XwAssetFieldMap
  /** 关键字；也可在组件内搜索框输入 */
  filter?: string
  /**
   * 展开时拉子节点。不传则用 data 里的 children。
   * @param node 当前节点（根展开时 node.raw 可能为空对象）
   */
  load?: (node: XwAssetTreeNode) => Promise<unknown[]>
  defaultExpandAll?: boolean
}

export interface XwAssetTreeEmits {
  /** 选中节点，path 为从根到当前的 id 链 */
  (e: 'select', payload: { id: string; path: string[]; node: XwAssetTreeNode }): void
}
