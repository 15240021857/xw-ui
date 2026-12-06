/** 水印入参。等保常见：姓名 + 工号 */
export interface XwWatermarkProps {
  /** 水印文案，多条则换行叠打 */
  content?: string | string[]
  /** 字体 px，默认 14 */
  fontSize?: number
  /** 倾斜角度，默认 -22 */
  rotate?: number
  /** 重复间距 px，默认 160 */
  gap?: number
}
