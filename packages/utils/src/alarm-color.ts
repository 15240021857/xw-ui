/** 国网四级告警，对应 theme Token */
export type AlarmLevel = 'critical' | 'major' | 'minor' | 'info'

/** 等级 → CSS 变量，组件里不要写死色值 */
export const ALARM_COLOR: Record<AlarmLevel, string> = {
  critical: 'var(--xw-alarm-critical)',
  major: 'var(--xw-alarm-major)',
  minor: 'var(--xw-alarm-minor)',
  info: 'var(--xw-alarm-info)',
}

/** 现场常见的数字等级：1 紧急 … 4 提示 */
const NUMERIC: Record<string, AlarmLevel> = {
  '1': 'critical',
  '2': 'major',
  '3': 'minor',
  '4': 'info',
}

/**
 * 把告警等级映射成 Token 色。不认识的等级返回提示蓝，避免表格空白。
 * @param level `critical` / `major` / `minor` / `info`，或 1–4
 */
export function alarmColor(level: string | number): string {
  const raw = String(level).trim().toLowerCase()
  const named = (ALARM_COLOR as Record<string, string>)[raw]
  if (named) {
    return named
  }
  const mapped = NUMERIC[raw]
  return mapped ? ALARM_COLOR[mapped] : ALARM_COLOR.info
}
