/**
 * 设备或测点运行状态。
 * running 运行 / standby 待机 / fault 故障 / offline 离线 / alarm 告警
 */
export type XwStatusType = 'running' | 'standby' | 'fault' | 'offline' | 'alarm'

/** 状态点组件入参 */
export interface XwStatusDotProps {
  /** 运行状态，默认 offline */
  status?: XwStatusType
  /** 点右侧文案，不传则只显示圆点 */
  text?: string
}

/** 状态 → 中文标签，表格/树节点可直接用 */
export const XW_STATUS_LABEL: Record<XwStatusType, string> = {
  running: '运行',
  standby: '待机',
  fault: '故障',
  offline: '离线',
  alarm: '告警',
}
