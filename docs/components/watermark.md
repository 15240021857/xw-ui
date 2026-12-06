# Watermark 水印

等保常见：姓名 + 工号平铺。不拦截鼠标，盖在业务内容之上。

## 演示

<script setup>
import { XwWatermark } from '@xw-ui/components'
</script>

<XwWatermark :content="['张三', 'E10086']">
  <div class="demo-box">场站监视内容区域</div>
</XwWatermark>

<style>
.demo-box {
  min-height: 180px;
  padding: 16px;
  border: 1px solid var(--xw-border, #e2e8f0);
  border-radius: 8px;
  margin: 12px 0 24px;
  font-size: 13px;
  color: var(--xw-text-secondary);
}
</style>

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| content | 水印文案，数组则多行 | `string \| string[]` | — |
| fontSize | 字号 px | `number` | `14` |
| rotate | 倾斜角度 | `number` | `-22` |
| gap | 重复间距 px | `number` | `160` |

### Slots

| 名称 | 说明 |
|---|---|
| default | 被盖在水印下的业务内容 |
