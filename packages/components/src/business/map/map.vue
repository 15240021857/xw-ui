<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import 'ol/ol.css'
import { useNamespace } from '@xw-ui/hooks'
import XwEmpty from '../../basic/empty/empty.vue'
import type { XwGeoJSON, XwMapBasemap, XwMapDrill, XwMapEmits, XwMapLayer } from './types'

/**
 * OpenLayers 地图壳：底图、图层、点击 overlay、行政区下钻。
 * 设备卡片和详情 Tab 走 slot / 事件，不进组件。
 *
 * @slot overlay 点击要素后的弹层，参数 `{ feature }`
 * @event click 点中要素
 * @event drill 点中下钻面，adcode 从要素属性读
 */
defineOptions({ name: 'XwMap' })

/** 内联声明，避免 defineProps 对导入 interface 漏提 basemap */
const props = withDefaults(
  defineProps<{
    layers?: XwMapLayer[]
    projection?: string
    center?: [number, number]
    zoom?: number
    drill?: XwMapDrill
    basemap?: XwMapBasemap
  }>(),
  {
    layers: () => [],
    projection: 'EPSG:3857',
    center: () => [116.4, 39.9],
    zoom: 8,
  },
)
const emit = defineEmits<XwMapEmits>()

const ns = useNamespace('map')
const rootRef = ref<HTMLElement | null>(null)
const overlayRef = ref<HTMLElement | null>(null)
const missingOl = ref(false)
const selected = ref<unknown>(null)

type OlBundle = Awaited<ReturnType<typeof loadOl>>
let ol: OlBundle | null = null
let map: InstanceType<typeof import('ol/Map.js').default> | null = null
let overlay: InstanceType<typeof import('ol/Overlay.js').default> | null = null
let geoFormat: InstanceType<typeof import('ol/format/GeoJSON.js').default> | null = null
const vectorLayers: unknown[] = []
const baseLayers: unknown[] = []

async function loadOl() {
  const [
    { default: OlMap },
    { default: View },
    { default: TileLayer },
    { default: OSM },
    { default: XYZ },
    { default: VectorLayer },
    { default: VectorSource },
    { default: GeoJSON },
    { default: Overlay },
    { fromLonLat },
    { defaults: defaultControls },
  ] = await Promise.all([
    import('ol/Map.js'),
    import('ol/View.js'),
    import('ol/layer/Tile.js'),
    import('ol/source/OSM.js'),
    import('ol/source/XYZ.js'),
    import('ol/layer/Vector.js'),
    import('ol/source/Vector.js'),
    import('ol/format/GeoJSON.js'),
    import('ol/Overlay.js'),
    import('ol/proj.js'),
    import('ol/control.js'),
  ])
  return {
    OlMap,
    View,
    TileLayer,
    OSM,
    XYZ,
    VectorLayer,
    VectorSource,
    GeoJSON,
    Overlay,
    fromLonLat,
    defaultControls,
  }
}

async function resolveData(data: XwMapLayer['data']): Promise<XwGeoJSON> {
  return typeof data === 'function' ? data() : data
}

function rebuildBase() {
  if (!ol || !map) {
    return
  }
  for (const layer of baseLayers.splice(0)) {
    map.removeLayer(layer)
  }
  const urls = props.basemap?.urls?.filter(Boolean) ?? []
  const attribution = props.basemap?.attribution ?? '天地图'
  if (urls.length) {
    urls.forEach((url, index) => {
      const tile = new ol.TileLayer({
        source: new ol.XYZ({
          url,
          wrapX: true,
          maxZoom: 18,
          attributions: attribution,
        }),
        zIndex: index,
      })
      map!.addLayer(tile)
      baseLayers.push(tile)
    })
    return
  }
  const osm = new ol.TileLayer({ source: new ol.OSM() })
  map.addLayer(osm)
  baseLayers.push(osm)
}

let rebuildGen = 0

