import type { PlayerMode, PlayerProtocol, PlayerStatus } from '@xw-ui/hooks'

export type { PlayerMode, PlayerProtocol, PlayerStatus }

/** 播放器入参。地址 / 信令由业务注入，不封装插件 */
export interface XwPlayerProps {
  mode?: PlayerMode
  protocol?: PlayerProtocol
  url?: string
  /** WebRTC：业务完成信令后把流交给播放器 */
  connect?: () => Promise<MediaStream>
  muted?: boolean
  autoplay?: boolean
}

export interface XwPlayerEmits {
  (e: 'status-change', status: PlayerStatus): void
  (e: 'error', message: string): void
}
