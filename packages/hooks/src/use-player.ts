import { ref } from 'vue'

/** 直播或录像 */
export type PlayerMode = 'live' | 'vod'
/** 协议适配器名，插件不在此列 */
export type PlayerProtocol = 'flv' | 'webrtc' | 'hls' | 'native'
/** 播放壳状态，给 UI 画连接中 / 断流 / 离线 */
export type PlayerStatus = 'idle' | 'connecting' | 'playing' | 'stalled' | 'offline' | 'error'

/** 挂到 video 上的入参。地址和 WebRTC 信令都由业务注入 */
export interface AttachPlayerOptions {
  video: HTMLVideoElement
  protocol: PlayerProtocol
  mode: PlayerMode
  url?: string
  /** WebRTC：业务完成信令后把 MediaStream 交给播放器 */
  connect?: () => Promise<MediaStream>
}

interface MpegtsHandle {
  destroy(): void
  pause?(): void
}

interface HlsHandle {
  destroy(): void
}

/**
 * 协议切换、销毁、直播断线重连、截图。给 XwPlayer 用，页面也可单独调。
 * mpegts.js / hls.js 动态加载，未安装时 status=error。
 */
export function usePlayer() {
  const status = ref<PlayerStatus>('idle')
  const errorMessage = ref('')

  let mpegtsPlayer: MpegtsHandle | null = null
  let hls: HlsHandle | null = null
  let pc: RTCPeerConnection | null = null
  let reconnectTimer: ReturnType<typeof setTimeout> | undefined
  let retries = 0
  let attachedVideo: HTMLVideoElement | null = null
  let lastOptions: AttachPlayerOptions | null = null
  const nativeCleanups: Array<() => void> = []

  function setStatus(next: PlayerStatus, message = '') {
    status.value = next
    errorMessage.value = message
  }

  function clearReconnect() {
    if (reconnectTimer !== undefined) {
      clearTimeout(reconnectTimer)
      reconnectTimer = undefined
    }
  }

  function scheduleReconnect() {
    if (!lastOptions || lastOptions.mode !== 'live') {
      return
    }
    clearReconnect()
    const delay = Math.min(15_000, 2000 * 2 ** retries)
    retries += 1
    setStatus('stalled')
    reconnectTimer = setTimeout(() => {
      if (lastOptions) {
        void attach(lastOptions)
      }
    }, delay)
  }

  function bindNativeEvents(video: HTMLVideoElement) {
    const onPlaying = () => {
      retries = 0
      setStatus('playing')
    }
    const onWaiting = () => {
      if (status.value === 'playing') {
        setStatus('connecting')
      }
    }
    const onError = () => {
      setStatus('error', '媒体加载失败')
      scheduleReconnect()
    }
    const onStalled = () => {
      setStatus('stalled')
      scheduleReconnect()
    }
    video.addEventListener('playing', onPlaying)
    video.addEventListener('waiting', onWaiting)
    video.addEventListener('error', onError)
    video.addEventListener('stalled', onStalled)
    nativeCleanups.push(() => {
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('waiting', onWaiting)
      video.removeEventListener('error', onError)
      video.removeEventListener('stalled', onStalled)
    })
  }

  /** 卸掉上一路流，避免 FLV 实例泄漏 */
  function detach() {
    clearReconnect()
    for (const off of nativeCleanups.splice(0)) {
      off()
    }
    mpegtsPlayer?.pause?.()
    mpegtsPlayer?.destroy()
    mpegtsPlayer = null
    hls?.destroy()
    hls = null
    if (pc) {
      pc.close()
      pc = null
    }
    if (attachedVideo) {
      attachedVideo.pause()
      attachedVideo.removeAttribute('src')
      attachedVideo.srcObject = null
      attachedVideo.load()
    }
  }

  /**
   * 按协议把流接到 video。
   * @param options 协议、地址或 connect()
   */
  async function attach(options: AttachPlayerOptions) {
    lastOptions = options
    attachedVideo = options.video
    detach()
    attachedVideo = options.video
    bindNativeEvents(options.video)

    const { protocol, url, connect, mode } = options
    if (protocol !== 'webrtc' && !url) {
      setStatus('offline')
      return
    }
    if (protocol === 'webrtc' && !connect) {
      setStatus('offline', '未注入 connect()')
      return
    }

    setStatus('connecting')
    try {
      if (protocol === 'native' && url) {
        options.video.src = url
        await options.video.play().catch(() => undefined)
        return
      }

      if (protocol === 'flv' && url) {
        const mpegtsName = 'mpegts.js'
        const mod = (await import(/* @vite-ignore */ mpegtsName)) as {
          default: {
            isSupported(): boolean
            createPlayer: (c: { type: string; isLive?: boolean; url: string }) => MpegtsHandle & {
              attachMediaElement(el: HTMLMediaElement): void
              load(): void
              play(): void
            }
          }
        }
        const mpegts = mod.default
        if (!mpegts?.isSupported()) {
          setStatus('error', '当前浏览器不支持 FLV')
          return
        }
        const player = mpegts.createPlayer({ type: 'flv', isLive: mode === 'live', url })
        player.attachMediaElement(options.video)
        player.load()
        player.play()
        mpegtsPlayer = player
        return
      }

      if (protocol === 'hls' && url) {
        const canNative = options.video.canPlayType('application/vnd.apple.mpegurl')
        if (canNative) {
          options.video.src = url
          await options.video.play().catch(() => undefined)
          return
        }
        const hlsName = 'hls.js'
        const mod = (await import(/* @vite-ignore */ hlsName)) as {
          default: {
            isSupported(): boolean
            new (): HlsHandle & { loadSource(url: string): void; attachMedia(el: HTMLMediaElement): void }
          }
        }
        const Hls = mod.default
        if (!Hls.isSupported()) {
          setStatus('error', '当前浏览器不支持 HLS')
          return
        }
        const instance = new Hls()
        instance.loadSource(url)
        instance.attachMedia(options.video)
        hls = instance
        return
      }

      if (protocol === 'webrtc' && connect) {
        const stream = await connect()
        options.video.srcObject = stream
        await options.video.play().catch(() => undefined)
        setStatus('playing')
        retries = 0
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : '播放失败'
      // 动态 import 失败通常是没装 peer
      setStatus('error', message.includes('Cannot find module') ? '请安装对应协议的 peer 依赖' : message)
      scheduleReconnect()
    }
  }

  /**
   * 从当前帧截一张 PNG Data URL。
   * @param video 画面所在 video，不传则用上次 attach 的
   * @returns dataURL；还没出画面时返回空
   */
  function screenshot(video?: HTMLVideoElement | null): string | null {
    const el = video ?? attachedVideo
    if (!el || el.videoWidth === 0) {
      return null
    }
    const canvas = document.createElement('canvas')
    canvas.width = el.videoWidth
    canvas.height = el.videoHeight
    canvas.getContext('2d')?.drawImage(el, 0, 0)
    return canvas.toDataURL('image/png')
  }

  /** 销毁实例并清重连定时器 */
  function destroy() {
    lastOptions = null
    detach()
    attachedVideo = null
    setStatus('idle')
  }

  return { status, errorMessage, attach, destroy, screenshot, setStatus }
}
