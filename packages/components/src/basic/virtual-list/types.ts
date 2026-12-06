/** 虚拟列表入参。行高必须固定，才能 O(1) 算窗口 */
export interface XwVirtualListProps {
  /** 列表数据，泛型在插槽里拿 */
  data: unknown[]
  /** 单行高度 px */
  itemHeight: number
  /** 容器高度 px，默认 240 */
  height?: number
  /** 上下额外渲染行数，默认 4 */
  buffer?: number
}
