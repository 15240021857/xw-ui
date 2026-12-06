import { getCurrentInstance, onUnmounted, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

/** 连接态，给集控页画「连接中 / 已断开」 */
export type SocketStatus = 'idle' | 'connecting' | 'open' | 'closed' | 'error'

/** 断线重连和心跳，地址仍由业务注入 */
export interface UseWebSocketOptions {
  /** 心跳间隔毫秒，0 关闭；默认 15000 */
  heartbeatMs?: number
  /** 心跳内容，默认 `ping` */
  heartbeatMessage?: string | (() => string)
  /** 非主动关闭时重连，默认 true */
  reconnect?: boolean
  /** 最多重连次数，默认 8 */
  maxRetries?: number
  /** 首次重连等待，之后翻倍，默认 2000 */
  reconnectMs?: number
  protocols?: string | string[]
}

/**
 * 集控推送用的 WebSocket：心跳 + 断线重连。URL 不写死。
 * @param url 完整 ws/wss 地址，可为空（不连）
 * @param options 心跳 / 重连
 */
export function useWebSocket(url: MaybeRefOrGetter<string>, options: UseWebSocketOptions = {}) {
  const status = ref<SocketStatus>('idle')
  const lastMessage = ref<string | null>(null)
  let socket: WebSocket | null = null
  let retries = 0
  let closedByUser = false
  let heartbeat: ReturnType<typeof setInterval> | undefined
  let reconnectTimer: ReturnType<typeof setTimeout> | undefined

  function clearHeartbeat() {
    if (heartbeat !== undefined) {
      clearInterval(heartbeat)
      heartbeat = undefined
    }
  }

  function clearReconnect() {
    if (reconnectTimer !== undefined) {
      clearTimeout(reconnectTimer)
      reconnectTimer = undefined
    }
  }

  function startHeartbeat() {
    const ms = options.heartbeatMs ?? 15_000
    if (ms <= 0) {
      return
    }
    heartbeat = setInterval(() => {
      if (socket?.readyState === WebSocket.OPEN) {
        const payload =
          typeof options.heartbeatMessage === 'function'
            ? options.heartbeatMessage()
            : (options.heartbeatMessage ?? 'ping')
        socket.send(payload)
      }
    }, ms)
  }

  function scheduleReconnect() {
    if (!(options.reconnect ?? true)) {
      return
    }
    const max = options.maxRetries ?? 8
    if (retries >= max) {
      return
    }
    const base = options.reconnectMs ?? 2000
    const delay = Math.min(15_000, base * 2 ** retries)
    retries += 1
    reconnectTimer = setTimeout(() => {
      connect()
    }, delay)
  }

  function connect() {
    clearReconnect()
    const href = toValue(url).trim()
    if (!href || typeof WebSocket === 'undefined') {
      status.value = 'idle'
      return
    }
    closedByUser = false
    status.value = 'connecting'
    socket = new WebSocket(href, options.protocols)
    socket.addEventListener('open', () => {
      retries = 0
      status.value = 'open'
      startHeartbeat()
    })
    socket.addEventListener('message', (event) => {
      lastMessage.value = typeof event.data === 'string' ? event.data : ''
    })
    socket.addEventListener('error', () => {
      status.value = 'error'
    })
    socket.addEventListener('close', () => {
      clearHeartbeat()
      socket = null
      if (closedByUser) {
        status.value = 'closed'
        return
      }
      status.value = 'closed'
      scheduleReconnect()
    })
  }

  /**
   * 发文本。未 open 时丢弃。
   * @param data 报文
   * @returns 是否送出
   */
  function send(data: string): boolean {
    if (socket?.readyState !== WebSocket.OPEN) {
      return false
    }
    socket.send(data)
    return true
  }

  /** 主动断开，不再自动重连 */
  function close() {
    closedByUser = true
    clearHeartbeat()
    clearReconnect()
    socket?.close()
    socket = null
    status.value = 'closed'
  }

  watch(
    () => toValue(url),
    () => {
      close()
      connect()
    },
    { immediate: true },
  )

  if (getCurrentInstance()) {
    onUnmounted(close)
  }

  return { status, lastMessage, send, close, reconnect: connect }
}
