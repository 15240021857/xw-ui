import type { DictGetter } from '@xw-ui/hooks'

/** 字典下拉入参。请求函数必须由使用方注入 */
export interface XwDictSelectProps {
  /** 字典编码 */
  code: string
  /** 拉取选项，禁止在组件内写 URL */
  getter: DictGetter
  /** 多选 */
  multiple?: boolean
  /** 占位 */
  placeholder?: string
  /** 是否禁用 */
  disabled?: boolean
}
