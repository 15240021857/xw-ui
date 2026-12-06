import { getCurrentInstance, onUnmounted, ref, toValue, type MaybeRefOrGetter } from 'vue'

/**
 * 单卡 / 播放器全屏。目标不传则整页。
 * @param target 要全屏的元素，可传 ref
 */
export function useFullscreen(target?: MaybeRefOrGetter<HTMLElement | null | undefined>) {
  const isFullscreen = ref(false)

  function sync() {
    isFullscreen.value =
      typeof document !== 'undefined' && document.fullscreenElement != null
  }

  function onChange() {
    sync()
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('fullscreenchange', onChange)
  }

  /**
   * 进入全屏。
   * @returns 是否成功（不安全上下文会失败）
   */
  async function enter() {
    const el = (target ? toValue(target) : null) ?? document.documentElement
    if (!el.requestFullscreen) {
      return false
    }
    await el.requestFullscreen()
    sync()
    return true
  }

  /** 退出全屏 */
  async function exit() {
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      await document.exitFullscreen()
    }
    sync()
  }

  /** 切换全屏 */
  async function toggle() {
    if (isFullscreen.value) {
      await exit()
    } else {
      await enter()
    }
  }

  function stop() {
    if (typeof document !== 'undefined') {
      document.removeEventListener('fullscreenchange', onChange)
    }
  }

  if (getCurrentInstance()) {
    onUnmounted(stop)
  }

  return { isFullscreen, enter, exit, toggle, stop }
}
