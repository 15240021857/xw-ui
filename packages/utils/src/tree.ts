/** 扁平转树时用的字段名 */
export interface TreeFieldMap {
  /** 节点 id，默认 id */
  id?: string
  /** 父节点 id，默认 parentId */
  parentId?: string
  /** 子节点数组，默认 children */
  children?: string
}

/**
 * 扁平列表转树。场站 / 间隔 / 网关接口常给平铺数据。
 * @param list 扁平节点
 * @param fields 字段映射
 * @returns 根节点数组，子节点挂在 children
 */
export function listToTree<T extends Record<string, unknown>>(
  list: T[],
  fields: TreeFieldMap = {},
): T[] {
  const idKey = fields.id ?? 'id'
  const parentKey = fields.parentId ?? 'parentId'
  const childrenKey = fields.children ?? 'children'

  const map = new Map<unknown, T>()
  const cloned = list.map((item) => {
    const node = { ...item, [childrenKey]: [] as T[] }
    map.set(item[idKey], node)
    return node
  })

  const roots: T[] = []
  for (const node of cloned) {
    const pid = node[parentKey]
    const parent = pid == null || pid === '' ? undefined : map.get(pid)
    // 找不到父的当作根，避免脏数据丢节点
    if (parent) {
      ;(parent[childrenKey] as T[]).push(node)
    } else {
      roots.push(node)
    }
  }
  return roots
}

/**
 * 深度优先找第一个命中节点。
 * @param tree 树
 * @param predicate 命中条件
 * @param childrenKey 子节点字段，默认 children
 */
export function findNode<T>(
  tree: T[],
  predicate: (node: T) => boolean,
  childrenKey = 'children',
): T | undefined {
  for (const node of tree) {
    if (predicate(node)) {
      return node
    }
    const children = (node as Record<string, unknown>)[childrenKey]
    if (Array.isArray(children) && children.length) {
      const found = findNode(children as T[], predicate, childrenKey)
      if (found) {
        return found
      }
    }
  }
  return undefined
}

/**
 * 过滤树：自身或子孙命中则保留，搜索时父路径不丢。
 * @param tree 树
 * @param predicate 命中条件
 * @param childrenKey 子节点字段，默认 children
 */
export function filterTree<T>(
  tree: T[],
  predicate: (node: T) => boolean,
  childrenKey = 'children',
): T[] {
  const out: T[] = []
  for (const node of tree) {
    const children = (node as Record<string, unknown>)[childrenKey]
    const next = Array.isArray(children)
      ? filterTree(children as T[], predicate, childrenKey)
      : []
    if (predicate(node) || next.length) {
      out.push({ ...(node as T), [childrenKey]: next })
    }
  }
  return out
}
