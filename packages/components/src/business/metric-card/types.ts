/** 遥测指标卡入参 */
export interface XwMetricCardProps {
  /** 指标名，如有功功率 */
  name: string
  /** 实时值。不传 unit 时按 W 走 formatUnit */
  value?: number
  /** 自定义单位；传入则不再自动进位 */
  unit?: string
  digits?: number
  /** 绝对值达到则变告警红 */
  threshold?: number
  /** 环比，0.12 表示 +12% */
  trend?: number
  /** 数据时间戳，毫秒 */
  updatedAt?: number
  /** 超时变灰，默认 60s */
  staleMs?: number
}
