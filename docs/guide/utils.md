# Utils

纯函数。颜色只返回 theme Token，不写死色值。

```ts
import { formatUnit, formatDate, alarmColor, createStorage, downloadBlob } from '@xw-ui/utils'
```

| 函数 | 说明 |
|---|---|
| `formatUnit` | 功率 / 电量 / 电压 / 电流 / 温度进位 |
| `formatDate` / `formatDuration` | 本地时区时间、时长 |
| `listToTree` / `findNode` / `filterTree` | 树 |
| `downloadBlob` / `sanitizeFilename` | 导出文件 |
| `createStorage` | `xw:{系统}:` 命名空间 |
| `alarmColor` | 告警等级 → Token |
| `createChunks` / `fileFingerprint` | 分片与秒传键 |

## formatUnit

原始值单位：功率 W、电量 Wh、电压 V、电流 A、温度 °C。

```ts
formatUnit(12500) // { value: '12.50', unit: 'kW' }
formatUnit(22000, 2, 'voltage') // { value: '22.00', unit: 'kV' }
```

## alarmColor

```ts
alarmColor('critical') // var(--xw-alarm-critical)
alarmColor(1)          // 数字 1–4 对应紧急 / 重要 / 次要 / 提示
```

## createStorage

```ts
const storage = createStorage('oms')
storage.set('lastStation', id)
storage.get<string>('lastStation')
```

五个系统同域时用不同 `namespace`，`clear()` 只清自己的前缀。
