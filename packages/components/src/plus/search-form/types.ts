/** 查询表单入参 */
export interface XwSearchFormProps {
  /** 传给 ElForm 的 model，用于重置时拿到字段 */
  model?: Record<string, unknown>
  /** 收起时只显示前几项，默认 3 */
  collapsedCount?: number
  /** 是否可展开收起，默认 true */
  expandable?: boolean
}

/** 查询 / 重置 */
export interface XwSearchFormEmits {
  (e: 'search'): void
  (e: 'reset'): void
}
