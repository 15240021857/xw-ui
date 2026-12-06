import { describe, expect, it } from 'vitest'
import { ALARM_COLOR, alarmColor } from './alarm-color'

describe('alarmColor', () => {
  it('英文等级走 Token', () => {
    expect(alarmColor('critical')).toBe(ALARM_COLOR.critical)
    expect(alarmColor('MAJOR')).toBe(ALARM_COLOR.major)
  })

  it('数字 1-4 对应四级', () => {
    expect(alarmColor(1)).toBe(ALARM_COLOR.critical)
    expect(alarmColor('4')).toBe(ALARM_COLOR.info)
  })

  it('未知等级用提示色', () => {
    expect(alarmColor('unknown')).toBe(ALARM_COLOR.info)
  })
})
