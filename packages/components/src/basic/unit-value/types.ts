/** 带量纲数值入参。value 约定为 W，由 formatUnit 自动进位 */
export interface XwUnitValueProps {
  /** 原始数值，单位 W；非有限数展示 -- */
  value?: number
  /** 小数位，默认 2 */
  digits?: number
  /** 超限阈值（W）。绝对值达到后改用告警色 */
  threshold?: number
}
