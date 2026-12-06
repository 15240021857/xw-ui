<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElButton, ElFormItem, ElInput, ElMessage, ElTableColumn } from 'element-plus'
import {
  XwAssetTree,
  XwCopyText,
  XwDictSelect,
  XwMetricCard,
  XwModalForm,
  XwProTable,
  XwRangePicker,
  XwSearchForm,
  XwStatusDot,
  XwUnitValue,
  XwUpload,
  type DateRange,
  type XwStatusType,
} from '@xw-ui/components'
import { XwMap } from '@xw-ui/components/map'
import { demoBasemap as mapBasemap } from './tianditu-demo'
import { XwPlayer } from '@xw-ui/components/player'
import { XwPointCloud } from '@xw-ui/components/point-cloud'
import { useTable } from '@xw-ui/hooks'

interface DeviceRow {
  id: string
  name: string
  sn: string
  status: XwStatusType
  power: number
}

/** 场站设备假数据，用来拼标准列表页 */
const ALL: DeviceRow[] = Array.from({ length: 37 }, (_, i) => ({
  id: String(i + 1),
  name: `东区 #${i + 1} 逆变器`,
  sn: `INV-SN-2024-${String(i + 1).padStart(5, '0')}`,
  status: (['running', 'standby', 'fault', 'offline', 'alarm'] as const)[i % 5],
  power: 8000 + i * 350,
}))

const filters = reactive({ name: '', status: '' as string | undefined })
const range = ref<DateRange>()
const { page, pageSize, resetPage } = useTable({ pageSize: 10 })

const filtered = computed(() =>
  ALL.filter((row) => {
    const nameOk = !filters.name || row.name.includes(filters.name)
    const statusOk = !filters.status || row.status === filters.status
    return nameOk && statusOk
  }),
)

const rows = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filtered.value.slice(start, start + pageSize.value)
})

function getDict(code: string) {
  if (code === 'device_status') {
    return Promise.resolve([
      { label: '运行', value: 'running' },
      { label: '待机', value: 'standby' },
      { label: '故障', value: 'fault' },
      { label: '离线', value: 'offline' },
      { label: '告警', value: 'alarm' },
    ])
  }
  return Promise.resolve([])
}

function onSearch() {
  resetPage()
}

function onReset() {
  filters.name = ''
  filters.status = undefined
  range.value = undefined
  resetPage()
}

const modalVisible = ref(false)
const form = reactive({ name: '' })
const rules = { name: [{ required: true, message: '请输入名称', trigger: 'blur' }] }

function onAdd() {
  form.name = ''
  modalVisible.value = true
}

function onConfirmAdd() {
  ElMessage.success(`已提交：${form.name}（演示不落库）`)
  modalVisible.value = false
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function httpRequest(file: File) {
  await delay(400)
  return { url: `/mock/${file.name}` }
}

async function uploadChunk() {
  await delay(60)
}

async function merge(p: { filename: string }) {
  await delay(80)
  return { url: `/mock/${p.filename}` }
}

const treeData = [
  {
    stationId: 'east',
    stationName: '东区场站',
    runStatus: 'running' as XwStatusType,
    children: [
      { stationId: 'inv-1', stationName: '逆变器 #1', runStatus: 'running' as XwStatusType, children: [] },
      { stationId: 'inv-2', stationName: '逆变器 #2', runStatus: 'alarm' as XwStatusType, children: [] },
    ],
  },
  {
    stationId: 'west',
    stationName: '西区场站',
    runStatus: 'offline' as XwStatusType,
    children: [{ stationId: 'inv-9', stationName: '逆变器 #9', runStatus: 'fault' as XwStatusType, children: [] }],
  },
]
const fieldMap = { id: 'stationId', label: 'stationName', status: 'runStatus' }
const selectedPath = ref('未选择')

function onSelectTree(payload: { path: string[] }) {
  selectedPath.value = payload.path.join(' / ')
}

const metricNow = Date.now()
const xyzLines: string[] = []
for (let i = 0; i < 360; i++) {
  const a = (i / 360) * Math.PI * 6
  xyzLines.push(`${Math.cos(a) * 2} ${i / 70} ${Math.sin(a) * 2}`)
}
const cloudData = new TextEncoder().encode(xyzLines.join('\n')).buffer

const mapLayers = [
  {
    id: 'device',
    label: '设备',
    type: 'point' as const,
    data: {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { name: '东区逆变器 #1' },
          geometry: { type: 'Point', coordinates: [116.41, 39.91] },
        },
        {
          type: 'Feature',
          properties: { name: '西区箱变' },
          geometry: { type: 'Point', coordinates: [116.32, 39.88] },
        },
      ],
    },
  },
]
</script>

