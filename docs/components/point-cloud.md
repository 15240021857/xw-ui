# PointCloud 点云

预览壳 + Loader 注册表。公司设备二进制走 `registerLoader`，不要改 three 官方 loader。

```ts
import { XwPointCloud, registerLoader } from '@xw-ui/components/point-cloud'
```

`three` 为可选 peer。工单系统不装 three、不引这个子路径即可。

内置：`xyz` / `pcd`（ascii）/ `ply`（ascii）/ `xw-device`（魔数 `XWP1`）。

## 演示

下面用内存里的 XYZ，不发请求。

<script setup>
import { XwPointCloud } from '@xw-ui/components/point-cloud'

const lines = []
for (let i = 0; i < 400; i++) {
  const a = (i / 400) * Math.PI * 6
  const y = i / 80
  lines.push(`${Math.cos(a) * 2} ${y} ${Math.sin(a) * 2}`)
}
const data = new TextEncoder().encode(lines.join('\n')).buffer
</script>

<ClientOnly>
  <XwPointCloud :data="data" format="xyz" />
</ClientOnly>

自定义设备格式：

```ts
registerLoader('xw-device', (buffer) => {
  // 解析成 { positions: Float32Array, colors?: Float32Array }
  return parseMyDevice(buffer)
})
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| data | 已加载的 ArrayBuffer，组件不发请求 | `ArrayBuffer` | — |
| file | 本地 File | `File` | — |
| format | loader 名；不传按扩展名 | `string` | `xyz` / `xw-device` |
| pointSize | 点大小 | `number` | `0.04` |
| colorMode | `height` 按高度着色，`rgb` 用文件色 | `'height' \| 'rgb'` | `'height'` |

### Events

| 事件 | 说明 |
|---|---|
| loaded | 解析后的缓冲 |
| error | 缺 three 或解析失败 |
