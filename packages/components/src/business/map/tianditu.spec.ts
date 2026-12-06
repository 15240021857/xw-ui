import { describe, expect, it } from 'vitest'
import { tiandituXyz } from './tianditu'

describe('tiandituXyz', () => {
  it('空 token 不拼地址，避免打出无 tk 的请求', () => {
    expect(tiandituXyz('')).toEqual([])
    expect(tiandituXyz('  ')).toEqual([])
  })

  it('给出矢量底图和中文注记两条 XYZ', () => {
    const urls = tiandituXyz('demo-tk')
    expect(urls).toHaveLength(2)
    expect(urls[0]).toContain('T=vec_w')
    expect(urls[1]).toContain('T=cva_w')
    expect(urls[0]).toContain('tk=demo-tk')
    expect(urls[0]).toContain('t{0-7}.tianditu.gov.cn')
  })
})
