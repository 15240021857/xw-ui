/** KPI 数字滚动入参 */
export interface XwCountToProps {
  /** 起始值，默认 0 */
  start?: number
  /** 目标值 */
  end: number
  /** 动画时长 ms，默认 1200 */
  duration?: number
  /** 小数位，默认 0 */
  digits?: number
  /** 前缀，如日发电量标签旁的符号 */
  prefix?: string
  /** 后缀，如 kWh；进位请先 formatUnit 再传入 */
  suffix?: string
}
