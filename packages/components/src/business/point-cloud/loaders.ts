import type { PointCloudBuffers, PointCloudLoader } from './types'

const registry = new Map<string, PointCloudLoader>()

/**
 * 注册点云 loader。公司设备格式用这个扩展，不要改 three 官方 loader。
 * @param name 格式名，如 xw-device
 * @param parse 把 ArrayBuffer 解析成位置 / 颜色
 */
export function registerLoader(name: string, parse: PointCloudLoader['parse']) {
  registry.set(name, { parse })
}

/**
 * 取已注册 loader。
 * @param name 格式名
 */
export function getLoader(name: string): PointCloudLoader | undefined {
  return registry.get(name)
}

/**
 * 按文件名猜格式。
 * @param fileName 文件名
 * @param explicit 业务指定的 format，优先
 */
export function resolveFormat(fileName = '', explicit?: string): string {
  if (explicit) {
    return explicit
  }
  const ext = fileName.split('.').pop()?.toLowerCase()
  if (ext === 'pcd' || ext === 'ply' || ext === 'xyz') {
    return ext
  }
  return 'xw-device'
}

function pushColor(colors: number[], r: number, g: number, b: number) {
  const scale = r > 1 || g > 1 || b > 1 ? 1 / 255 : 1
  colors.push(r * scale, g * scale, b * scale)
}

/**
 * ASCII XYZ：每行 x y z，可选 r g b。
 * @param data 文本缓冲
 */
export function parseXyz(data: ArrayBuffer): PointCloudBuffers {
  const text = new TextDecoder().decode(data)
  const positions: number[] = []
  const perColor: number[][] = []
  let hasColor = false
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim()
    if (!t || t.startsWith('#')) {
      continue
    }
    const parts = t.split(/[\s,]+/)
    const x = Number(parts[0])
    const y = Number(parts[1])
    const z = Number(parts[2])
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
      continue
    }
    positions.push(x, y, z)
    if (parts.length >= 6) {
      hasColor = true
      const rgb: number[] = []
      pushColor(rgb, Number(parts[3]), Number(parts[4]), Number(parts[5]))
      perColor.push(rgb)
    } else {
      perColor.push([1, 1, 1])
    }
  }
  return {
    positions: new Float32Array(positions),
    colors: hasColor ? new Float32Array(perColor.flat()) : undefined,
  }
}

/**
 * ASCII PCD。二进制 PCD 请 registerLoader。
 * @param data 文本缓冲
 */
export function parsePcd(data: ArrayBuffer): PointCloudBuffers {
  const text = new TextDecoder().decode(data)
  const lines = text.split(/\r?\n/)
  let fields: string[] = ['x', 'y', 'z']
  let dataType = 'ascii'
  let start = 0
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line.startsWith('FIELDS')) {
      fields = line.slice(6).trim().split(/\s+/)
    }
    if (line.startsWith('DATA')) {
      dataType = line.slice(4).trim().toLowerCase()
      start = i + 1
      break
    }
  }
  if (dataType !== 'ascii') {
    throw new Error('内置 PCD 仅支持 DATA ascii，二进制请 registerLoader')
  }
  const xi = Math.max(fields.indexOf('x'), 0)
  const yi = Math.max(fields.indexOf('y'), 1)
  const zi = Math.max(fields.indexOf('z'), 2)
  const ri = fields.indexOf('rgb')
  const positions: number[] = []
  const colors: number[] = []
  for (let i = start; i < lines.length; i++) {
    const t = lines[i].trim()
    if (!t) {
      continue
    }
    const parts = t.split(/\s+/)
    const x = Number(parts[xi])
    const y = Number(parts[yi])
    const z = Number(parts[zi])
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
      continue
    }
    positions.push(x, y, z)
    if (ri >= 0 && parts[ri] != null) {
      const packed = Number(parts[ri])
      // PCD rgb 常打成 float 里的 0xRRGGBB
      const int = packed > 1 ? packed : packed
      const rgb = int >>> 0
      pushColor(colors, (rgb >> 16) & 255, (rgb >> 8) & 255, rgb & 255)
    }
  }
  return {
    positions: new Float32Array(positions),
    colors: colors.length ? new Float32Array(colors) : undefined,
  }
}

/**
 * ASCII PLY。
 * @param data 文本缓冲
 */
export function parsePly(data: ArrayBuffer): PointCloudBuffers {
  const text = new TextDecoder().decode(data)
  const lines = text.split(/\r?\n/)
  let format = 'ascii'
  let vertexCount = 0
  let headerEnd = 0
  const props: string[] = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line.startsWith('format')) {
      format = line.split(/\s+/)[1] ?? 'ascii'
    }
    if (line.startsWith('element vertex')) {
      vertexCount = Number(line.split(/\s+/)[2])
    }
    if (line.startsWith('property')) {
      props.push(line.split(/\s+/).pop() ?? '')
    }
    if (line === 'end_header') {
      headerEnd = i + 1
      break
    }
  }
  if (format !== 'ascii') {
    throw new Error('内置 PLY 仅支持 ascii，二进制请 registerLoader')
  }
  const xi = Math.max(props.indexOf('x'), 0)
  const yi = Math.max(props.indexOf('y'), 1)
  const zi = Math.max(props.indexOf('z'), 2)
  const ri = props.indexOf('red')
  const gi = props.indexOf('green')
  const bi = props.indexOf('blue')
  const positions: number[] = []
  const colors: number[] = []
  const end = headerEnd + vertexCount
  for (let i = headerEnd; i < end && i < lines.length; i++) {
    const parts = lines[i].trim().split(/\s+/)
    const x = Number(parts[xi])
    const y = Number(parts[yi])
    const z = Number(parts[zi])
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
      continue
    }
    positions.push(x, y, z)
    if (ri >= 0 && gi >= 0 && bi >= 0) {
      pushColor(colors, Number(parts[ri]), Number(parts[gi]), Number(parts[bi]))
    }
  }
  return {
    positions: new Float32Array(positions),
    colors: colors.length ? new Float32Array(colors) : undefined,
  }
}

/**
 * 公司设备适配器：魔数 XWP1 + uint32 点数 + float32 xyz；否则当 XYZ 文本。
 * @param data 二进制或文本
 */
export function parseXwDevice(data: ArrayBuffer): PointCloudBuffers {
  if (data.byteLength >= 8) {
    const magic = new TextDecoder().decode(data.slice(0, 4))
    if (magic === 'XWP1') {
      const view = new DataView(data)
      const count = view.getUint32(4, true)
      const positions = new Float32Array(count * 3)
      let offset = 8
      for (let i = 0; i < count * 3; i++) {
        positions[i] = view.getFloat32(offset, true)
        offset += 4
      }
      return { positions }
    }
  }
  return parseXyz(data)
}

registerLoader('xyz', parseXyz)
registerLoader('pcd', parsePcd)
registerLoader('ply', parsePly)
registerLoader('xw-device', parseXwDevice)

/**
 * 用注册表解析。找不到格式则抛错。
 * @param data 文件内容
 * @param format loader 名
 */
export function parsePointCloud(data: ArrayBuffer, format: string): PointCloudBuffers {
  const loader = getLoader(format)
  if (!loader) {
    throw new Error(`未注册的点云格式：${format}，请 registerLoader`)
  }
  return loader.parse(data)
}
