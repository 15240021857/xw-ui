/** 虚拟列表可视窗口 */
export interface VirtualRange {
  /** 起始下标（含 buffer） */
  start: number
  /** 结束下标（不含） */
  end: number
  /** 列表总高度 */
  totalHeight: number
  /** 顶部占位高度 */
  offset: number
}

/**
 * 计算虚拟列表窗口，避免千级逆变器/告警一次性挂 DOM。
 * @param scrollTop 容器已滚过的 px
 * @param itemHeight 行高，必须固定
 * @param viewHeight 容器可视高度
 * @param total 数据条数
 * @param buffer 上下多渲染的行数，默认 4
 */
export function getVirtualRange(
  scrollTop: number,
  itemHeight: number,
  viewHeight: number,
  total: number,
  buffer = 4,
): VirtualRange {
  const safeHeight = Math.max(itemHeight, 1)
  const start = Math.max(0, Math.floor(scrollTop / safeHeight) - buffer)
  const visible = Math.ceil(viewHeight / safeHeight) + buffer * 2
  const end = Math.min(total, start + visible)
  return {
    start,
    end,
    totalHeight: total * safeHeight,
    offset: start * safeHeight,
  }
}
