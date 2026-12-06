import { getCurrentInstance, onUnmounted, ref, toValue, type MaybeRefOrGetter } from 'vue'

/** 遥测轮询入参 */
export interface UsePollingOptions {
  /** 挂上后立刻跑一次，默认 true */
  immediate?: boolean
  /** 页面隐藏时跳过，避免后台刷网关，默认 true */
  pauseOnHidden?: boolean
}

/**
 * 定时拉遥测。切走浏览器标签会暂停，回来补一次。
 * @param fn 每次轮询要跑的函数
 * @param interval 间隔毫秒，默认 5000
 * @param options 立即执行 / 隐藏暂停
 */
export function usePolling(
  fn: () => void | Promise<void>,
  interval: MaybeRefOrGetter<number> = 5000,
  options: UsePollingOptions = {},
) {
  const paused = ref(false)
  const immediate = options.immediate ?? true
  const pauseOnHidden = options.pauseOnHidden ?? true
  let timer: ReturnType<typeof setInterval> | undefined

  function hidden() {
    return pauseOnHidden && typeof document !== 'undefined' && document.hidden
  }

  async function tick() {
    if (paused.value || hidden()) {
      return
    }
    await fn()
  }

  function onVisible() {
    // 标签回到前台时立刻补一帧，避免看板停在旧值
    if (typeof document !== 'undefined' && !document.hidden) {
      void tick()
    }
  }

  function stop() {
    if (timer !== undefined) {
      clearInterval(timer)
      timer = undefined
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisible)
    }
  }

  function start() {
    stop()
    if (immediate) {
      void tick()
    }
    timer = setInterval(() => {
      void tick()
    }, toValue(interval))
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisible)
    }
  }

  start()

  if (getCurrentInstance()) {
    onUnmounted(stop)
  }

  return {
    paused,
    /** 手动暂停，页面仍可见时也不打网关 */
    pause() {
      paused.value = true
    },
    /** 恢复并立刻补一次 */
    resume() {
      paused.value = false
      void tick()
    },
    stop,
  }
}
