import { filterTree } from '@xw-ui/utils'
import type { XwStatusType } from '../../basic/status-dot'
import type { XwAssetFieldMap, XwAssetTreeNode } from './types'

const DEFAULT_MAP: Required<XwAssetFieldMap> = {
  id: 'id',
  label: 'label',
  children: 'children',
  status: 'status',
}

/**
 * 把业务行映射成树节点。fieldMap 对上场站 / 间隔 / 网关不同字段。
 * @param raw 原始节点
 * @param fieldMap 字段映射
 * @param lazy 懒加载时缺 children 不代表叶子
 */
export function mapAssetNode(raw: unknown, fieldMap: XwAssetFieldMap = {}, lazy = false): XwAssetTreeNode {
  const rec = (raw ?? {}) as Record<string, unknown>
  const fm = { ...DEFAULT_MAP, ...fieldMap }
  const childrenRaw = rec[fm.children]
  const hasChildren = Array.isArray(childrenRaw)
  return {
    id: String(rec[fm.id] ?? ''),
    label: String(rec[fm.label] ?? ''),
    status: rec[fm.status] as XwStatusType | undefined,
    children: hasChildren ? childrenRaw.map((child) => mapAssetNode(child, fieldMap, lazy)) : undefined,
    isLeaf: lazy ? rec.isLeaf === true : !hasChildren || childrenRaw.length === 0,
    raw,
  }
}

/**
 * 映射整棵树。
 * @param list 根列表
 * @param fieldMap 字段映射
 * @param lazy 是否懒加载
 */
export function mapAssetNodes(
  list: unknown[] | undefined,
  fieldMap: XwAssetFieldMap = {},
  lazy = false,
): XwAssetTreeNode[] {
  return (list ?? []).map((item) => mapAssetNode(item, fieldMap, lazy))
}

/**
 * 按关键字滤树，命中子节点时父路径保留。
 * @param nodes 已映射节点
 * @param keyword 搜索词，空则原样返回
 */
export function filterAssetNodes(nodes: XwAssetTreeNode[], keyword: string): XwAssetTreeNode[] {
  const q = keyword.trim()
  if (!q) {
    return nodes
  }
  return filterTree(nodes, (node) => node.label.includes(q))
}
