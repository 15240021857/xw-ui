/**
 * 去掉路径分隔符和 Windows 非法字符，避免导出文件名把目录打穿。
 * @param name 原始文件名
 * @returns 可作 `a.download` 的名字
 */
export function sanitizeFilename(name: string): string {
  const cleaned = name.replace(/[\\/:*?"<>|]/g, '_').trim()
  return cleaned || 'download'
}

/**
 * 触发浏览器下载。组件库不拼后端 URL，调用方自己把 blob 交进来。
 * @param data 文件内容
 * @param filename 保存名，会先走 sanitizeFilename
 * @returns 是否成功挂上 `<a download>`；无 DOM 时 false
 */
export function downloadBlob(data: Blob | ArrayBuffer | string, filename: string): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
    return false
  }
  const blob = data instanceof Blob ? data : new Blob([data])
  const href = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = href
  link.download = sanitizeFilename(filename)
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(href)
  return true
}
