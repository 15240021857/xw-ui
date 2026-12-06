/** 带命名空间的本地存储，避免 5 个系统同域 key 撞车 */
export interface NamespacedStorage {
  /**
   * 读 JSON。解析失败或没有值时返回 fallback。
   * @param key 业务键，不含命名空间
   * @param fallback 缺省值
   */
  get: <T>(key: string, fallback?: T) => T | undefined
  /** 写 JSON。`undefined` 视为删除 */
  set: (key: string, value: unknown) => void
  remove: (key: string) => void
  /** 只清本命名空间，不动别的系统的 key */
  clear: () => void
}

function readArea(area?: Storage): Storage | null {
  if (area) {
    return area
  }
  if (typeof localStorage === 'undefined') {
    return null
  }
  return localStorage
}

/**
 * 创建 `xw:{namespace}:` 前缀的 Storage 包装。
 * @param namespace 系统名，如 `oms` / `ems`，禁止空串
 * @param area 默认 localStorage；单测可注入内存实现
 */
export function createStorage(namespace: string, area?: Storage): NamespacedStorage {
  const ns = namespace.trim()
  if (!ns) {
    throw new Error('storage namespace 不能为空')
  }
  const prefix = `xw:${ns}:`

  function fullKey(key: string) {
    return `${prefix}${key}`
  }

  return {
    get<T>(key: string, fallback?: T): T | undefined {
      const store = readArea(area)
      if (!store) {
        return fallback
      }
      const raw = store.getItem(fullKey(key))
      if (raw == null) {
        return fallback
      }
      try {
        return JSON.parse(raw) as T
      } catch {
        return fallback
      }
    },
    set(key: string, value: unknown) {
      const store = readArea(area)
      if (!store) {
        return
      }
      if (value === undefined) {
        store.removeItem(fullKey(key))
        return
      }
      store.setItem(fullKey(key), JSON.stringify(value))
    },
    remove(key: string) {
      readArea(area)?.removeItem(fullKey(key))
    },
    clear() {
      const store = readArea(area)
      if (!store) {
        return
      }
      const removing: string[] = []
      for (let i = 0; i < store.length; i += 1) {
        const name = store.key(i)
        if (name?.startsWith(prefix)) {
          removing.push(name)
        }
      }
      for (const name of removing) {
        store.removeItem(name)
      }
    },
  }
}
