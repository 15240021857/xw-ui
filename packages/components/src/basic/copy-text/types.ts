/** 一键复制入参 */
export interface XwCopyTextProps {
  /** 要展示并复制的内容，如 SN、工单号 */
  text: string
}

/** 复制成功时抛出原文 */
export interface XwCopyTextEmits {
  (e: 'copied', text: string): void
}
