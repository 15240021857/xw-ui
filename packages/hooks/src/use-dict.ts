import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

/** 字典项，下拉的 label / value */
export interface DictItem {
  label: string
  value: string
}

/** 业务注入的字典拉取函数，组件不写死 URL */
export type DictGetter = (code: string) => Promise<DictItem[]>

const cache = new Map<string, Promise<DictItem[]>>()

/**
 * 清空字典内存缓存。单测或强制刷新全量时用。
 */
export function clearDictCache() {
  cache.clear()
}

/**
 * 按字典编码拉选项并缓存，同一 code 只打一次接口。
 * @param code 字典编码，如 `device_status`，可以是 ref 或 getter
 * @param getter 业务注入的请求函数
 */
export function useDict(code: MaybeRefOrGetter<string>, getter: DictGetter) {
  const options = ref<DictItem[]>([])
  const loading = ref(false)

  async function load() {
    const key = toValue(code)
    if (!key) {
      options.value = []
      return
    }
    loading.value = true
    try {
      if (!cache.has(key)) {
        cache.set(key, getter(key))
      }
      options.value = await cache.get(key)!
    } catch (err) {
      cache.delete(key)
      throw err
    } finally {
      loading.value = false
    }
  }

  /** 丢掉该 code 的缓存再拉一次 */
  async function refresh() {
    cache.delete(toValue(code))
    await load()
  }

  watch(() => toValue(code), load, { immediate: true })

  return { options, loading, refresh }
}
