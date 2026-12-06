/** 内置图标名，业务也可走默认插槽塞自定义 SVG */
export type XwIconName = 'copy' | 'check' | 'warning' | 'empty' | 'lock' | 'device'

/** 图标组件入参 */
export interface XwIconProps {
  /** 内置图标名；有默认插槽时忽略 */
  name?: XwIconName
  /** 边长 px，默认 14，适配运维后台密度 */
  size?: number
}
