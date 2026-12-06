/** 标准列表表格入参。列走默认插槽里的 ElTableColumn */
export interface XwProTableProps {
  /** 当前页数据 */
  data?: unknown[]
  /** 加载中 */
  loading?: boolean
  /** 总条数 */
  total?: number
  /** 是否显示多选列 */
  selection?: boolean
}

export interface XwProTableEmits {
  (e: 'selection-change', rows: unknown[]): void
}
