import { describe, expect, it } from 'vitest'
import { parsePointCloud, parseXwDevice, parseXyz, registerLoader, resolveFormat } from './loaders'

describe('point-cloud loaders', () => {
  it('解析 xyz 文本', () => {
    const bytes = new TextEncoder().encode('0 1 2\n1 1 1 255 0 0\n')
    const buf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
    const { positions, colors } = parseXyz(buf)
    expect(positions.length).toBe(6)
    expect(colors?.[0]).toBe(1)
  })

  it('XWP1 魔数按点数读 float32', () => {
    const count = 2
    const buf = new ArrayBuffer(8 + count * 12)
    const view = new DataView(buf)
    view.setUint8(0, 88) // X
    view.setUint8(1, 87) // W
    view.setUint8(2, 80) // P
    view.setUint8(3, 49) // 1
    view.setUint32(4, count, true)
    view.setFloat32(8, 1.5, true)
    const { positions } = parseXwDevice(buf)
    expect(positions[0]).toBeCloseTo(1.5)
    expect(positions.length).toBe(6)
  })

  it('registerLoader 可覆盖自定义格式', () => {
    registerLoader('demo', () => ({ positions: new Float32Array([0, 0, 0]) }))
    expect(parsePointCloud(new ArrayBuffer(0), 'demo').positions.length).toBe(3)
  })

  it('按扩展名猜格式', () => {
    expect(resolveFormat('a.pcd')).toBe('pcd')
    expect(resolveFormat('dev.bin')).toBe('xw-device')
  })
})
