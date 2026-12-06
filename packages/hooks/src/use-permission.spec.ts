import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { usePermission } from './use-permission'

describe('usePermission', () => {
  it('按注入的码判断', () => {
    const { has, hasAll, hasAny } = usePermission(['device:edit', 'device:view'])
    expect(has('device:edit')).toBe(true)
    expect(has('device:delete')).toBe(false)
    expect(hasAll(['device:edit', 'device:view'])).toBe(true)
    expect(hasAll(['device:edit', 'device:delete'])).toBe(false)
    expect(hasAny(['device:delete', 'device:view'])).toBe(true)
  })

  it('codes 变化后跟着变', () => {
    const codes = ref<string[]>(['a'])
    const { has } = usePermission(codes)
    expect(has('a')).toBe(true)
    codes.value = ['b']
    expect(has('a')).toBe(false)
    expect(has('b')).toBe(true)
  })
})
