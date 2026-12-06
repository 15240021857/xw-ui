/** BEM 助手，生成块 / 元素 / 修饰 / 状态 class */
export interface UseNamespace {
  /** 块名，如 `xw-status-dot` */
  b: () => string
  /** 元素，如 `xw-status-dot__dot` */
  e: (element: string) => string
  /** 修饰，如 `xw-status-dot--compact` */
  m: (modifier: string) => string
  /** 状态，如 `is-running`；off 时返回空串 */
  is: (name: string, on?: boolean) => string
}

/**
 * 与 Element Plus 同思路的 BEM 命名，保证样式可被业务覆盖。
 * @param block 不含前缀的块名，如 `status-dot`
 */
export function useNamespace(block: string): UseNamespace {
  const prefix = 'xw'
  const b = () => `${prefix}-${block}`
  const e = (element: string) => `${prefix}-${block}__${element}`
  const m = (modifier: string) => `${prefix}-${block}--${modifier}`
  const is = (name: string, on = true) => (on ? `is-${name}` : '')
  return { b, e, m, is }
}
