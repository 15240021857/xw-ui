/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 根目录 .env 的天地图 tk，仅文档 / Playground 用 */
  readonly world_key?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
