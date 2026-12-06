import { ref } from 'vue'

/** 剪贴板复制结果 */
export interface UseClipboardReturn {
  /** 最近一次是否成功 */
  copied: ReturnType<typeof ref<boolean>>
  /**
   * 写入剪贴板。
   * @param text 要复制的字符串，如设备 SN
   * @returns 是否成功
   */
  copy: (text: string) => Promise<boolean>
}

/**
 * 复制到剪贴板。优先 clipboard API，失败时回退 execCommand，适配内网旧浏览器。
 */
export function useClipboard(): UseClipboardReturn {
  const copied = ref(false)

  const copy = async (text: string): Promise<boolean> => {
    copied.value = false
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        copied.value = true
        return true
      }
      // 无 clipboard API 时用隐藏 textarea
      if (typeof document === 'undefined') {
        return false
      }
      const input = document.createElement('textarea')
      input.value = text
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.left = '-9999px'
      document.body.appendChild(input)
      input.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(input)
      copied.value = ok
      return ok
    } catch {
      copied.value = false
      return false
    }
  }

  return { copied, copy }
}
