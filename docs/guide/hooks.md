# Hooks

页面直接用的组合式函数。请求地址、权限码、WebSocket URL 都由业务注入。

```ts
import { usePolling, usePermission, useWebSocket } from '@xw-ui/hooks'
```

| 函数 | 说明 |
|---|---|
| `useNamespace` | BEM `xw-xxx` |
| `useDict` | 字典缓存，注入 `getter(code)` |
| `useTable` | 分页查询参数 |
| `usePolling` | 遥测轮询，标签隐藏暂停 |
| `useWebSocket` | 心跳 + 断线重连 |
| `usePermission` | 按钮级权限，注入码表 |
| `useFullscreen` | 单卡 / 整页全屏 |
| `useClipboard` | 复制 |
| `useChunkUpload` | 分片 / 续传 |
| `usePlayer` | 播放协议与销毁 |
| `useMapLayers` | 图层显隐、下钻栈 |

## useWebSocket

```ts
const { status, lastMessage, send, close } = useWebSocket(pushUrl, {
  heartbeatMs: 15_000,
  reconnect: true,
})
```

| 参数 | 说明 | 默认 |
|---|---|---|
| url | `ws://` / `wss://`，空则不连 | — |
| heartbeatMs | `0` 关闭心跳 | `15000` |
| reconnect | 非主动关闭时重连 | `true` |
| maxRetries | 最多重连次数 | `8` |

## usePermission

对接各系统 `v-auth`：登录后把码数组交进来，库不发权限请求。

```ts
const { has } = usePermission(user.codes)
has('device:edit')
```
