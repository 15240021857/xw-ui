import type { FormRules } from 'element-plus'

/** 弹窗表单入参 */
export interface XwModalFormProps {
  /** 标题 */
  title?: string
  /** 表单数据，交给 ElForm 做校验 */
  model: Record<string, unknown>
  /** 校验规则 */
  rules?: FormRules
  /** 确定按钮 loading */
  confirmLoading?: boolean
  /** 弹窗宽度 */
  width?: string | number
}

export interface XwModalFormEmits {
  (e: 'confirm'): void
  (e: 'cancel'): void
}
