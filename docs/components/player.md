# Player 播放器

摄像头 / 机器人直播与录像同一套壳。协议可切换，**不封装浏览器插件 / OCX**。

从子路径引入，主入口不导出：

```ts
import { XwPlayer } from '@xw-ui/components/player'
```

| 协议 | peer | 说明 |
|---|---|---|
| `flv` | `mpegts.js` | HTTP-FLV 直播 |
| `hls` | `hls.js` | 录像；Safari 走原生 |
| `webrtc` | 无 | 注入 `connect()` 拿 `MediaStream` |
| `native` | 无 | `<video>` 播 MP4 |

地址和 WebRTC 信令由业务注入，组件不写网关 URL。

## 演示

无地址时显示离线，不连真实摄像头。

<script setup>
import { XwPlayer } from '@xw-ui/components/player'
</script>

<ClientOnly>
  <XwPlayer protocol="native" mode="live" />
</ClientOnly>

云台放 `toolbar` 插槽，分屏用多个 `XwPlayer`，不另做 Grid。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| mode | 直播 / 录像 | `'live' \| 'vod'` | `'live'` |
| protocol | 协议 | `'flv' \| 'webrtc' \| 'hls' \| 'native'` | `'native'` |
| url | 流地址，由业务注入 | `string` | — |
| connect | WebRTC：`() => Promise<MediaStream>` | `Function` | — |
| muted | 静音 | `boolean` | `true` |
| autoplay | 自动播 | `boolean` | `true` |

### Events

| 事件 | 说明 |
|---|---|
| status-change | `idle / connecting / playing / stalled / offline / error` |
| error | 失败文案 |

### Slots

| 名称 | 说明 |
|---|---|
| toolbar | 云台等业务控件 |
