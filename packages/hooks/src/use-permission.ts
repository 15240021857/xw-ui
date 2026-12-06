import { computed, toValue, type MaybeRefOrGetter } from 'vue'

/**
 * 按钮级权限。codes 由业务从登录态 / v-auth 注入，组件库不发请求。
 * @param codes 当前用户拥有的权限码列表
 * @returns has / hasAll / hasAny
 */
export function usePermission(codes: MaybeRefOrGetter<Iterable<string>>) {
  const set = computed(() => new Set(toValue(codes)))

  /**
   * 是否拥有单个码，如 `device:edit`。
   * @param code 权限码
   */
  function has(code: string): boolean {
    return set.value.has(code)
  }

  /** 是否同时拥有全部码 */
  function hasAll(list: string[]): boolean {
    return list.every((code) => set.value.has(code))
  }

  /** 是否拥有其中任意一个 */
  function hasAny(list: string[]): boolean {
    return list.some((code) => set.value.has(code))
  }

  return { has, hasAll, hasAny }
}