async function rebuildLayers() {
  if (!ol || !map || !geoFormat) {
    return
  }
  const current = ++rebuildGen
  for (const layer of vectorLayers.splice(0)) {
    map.removeLayer(layer)
  }
  const layers: XwMapLayer[] = [...props.layers]
  if (props.drill?.geojson) {
    layers.push({
      id: '__drill__',
      label: 'drill',
      type: 'polygon',
      data: props.drill.geojson,
      visible: true,
    })
  }
  for (const layer of layers) {
    if (layer.type === 'group' || layer.visible === false) {
      continue
    }
    const raw = await resolveData(layer.data)
    if (current !== rebuildGen) {
      return
    }
    const features = Array.isArray(raw.features) ? raw.features : []
    const kept = layer.filter ? features.filter((f) => layer.filter!(f)) : features
    const source = new ol.VectorSource()
    source.addFeatures(
      geoFormat.readFeatures({ type: 'FeatureCollection', features: kept }),
    )
    const vector = new ol.VectorLayer({
      source,
      zIndex: layer.zIndex ?? 10,
      visible: layer.visible !== false,
    })
    map.addLayer(vector)
    vectorLayers.push(vector)
  }
}

function onMapClick(evt: { pixel: number[]; coordinate: number[] }) {
  if (!map || !geoFormat || !overlay) {
    return
  }
  let hit: unknown
  map.forEachFeatureAtPixel(evt.pixel, (feature) => {
    hit = feature
    return true
  })
  if (!hit) {
    selected.value = null
    overlay.setPosition(undefined)
    return
  }
  const gj = geoFormat.writeFeatureObject(hit)
  selected.value = gj
  overlay.setPosition(evt.coordinate)
  emit('click', gj)
  const properties = gj.properties ?? {}
  const adcode = properties.adcode
  if (props.drill && adcode != null) {
    emit('drill', { adcode: String(adcode), feature: gj })
  }
}

onMounted(async () => {
  try {
    ol = await loadOl()
  } catch {
    missingOl.value = true
    return
  }
  if (!rootRef.value) {
    return
  }
  geoFormat = new ol.GeoJSON({
    dataProjection: 'EPSG:4326',
    featureProjection: props.projection,
  })
  overlay = new ol.Overlay({
    element: overlayRef.value ?? undefined,
    autoPan: true,
    positioning: 'bottom-center',
    offset: [0, -8],
  })
  map = new ol.OlMap({
    target: rootRef.value,
    layers: [],
    view: new ol.View({
      projection: props.projection,
      center: ol.fromLonLat(props.center, props.projection),
      zoom: props.zoom,
    }),
    overlays: [overlay],
    controls: ol.defaultControls({ rotate: false }),
  })
  rebuildBase()
  map.on('click', onMapClick)
  await rebuildLayers()
  await nextTick()
  map.updateSize()
})

watch(
  () => [props.layers, props.drill] as const,
  () => {
    void rebuildLayers()
  },
  { deep: true },
)

watch(
  () => props.basemap?.urls,
  () => {
    rebuildBase()
  },
  { deep: true },
)

onUnmounted(() => {
  map?.setTarget(undefined)
  map = null
  overlay = null
  ol = null
})
</script>

<template>
  <div :class="ns.b()" :data-base="basemap?.urls?.length ? 'xyz' : 'osm'">
    <div v-if="missingOl" :class="ns.e('fallback')">
      <XwEmpty type="data" description="请安装 ol（peer），工单系统可不装" />
    </div>
    <div v-show="!missingOl" ref="rootRef" :class="ns.e('view')" />
    <div ref="overlayRef" :class="[ns.e('overlay'), ns.is('empty', !selected)]">
      <slot name="overlay" :feature="selected" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.xw-map {
  position: relative;
  width: 100%;
  height: 360px;
  border-radius: var(--xw-radius, 4px);
  overflow: hidden;
  border: 1px solid var(--xw-border);
  background: #e2e8f0;

  &__view,
  &__fallback {
    width: 100%;
    height: 100%;
  }

  &__overlay {
    min-width: 160px;
    max-width: 280px;
    padding: 8px 10px;
    background: var(--xw-bg, #fff);
    border: 1px solid var(--xw-border);
    border-radius: var(--xw-radius, 4px);
    box-shadow: 0 8px 24px rgb(15 23 42 / 16%);
    font-size: 12px;
    color: var(--xw-text);
  }

  &__overlay.is-empty {
    display: none;
  }

  :deep(.ol-viewport) {
    height: 100%;
  }

  :deep(.ol-control) {
    position: absolute;
    background: rgb(255 255 255 / 72%);
    border-radius: 4px;
    padding: 2px;
  }

  :deep(.ol-zoom) {
    top: 8px;
    left: 8px;
  }

  :deep(.ol-zoom-in),
  :deep(.ol-zoom-out) {
    display: block;
    width: 24px;
    height: 24px;
    border: 0;
    cursor: pointer;
  }
}
</style>
