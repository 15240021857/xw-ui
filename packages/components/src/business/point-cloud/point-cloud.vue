<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useNamespace } from '@xw-ui/hooks'
import XwEmpty from '../../basic/empty/empty.vue'
import { parsePointCloud, resolveFormat } from './loaders'
import type { PointCloudBuffers, XwPointCloudEmits, XwPointCloudProps } from './types'

/**
 * 点云预览壳。核心是 Loader 注册表，three 按需动态加载。
 *
 * @event loaded 解析完成
 * @event error 缺 three 或解析失败
 */
defineOptions({ name: 'XwPointCloud' })

const props = withDefaults(defineProps<XwPointCloudProps>(), {
  pointSize: 0.04,
  colorMode: 'height',
})
const emit = defineEmits<XwPointCloudEmits>()

const ns = useNamespace('point-cloud')
const canvasRef = ref<HTMLCanvasElement | null>(null)
const missingThree = ref(false)
const errorText = ref('')
const loading = ref(false)
const pointSize = ref(props.pointSize)

watch(
  () => props.pointSize,
  (v) => {
    pointSize.value = v
  },
)

type ThreeMod = typeof import('three')
let THREE: ThreeMod | null = null
let renderer: InstanceType<ThreeMod['WebGLRenderer']> | null = null
let scene: InstanceType<ThreeMod['Scene']> | null = null
let camera: InstanceType<ThreeMod['PerspectiveCamera']> | null = null
let points: InstanceType<ThreeMod['Points']> | null = null
let frame = 0
let dragging = false
let lastX = 0
let lastY = 0

function colorByHeight(positions: Float32Array): Float32Array {
  let minY = Infinity
  let maxY = -Infinity
  for (let i = 1; i < positions.length; i += 3) {
    minY = Math.min(minY, positions[i])
    maxY = Math.max(maxY, positions[i])
  }
  const span = maxY - minY || 1
  const colors = new Float32Array((positions.length / 3) * 3)
  for (let i = 0, c = 0; i < positions.length; i += 3, c += 3) {
    const t = (positions[i + 1] - minY) / span
    colors[c] = t
    colors[c + 1] = 0.55
    colors[c + 2] = 1 - t * 0.6
  }
  return colors
}

function disposePoints() {
  if (points && scene) {
    scene.remove(points)
    points.geometry.dispose()
    points.material.dispose()
    points = null
  }
}

function paint(buffers: PointCloudBuffers) {
  if (!THREE || !scene || !camera) {
    return
  }
  disposePoints()
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(buffers.positions, 3))
  const colors =
    props.colorMode === 'rgb' && buffers.colors ? buffers.colors : colorByHeight(buffers.positions)
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.computeBoundingSphere()
  const material = new THREE.PointsMaterial({
    size: pointSize.value,
    vertexColors: true,
    sizeAttenuation: true,
  })
  points = new THREE.Points(geometry, material)
  const center = geometry.boundingSphere?.center
  if (center) {
    points.position.set(-center.x, -center.y, -center.z)
  }
  scene.add(points)
  const radius = geometry.boundingSphere?.radius ?? 2
  camera.position.set(0, radius * 0.4, Math.max(radius * 2.2, 1))
  camera.lookAt(new THREE.Vector3(0, 0, 0))
}

async function loadBuffers(): Promise<ArrayBuffer | null> {
  if (props.data) {
    return props.data
  }
  if (props.file) {
    return props.file.arrayBuffer()
  }
  return null
}

async function reload() {
  errorText.value = ''
  const raw = await loadBuffers()
  if (!raw) {
    disposePoints()
    return
  }
  loading.value = true
  try {
    const format = resolveFormat(props.file?.name, props.format)
    const buffers = parsePointCloud(raw, format)
    emit('loaded', buffers)
    if (!THREE) {
      missingThree.value = true
      return
    }
    paint(buffers)
  } catch (err) {
    const message = err instanceof Error ? err.message : '点云解析失败'
    errorText.value = message
    emit('error', message)
  } finally {
    loading.value = false
  }
}

