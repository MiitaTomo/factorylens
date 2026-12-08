// ③計算係: 設備を状態ごとに数える（稼働中・停止・保守中・異常の順）

import type { Equipment, EquipmentStatus } from '@/types/domain'

const STATUSES: EquipmentStatus[] = ['running', 'idle', 'maintenance', 'error']

export type StatusCount = {
  status: EquipmentStatus
  count: number
}

export function countByStatus(equipmentList: Equipment[]): StatusCount[] {
  return STATUSES.map((status) => ({
    status,
    count: equipmentList.filter((eq) => eq.status === status).length,
  }))
}
