/** 解析结果：three 只要位置和可选颜色缓冲，禁止改 three 源码 */
export interface PointCloudBuffers {
  positions: Float32Array
  colors?: Float32Array
}

/** 自定义 loader。公司设备二进制走这条，不要 patch three/examples */
export interface PointCloudLoader {
  parse: (data: ArrayBuffer) => PointCloudBuffers
}

export type PointCloudColorMode = 'height' | 'rgb'

/** 点云预览入参。文件由业务读入，组件不发请求 */
export interface XwPointCloudProps {
  /** 已加载的点云二进制 */
  data?: ArrayBuffer | null
  /** 也可直接丢 File，组件只读本地 */
  file?: File | null
  /** 注册表里的 loader 名；不传则按文件扩展名 */
  format?: string
  pointSize?: number
  colorMode?: PointCloudColorMode
}

export interface XwPointCloudEmits {
  (e: 'error', message: string): void
  (e: 'loaded', buffers: PointCloudBuffers): void
}
