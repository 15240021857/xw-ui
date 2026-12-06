# Map 地图壳

OpenLayers 壳：底图、图层、点击 overlay、行政区下钻。设备卡片和详情 Tab **不进组件**。

```ts
import { XwMap, tiandituXyz } from '@xw-ui/components/map'

const basemap = {
  urls: tiandituXyz(import.meta.env.world_key), // 业务项目从 .env 读 tk
  attribution: '天地图',
}
```

Key **不要写进组件库**。业务项目自己传 `tiandituXyz(tk)`；文档 Demo 编译期注入：本地读根目录 `.env` 的 `world_key`，GitHub Pages 读仓库 Secret `WORLD_KEY`。天地图控制台白名单要包含 `localhost` 和 `*.github.io`。

`ol` 为可选 peer。电压等级、告警、缺陷都是图层 `filter` 的数据条件，不是组件 API。

下面示例里的「电压分层 + 卡片」只是文档写法，不是库接口。

## 演示

<script setup>
import { computed, ref } from 'vue'
import { XwMap } from '@xw-ui/components/map'
import { demoBasemap as basemap } from '../tianditu-demo'

const selected = ref(null)
const voltage = ref('all')

const devices = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: '东区逆变器 #1', voltage: '35kV' },
      geometry: { type: 'Point', coordinates: [116.41, 39.91] },
    },
    {
      type: 'Feature',
      properties: { name: '西区箱变', voltage: '110kV' },
      geometry: { type: 'Point', coordinates: [116.32, 39.88] },
    },
  ],
}

const regions = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { adcode: 'demo-east', name: '东区' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[116.38, 39.89], [116.46, 39.89], [116.46, 39.94], [116.38, 39.94], [116.38, 39.89]]],
      },
    },
  ],
}

const layers = computed(() => [
  {
    id: 'device',
    label: '设备',
    type: 'point',
    data: devices,
    filter: (f) => voltage.value === 'all' || f.properties?.voltage === voltage.value,
  },
])
</script>

<p v-if="!basemap.urls.length" class="demo-warn">未读到 world_key（本地 .env 或 Pages 的 WORLD_KEY Secret），底图无法换成天地图。</p>
<p v-else class="demo-ok">天地图底图已注入（{{ basemap.urls.length }} 条瓦片）。</p>

<p>
  图层筛选（业务自己做，不是组件枚举）：
  <button type="button" @click="voltage = 'all'">全部</button>
  <button type="button" @click="voltage = '35kV'">35kV</button>
  <button type="button" @click="voltage = '110kV'">110kV</button>
</p>

<p v-if="selected">已点选：{{ selected.properties?.name }}</p>

<ClientOnly>
  <XwMap :key="basemap.urls.length" :layers="layers" :basemap="basemap" :drill="{ geojson: regions }" @click="selected = $event">
    <template #overlay="{ feature }">
      <div v-if="feature">
        <strong>{{ feature.properties?.name }}</strong>
        <p>卡片 / 详情 Tab 写在业务页，不要放进组件库。</p>
      </div>
    </template>
  </XwMap>
</ClientOnly>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| layers | 图层组 | `XwMapLayer[]` | `[]` |
| projection | 坐标系 | `string` | `EPSG:3857` |
| center | `[lon, lat]` | `[number, number]` | `[116.4, 39.9]` |
| zoom | 缩放 | `number` | `8` |
| drill | 当前级行政区 GeoJSON | `{ geojson, adcode? }` | — |
| basemap | XYZ 瓦片 `{ urls, attribution }`，天地图用 `tiandituXyz(tk)` | `XwMapBasemap` | OSM |

`XwMapLayer.data` 可以是 GeoJSON，也可以是业务自己 `() => fetch(...)` 的函数。瓦片 / WMS 地址不写进库。

### Events

| 事件 | 说明 |
|---|---|
| click | 点中的 GeoJSON feature |
| drill | `{ adcode, feature }`，adcode 从要素属性读 |

### Slots

| 名称 | 说明 |
|---|---|
| overlay | 点击弹层，`{ feature }`。详情 Dialog 仍由业务页自己开 |

<style>
.demo-warn {
  color: var(--xw-alarm-critical, #dc2626);
  font-size: 13px;
}
.demo-ok {
  color: var(--xw-status-running, #16a34a);
  font-size: 13px;
}
</style>
