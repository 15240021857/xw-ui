/**
 * 天地图 Web 墨卡托矢量 + 中文注记 XYZ。tk 由业务注入，库内不写 Key。
 * @param tk 天地图控制台的 token
 * @returns 底图、注记两条模板，交给 XwMap 的 basemap.urls
 */
export function tiandituXyz(tk: string): string[] {
  const token = tk.trim()
  if (!token) {
    return []
  }
  const host = 'https://t{0-7}.tianditu.gov.cn/DataServer'
  const query = `x={x}&y={y}&l={z}&tk=${encodeURIComponent(token)}`
  return [`${host}?T=vec_w&${query}`, `${host}?T=cva_w&${query}`]
}
