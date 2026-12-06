function pad(n: number, width = 2): string {
  return String(n).padStart(width, '0')
}

function toDate(input: Date | number | string): Date | null {
  const date = input instanceof Date ? input : new Date(input)
  return Number.isNaN(date.getTime()) ? null : date
}

/**
 * 按本地时区格式化时间。不引入 dayjs，五个系统展示口径一致即可。
 * @param input Date / 时间戳 / 可被 Date 解析的字符串
 * @param pattern 默认 `YYYY-MM-DD HH:mm:ss`，支持 YYYY MM DD HH mm ss SSS
 * @returns 格式化结果；无效时间返回 `--`
 */
export function formatDate(
  input: Date | number | string,
  pattern = 'YYYY-MM-DD HH:mm:ss',
): string {
  const date = toDate(input)
  if (!date) {
    return '--'
  }
  const tokens: Record<string, string> = {
    YYYY: String(date.getFullYear()),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
    SSS: pad(date.getMilliseconds(), 3),
  }
  return pattern.replace(/YYYY|MM|DD|HH|mm|ss|SSS/g, (token) => tokens[token])
}

/**
 * 把毫秒时长收成运维可读的 `1h 2m 3s`。不足 1 秒显示 `0s`。
 * @param ms 时长，单位毫秒
 * @returns 展示字符串；负数或非有限数返回 `--`
 */
export function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) {
    return '--'
  }
  const total = Math.floor(ms / 1000)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const parts: string[] = []
  if (hours) {
    parts.push(`${hours}h`)
  }
  if (minutes) {
    parts.push(`${minutes}m`)
  }
  if (seconds || parts.length === 0) {
    parts.push(`${seconds}s`)
  }
  return parts.join(' ')
}
