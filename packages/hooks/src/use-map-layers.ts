import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'

/** 图层配置。电压 / 告警筛点走 filter，组件不认识 220kV */
export interface MapLayerConfig {
  id: string
  label: string
  visible?: boolean
  filter?: (feature: unknown) => boolean
}

/** 行政区下钻栈一项 */
export interface MapDrillItem {
  adcode: string
  label: string
}

/**
 * 地图图层显隐、筛选、下钻栈。给 XwMap 或业务图层树用。
 * @param source 业务传入的图层列表
 */
export function useMapLayers(source: MaybeRefOrGetter<MapLayerConfig[]>) {
  /** 覆盖 visible / filter，不改业务原数组 */
  const overrides = ref<Record<string, Partial<Pick<MapLayerConfig, 'visible' | 'filter'>>>>({})
  const drillStack = ref<MapDrillItem[]>([])

  const layers = computed(() =>
    toValue(source).map((layer) => ({
      ...layer,
      ...overrides.value[layer.id],
    })),
  )

  /**
   * 切换图层显隐。
   * @param id 图层 id
   * @param visible 是否可见
   */
  function setVisible(id: string, visible: boolean) {
    overrides.value = { ...overrides.value, [id]: { ...overrides.value[id], visible } }
  }

  /**
   * 设置图层筛选。电压等级、告警级别都从这里进。
   * @param id 图层 id
   * @param filter 返回 false 则不画该要素
   */
  function setFilter(id: string, filter?: (feature: unknown) => boolean) {
    overrides.value = { ...overrides.value, [id]: { ...overrides.value[id], filter } }
  }

  /**
   * 下钻一层。
   * @param item 行政区
   */
  function drill(item: MapDrillItem) {
    drillStack.value = [...drillStack.value, item]
  }

  /** 回到上一层行政区 */
  function drillUp() {
    drillStack.value = drillStack.value.slice(0, -1)
  }

  /** 清空覆盖和下钻 */
  function reset() {
    overrides.value = {}
    drillStack.value = []
  }

  return { layers, drillStack, setVisible, setFilter, drill, drillUp, reset }
}
