import { afterEach, describe, expect, it, vi } from 'vitest'
import { useWebSocket } from './use-websocket'

class MockSocket {
  static OPEN = 1
  static instances: MockSocket[] = []
  readyState = 0
  sent: string[] = []
  private listeners: Record<string, Array<(event?: { data?: unknown }) => void>> = {}

  constructor(public url: string) {
    MockSocket.instances.push(this)
  }

  addEventListener(type: string, fn: (event?: { data?: unknown }) => void) {
    this.listeners[type] = this.listeners[type] ?? []
    this.listeners[type].push(fn)
  }

  send(data: string) {
    this.sent.push(data)
  }

  close() {
    this.readyState = 3
    this.emit('close')
  }

  emit(type: string, event?: { data?: unknown }) {
    if (type === 'open') {
      this.readyState = MockSocket.OPEN
    }
    for (const fn of this.listeners[type] ?? []) {
      fn(event)
    }
  }
}

describe('useWebSocket', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
    MockSocket.instances = []
  })

  it('空地址不连接', () => {
    vi.stubGlobal('WebSocket', MockSocket)
    const { status, close } = useWebSocket('')
    expect(status.value).toBe('idle')
    expect(MockSocket.instances).toHaveLength(0)
    close()
  })

  it('open 后可发消息并记 lastMessage', () => {
    vi.stubGlobal('WebSocket', MockSocket)
    const { status, lastMessage, send, close } = useWebSocket('ws://local/push', {
      heartbeatMs: 0,
      reconnect: false,
    })
    const ws = MockSocket.instances[0]
    ws.emit('open')
    expect(status.value).toBe('open')
    expect(send('hi')).toBe(true)
    expect(ws.sent).toEqual(['hi'])
    ws.emit('message', { data: '{"p":1}' })
    expect(lastMessage.value).toBe('{"p":1}')
    close()
  })

  it('非主动关闭后按间隔重连', () => {
    vi.useFakeTimers()
    vi.stubGlobal('WebSocket', MockSocket)
    const { close } = useWebSocket('ws://local/push', {
      heartbeatMs: 0,
      reconnectMs: 1000,
      maxRetries: 2,
    })
    MockSocket.instances[0].emit('open')
    MockSocket.instances[0].close()
    expect(MockSocket.instances).toHaveLength(1)
    vi.advanceTimersByTime(1000)
    expect(MockSocket.instances).toHaveLength(2)
    close()
  })
})
