import { describe, expect, it } from 'vitest'
import { useNamespace } from './use-namespace'

describe('useNamespace', () => {
  it('生成 BEM class', () => {
    const ns = useNamespace('status-dot')
    expect(ns.b()).toBe('xw-status-dot')
    expect(ns.e('dot')).toBe('xw-status-dot__dot')
    expect(ns.m('compact')).toBe('xw-status-dot--compact')
    expect(ns.is('running')).toBe('is-running')
    expect(ns.is('running', false)).toBe('')
  })
})
