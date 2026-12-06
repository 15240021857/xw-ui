import { computed, ref } from 'vue'

/** 列表查询的分页参数 */
export interface TableQuery {
  page: number
  pageSize: number
}

/** useTable 入参 */
export interface UseTableOptions {
  /** 初始页码，默认 1 */
  page?: number
  /** 初始每页条数，默认 20 */
  pageSize?: number
}

/**
 * 后台列表分页状态，和 XwProTable 的 page / pageSize 双向绑定。
 * @param options 初始分页
 */
export function useTable(options: UseTableOptions = {}) {
  const page = ref(options.page ?? 1)
  const pageSize = ref(options.pageSize ?? 20)
  const total = ref(0)
  const loading = ref(false)

  /** 给接口用的分页快照 */
  const query = computed<TableQuery>(() => ({
    page: page.value,
    pageSize: pageSize.value,
  }))

  /** 改筛选条件后回到第一页 */
  function resetPage() {
    page.value = 1
  }

  return { page, pageSize, total, loading, query, resetPage }
}
