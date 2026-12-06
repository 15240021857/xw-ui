/** GeoJSON 对象，具体 URL 由业务在 data 函数里自己拉 */
export interface XwGeoJSON {
  type: string
  features?: unknown[]
  [key: string]: unknown
}

/** 图层配置。电压 / 告警 / 缺陷都走 filter，组件不认识这些枚举 */
export interface XwMapLayer {
  id: string
  label: string
  type: 'point' | 'line' | 'polygon' | 'group'
  data: XwGeoJSON | (() => Promise<XwGeoJSON>)
  filter?: (feature: unknown) => boolean
  visible?: boolean
  zIndex?: number
}

/** 行政区下钻：业务注入当前级 GeoJSON，不写死某省 */
export interface XwMapDrill {
  geojson: XwGeoJSON
  adcode?: string
}

/** 底图瓦片。天地图 / 内网 GeoServer 的 URL 由业务注入，组件不写 Key */
export interface XwMapBasemap {
  /** XYZ 模板，可多条（如矢量底图 + 注记） */
  urls: string[]
  attribution?: string
}

/** 地图壳入参 */
export interface XwMapProps {
  layers?: XwMapLayer[]
  /** 默认 EPSG:3857，业务已有坐标系则传入 */
  projection?: string
  /** 经纬度中心，[lon, lat] */
  center?: [number, number]
  zoom?: number
  drill?: XwMapDrill
  /** 不传则 OSM；国内演示请注入天地图 urls */
  basemap?: XwMapBasemap
}

export interface XwMapEmits {
  (e: 'click', feature: unknown): void
  (e: 'drill', payload: { adcode: string; feature: unknown }): void
}