<template>
  <div class="play">
    <header class="play__header">
      <h1>xw-ui Playground</h1>
      <p>列表 + 资产树 + 点云/地图。全员请看文档站，这里不部署。</p>
    </header>

    <el-card shadow="never">
      <template #header>设备台账</template>
      <XwSearchForm :model="filters" @search="onSearch" @reset="onReset">
        <el-form-item label="名称">
          <el-input v-model="filters.name" placeholder="逆变器名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="状态">
          <XwDictSelect
            v-model="filters.status"
            code="device_status"
            :getter="getDict"
            placeholder="全部状态"
          />
        </el-form-item>
        <el-form-item label="时间">
          <XwRangePicker v-model="range" />
        </el-form-item>
      </XwSearchForm>

      <XwProTable
        v-model:page="page"
        v-model:page-size="pageSize"
        :data="rows"
        :total="filtered.length"
        selection
      >
        <template #toolbar>
          <el-button type="primary" @click="onAdd">新增</el-button>
        </template>
        <el-table-column prop="name" label="名称" min-width="140" />
        <el-table-column label="SN" min-width="180">
          <template #default="{ row }">
            <XwCopyText :text="row.sn" />
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <XwStatusDot :status="row.status" />
          </template>
        </el-table-column>
        <el-table-column label="功率" width="120">
          <template #default="{ row }">
            <XwUnitValue :value="row.power" />
          </template>
        </el-table-column>
      </XwProTable>
    </el-card>

    <div class="play__split">
      <el-card shadow="never">
        <template #header>资产树（fieldMap 适配场站字段）</template>
        <XwAssetTree :data="treeData" :field-map="fieldMap" default-expand-all @select="onSelectTree" />
        <p class="play__hint">当前路径：{{ selectedPath }}</p>
      </el-card>
      <el-card shadow="never">
        <template #header>遥测指标卡</template>
        <div class="play__metrics">
          <XwMetricCard name="有功功率" :value="1856000" :trend="0.032" :updated-at="metricNow" />
          <XwMetricCard name="日发电量" :value="128.4" unit="MWh" :trend="-0.018" :updated-at="metricNow" />
          <XwMetricCard name="逆变器温度" :value="86" unit="℃" :threshold="80" :updated-at="metricNow - 120000" />
        </div>
      </el-card>
    </div>

    <el-card shadow="never" class="play__upload">
      <template #header>巡视视频（无地址 = 离线，不连摄像头）</template>
      <XwPlayer protocol="native" mode="live" />
    </el-card>

    <el-card shadow="never" class="play__upload">
      <template #header>点云预览（内存 XYZ，需 three peer）</template>
      <XwPointCloud :data="cloudData" format="xyz" />
    </el-card>

    <el-card shadow="never" class="play__upload">
      <template #header>地图壳（天地图底图，详情 Tab 不进库）</template>
      <XwMap :layers="mapLayers" :basemap="mapBasemap">
        <template #overlay="{ feature }">
          <div v-if="feature">
            <strong>{{ feature.properties?.name }}</strong>
            <p class="play__hint">详情 Dialog 由业务页自己开</p>
          </div>
        </template>
      </XwMap>
    </el-card>

    <el-card shadow="never" class="play__upload">
      <template #header>附件 / 固件分片（mock，不连网关）</template>
      <XwUpload
        :http-request="httpRequest"
        :upload-chunk="uploadChunk"
        :merge="merge"
        chunk
        :chunk-size="1024"
        button-text="上传文件"
      />
    </el-card>

    <XwModalForm
      v-model="modalVisible"
      title="新增设备"
      :model="form"
      :rules="rules"
      @confirm="onConfirmAdd"
    >
      <el-form-item label="名称" prop="name">
        <el-input v-model="form.name" placeholder="逆变器名称" />
      </el-form-item>
    </XwModalForm>
  </div>
</template>

<style>
html,
body,
#app {
  margin: 0;
  min-height: 100%;
  background: #f8fafc;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.play {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
}

.play__header h1 {
  margin: 0 0 8px;
  font-size: 20px;
  color: var(--xw-text);
}

.play__header p {
  margin: 0 0 20px;
  color: var(--xw-text-secondary);
  font-size: 13px;
}

.play__upload {
  margin-top: 16px;
}

.play__split {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 16px;
  margin-top: 16px;
}

.play__metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.play__hint {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--xw-text-secondary);
}
</style>
