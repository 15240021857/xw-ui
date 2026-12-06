# 快速开始

目前只发 **GitHub Pages 文档**，`@xw-ui/*` **还没上 npm**。先看 Demo / API；五个系统要装包时再发公网或私仓。

## 安装

包发布之后：

```bash
pnpm add @xw-ui/components @xw-ui/theme @xw-ui/hooks @xw-ui/utils element-plus
```

用到点云、地图、FLV / HLS 时再装对应 peer（工单系统可以不装）：

```bash
pnpm add three ol mpegts.js hls.js
```

按需注册组件时加 resolver：

```bash
pnpm add -D @xw-ui/resolver unplugin-vue-components
```

## 引入主题和组件样式

Token 必须在 Element Plus 默认 CSS **之后**引入。业务项目用打包产物时再引一份组件样式。

```ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import App from './App.vue'
import 'element-plus/dist/index.css'
import '@xw-ui/theme/index.css'
import '@xw-ui/components/style.css'

const app = createApp(App)
app.use(ElementPlus)
app.mount('#app')
```

## 使用组件

```vue
<script setup lang="ts">
import { XwStatusDot } from '@xw-ui/components'
</script>

<template>
  <XwStatusDot status="running" />
</template>
```

重型业务组件不要从主入口引，避免工单系统背上 three / OpenLayers：

```ts
import { XwAssetTree, XwMetricCard } from '@xw-ui/components'
import { XwPlayer } from '@xw-ui/components/player'
import { XwPointCloud } from '@xw-ui/components/point-cloud'
import { XwMap, tiandituXyz } from '@xw-ui/components/map'
```

## 按需注册

```ts
import { XwUiResolver } from '@xw-ui/resolver'
import Components from 'unplugin-vue-components/vite'

export default {
  plugins: [
    Components({
      resolvers: [XwUiResolver],
    }),
  ],
}
```

`XwMap` / `XwPlayer` / `XwPointCloud` 会解析到子路径，其余 `Xw*` 走主入口。

```ts
import { usePolling, usePermission } from '@xw-ui/hooks'
import { formatUnit, alarmColor, createStorage } from '@xw-ui/utils'
```

## 地图底图（天地图）

组件库不写 Key。业务项目把 token 放在自己的 `.env`：

```bash
world_key=你的天地图tk
```

```ts
import { XwMap, tiandituXyz } from '@xw-ui/components/map'

const basemap = {
  urls: tiandituXyz(import.meta.env.world_key),
  attribution: '天地图',
}
```

```vue
<XwMap :layers="layers" :basemap="basemap" />
```

Vite 需把 `world_` 配进 `envPrefix`。天地图控制台把 `localhost`、生产域名、以及文档站 `*.github.io` 加进白名单。文档 Pages 用仓库 Secret `WORLD_KEY` 只喂 Demo，**组件源码里没有兜底 Key**。

## 本地开发本仓库

```bash
pnpm install
pnpm docs:dev   # 文档站 http://localhost:8082
pnpm play       # 作者用的整页调试，不对外
pnpm test
pnpm build      # 打 ESM + 类型，给业务项目装
```
