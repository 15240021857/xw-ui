<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useFullscreen, useNamespace, usePlayer } from '@xw-ui/hooks'
import type { XwPlayerEmits, XwPlayerProps } from './types'

/**
 * 摄像头 / 机器人直播与录像壳。协议可切换，不封装浏览器插件。
 *
 * @slot toolbar 云台等业务控件
 * @event status-change 播放状态
 * @event error 协议或媒体失败
 */
defineOptions({ name: 'XwPlayer' })

const props = withDefaults(defineProps<XwPlayerProps>(), {
  mode: 'live',
  protocol: 'native',
  muted: true,
  autoplay: true,
})
const emit = defineEmits<XwPlayerEmits>()

const ns = useNamespace('player')
const rootRef = ref<HTMLElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const volume = ref(props.muted ? 0 : 0.8)
const current = ref(0)
const duration = ref(0)

const { status, errorMessage, attach, destroy, screenshot } = usePlayer()
const { toggle: toggleFullscreen, isFullscreen } = useFullscreen(rootRef)

const STATUS_TEXT: Record<string, string> = {
  idle: '未连接',
  connecting: '连接中',
  playing: '',
  stalled: '断流重连中',
  offline: '离线',
  error: '播放失败',
}

const overlayText = computed(() => {
  if (status.value === 'error') {
    return errorMessage.value || STATUS_TEXT.error
  }
  return STATUS_TEXT[status.value] ?? ''
})

watch(status, (s) => {
  emit('status-change', s)
  if (s === 'error') {
    emit('error', errorMessage.value)
  }
})

async function boot() {
  const video = videoRef.value
  if (!video) {
    return
  }
  video.muted = props.muted
  video.volume = volume.value
  await attach({
    video,
    protocol: props.protocol,
    mode: props.mode,
    url: props.url,
    connect: props.connect,
  })
}

watch(
  () => [props.protocol, props.url, props.mode, props.connect] as const,
  () => {
    void boot()
  },
)

onMounted(() => {
  void boot()
})

function onTimeUpdate() {
  const video = videoRef.value
  if (!video) {
    return
  }
  current.value = video.currentTime
  duration.value = video.duration || 0
}

function onSeek(event: Event) {
  const video = videoRef.value
  const value = Number((event.target as HTMLInputElement).value)
  if (video) {
    video.currentTime = value
  }
}

function onVolume(event: Event) {
  const video = videoRef.value
  const value = Number((event.target as HTMLInputElement).value)
  volume.value = value
  if (video) {
    video.volume = value
    video.muted = value === 0
  }
}

function onShot() {
  const url = screenshot(videoRef.value)
  if (!url) {
    return
  }
  const a = document.createElement('a')
  a.href = url
  a.download = `xw-player-${Date.now()}.png`
  a.click()
}

onUnmounted(() => {
  destroy()
})

defineExpose({ screenshot, destroy })
</script>

<template>
  <div ref="rootRef" :class="[ns.b(), ns.is(status), ns.is('vod', mode === 'vod')]">
    <video
      ref="videoRef"
      :class="ns.e('video')"
      :muted="muted"
      :autoplay="autoplay"
      playsinline
      @loadedmetadata="onTimeUpdate"
      @timeupdate="onTimeUpdate"
    />
    <div v-if="overlayText" :class="ns.e('overlay')">{{ overlayText }}</div>
    <div :class="ns.e('bar')">
      <input
        v-if="mode === 'vod'"
        :class="ns.e('progress')"
        type="range"
        min="0"
        :max="duration || 0"
        step="0.1"
        :value="current"
        @input="onSeek"
      />
      <div :class="ns.e('actions')">
        <input
          :class="ns.e('volume')"
          type="range"
          min="0"
          max="1"
          step="0.05"
          :value="volume"
          @input="onVolume"
        />
        <button type="button" :class="ns.e('btn')" @click="onShot">截图</button>
        <button type="button" :class="ns.e('btn')" @click="toggleFullscreen">
          {{ isFullscreen ? '退出全屏' : '全屏' }}
        </button>
        <slot name="toolbar" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xw-player {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #0f172a;
  color: #e2e8f0;
  border-radius: var(--xw-radius, 4px);
  overflow: hidden;
  min-height: 200px;

  &__video {
    width: 100%;
    aspect-ratio: 16 / 9;
    background: #020617;
    object-fit: contain;
  }

  &__overlay {
    position: absolute;
    inset: 0 0 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    font-size: 14px;
    color: #cbd5e1;
    background: rgb(2 6 23 / 45%);
  }

  &.is-playing &__overlay {
    display: none;
  }

  &__bar {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 6px 8px 8px;
  }

  &__progress,
  &__volume {
    width: 100%;
    accent-color: var(--xw-color-primary, #0d9488);
  }

  &__volume {
    width: 88px;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__btn {
    border: 0;
    background: rgb(255 255 255 / 8%);
    color: inherit;
    font-size: 12px;
    padding: 4px 8px;
    border-radius: 4px;
    cursor: pointer;
  }
}
</style>