function tick() {
  if (renderer && scene && camera) {
    if (points) {
      points.material.size = pointSize.value
    }
    renderer.render(scene, camera)
  }
  frame = requestAnimationFrame(tick)
}

function onPointerDown(ev: PointerEvent) {
  dragging = true
  lastX = ev.clientX
  lastY = ev.clientY
  canvasRef.value?.setPointerCapture(ev.pointerId)
}

function onPointerMove(ev: PointerEvent) {
  if (!dragging || !points) {
    return
  }
  const dx = ev.clientX - lastX
  const dy = ev.clientY - lastY
  lastX = ev.clientX
  lastY = ev.clientY
  points.rotation.y += dx * 0.01
  points.rotation.x += dy * 0.01
}

function onPointerUp() {
  dragging = false
}

function onWheel(ev: WheelEvent) {
  if (!camera) {
    return
  }
  ev.preventDefault()
  camera.position.z = Math.max(0.2, camera.position.z + ev.deltaY * 0.01)
}

watch(() => [props.data, props.file, props.format, props.colorMode], () => {
  void reload()
})

onMounted(async () => {
  const canvas = canvasRef.value
  if (!canvas) {
    return
  }
  try {
    THREE = await import('three')
  } catch {
    missingThree.value = true
    emit('error', '请安装 three（peer）')
    return
  }
  const rect = canvas.getBoundingClientRect()
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(window.devicePixelRatio || 1)
  renderer.setSize(rect.width || 480, rect.height || 320, false)
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0f172a)
  camera = new THREE.PerspectiveCamera(55, (rect.width || 480) / (rect.height || 320), 0.01, 5000)
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('wheel', onWheel, { passive: false })
  tick()
  await reload()
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
  const canvas = canvasRef.value
  canvas?.removeEventListener('pointerdown', onPointerDown)
  canvas?.removeEventListener('pointermove', onPointerMove)
  canvas?.removeEventListener('pointerup', onPointerUp)
  canvas?.removeEventListener('wheel', onWheel)
  disposePoints()
  renderer?.dispose()
  renderer = null
  scene = null
  camera = null
})

const emptyDesc = computed(() => {
  if (missingThree.value) {
    return '请安装 three（peer），工单系统可不装'
  }
  if (errorText.value) {
    return errorText.value
  }
  if (!props.data && !props.file) {
    return '请传入点云 data 或 file'
  }
  return ''
})

/**
 * 截图当前画布。
 * @returns PNG Data URL
 */
function screenshot(): string | null {
  const canvas = canvasRef.value
  return canvas ? canvas.toDataURL('image/png') : null
}

defineExpose({ screenshot })
</script>

<template>
  <div :class="ns.b()">
    <canvas
      ref="canvasRef"
      :class="ns.e('canvas')"
      @pointerdown.prevent
    />
    <div v-if="emptyDesc || loading" :class="ns.e('mask')">
      <XwEmpty v-if="emptyDesc && !loading" type="data" :description="emptyDesc" />
      <span v-else>加载中…</span>
    </div>
    <div :class="ns.e('bar')">
      <label>
        点大小
        <input v-model.number="pointSize" type="range" min="0.01" max="0.2" step="0.01" />
      </label>
      <span :class="ns.e('hint')">拖拽旋转，滚轮缩放</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xw-point-cloud {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #0f172a;
  border-radius: var(--xw-radius, 4px);
  overflow: hidden;

  &__canvas {
    width: 100%;
    height: 320px;
    display: block;
    touch-action: none;
  }

  &__mask {
    position: absolute;
    inset: 0 0 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgb(15 23 42 / 72%);
    color: #cbd5e1;
  }

  &__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 6px 10px;
    color: #cbd5e1;
    font-size: 12px;
    background: #020617;
  }

  input[type='range'] {
    accent-color: var(--xw-color-primary, #0d9488);
    vertical-align: middle;
  }
}
</style>
