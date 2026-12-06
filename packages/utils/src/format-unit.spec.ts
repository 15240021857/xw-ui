import { describe, expect, it } from 'vitest'
import { formatUnit } from './format-unit'

describe('formatUnit', () => {
  it('小于 1kW 保持 W', () => {
    expect(formatUnit(500)).toEqual({ value: '500.00', unit: 'W' })
  })

  it('超过 1e3 W 进到 kW', () => {
    expect(formatUnit(12500)).toEqual({ value: '12.50', unit: 'kW' })
  })

  it('超过 1e6 W 进到 MW', () => {
    expect(formatUnit(2_500_000)).toEqual({ value: '2.50', unit: 'MW' })
  })

  it('电量按 Wh 进位', () => {
    expect(formatUnit(2500, 2, 'energy')).toEqual({ value: '2.50', unit: 'kWh' })
  })

  it('电压 1000V 进到 kV', () => {
    expect(formatUnit(22000, 2, 'voltage')).toEqual({ value: '22.00', unit: 'kV' })
  })

  it('温度不进位', () => {
    expect(formatUnit(36.5, 1, 'temperature')).toEqual({ value: '36.5', unit: '°C' })
  })

  it('非有限数返回占位', () => {
    expect(formatUnit(Number.NaN)).toEqual({ value: '--', unit: '' })
  })
})
