/** 单位进位后的展示结果 */
export interface FormatUnitResult {
  /** 进位后的数字字符串 */
  value: string
  /** 进位后的单位，如 W / kW / MW */
  unit: string
}

/** 量纲种类。功率默认，电量 / 电压 / 电流 / 温度按各自进位 */
export type FormatUnitKind = 'power' | 'energy' | 'voltage' | 'current' | 'temperature'

interface ScaleStep {
  /** 绝对值达到该阈值才用这一档 */
  min: number
  unit: string
  div: number
}

const SCALES: Record<FormatUnitKind, ScaleStep[]> = {
  power: [
    { min: 1e6, unit: 'MW', div: 1e6 },
    { min: 1e3, unit: 'kW', div: 1e3 },
    { min: 0, unit: 'W', div: 1 },
  ],
  energy: [
    { min: 1e6, unit: 'MWh', div: 1e6 },
    { min: 1e3, unit: 'kWh', div: 1e3 },
    { min: 0, unit: 'Wh', div: 1 },
  ],
  voltage: [
    { min: 1e3, unit: 'kV', div: 1e3 },
    { min: 0, unit: 'V', div: 1 },
  ],
  current: [
    { min: 1e3, unit: 'kA', div: 1e3 },
    { min: 0, unit: 'A', div: 1 },
  ],
  temperature: [{ min: 0, unit: '°C', div: 1 }],
}

/**
 * 将遥测值按量纲自动进位，避免五个系统各写各的精度。
 * @param value 原始数值。功率 W、电量 Wh、电压 V、电流 A、温度 °C
 * @param digits 小数位，默认 2
 * @param kind 量纲，默认功率
 * @returns 展示用数值和单位；非有限数返回 `--`
 */
export function formatUnit(
  value: number,
  digits = 2,
  kind: FormatUnitKind = 'power',
): FormatUnitResult {
  if (!Number.isFinite(value)) {
    return { value: '--', unit: '' }
  }

  const abs = Math.abs(value)
  const steps = SCALES[kind]
  const step = steps.find((item) => abs >= item.min) ?? steps[steps.length - 1]
  return { value: (value / step.div).toFixed(digits), unit: step.unit }
}
