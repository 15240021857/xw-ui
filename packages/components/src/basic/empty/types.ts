/**
 * 空态类型。
 * data 无数据 / permission 无权限 / device 无设备
 */
export type XwEmptyType = 'data' | 'permission' | 'device'

/** 空状态入参 */
export interface XwEmptyProps {
  /** 空态语义，决定默认图标和文案 */
  type?: XwEmptyType
  /** 覆盖默认说明 */
  description?: string
}
