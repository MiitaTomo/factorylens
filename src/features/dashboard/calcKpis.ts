// ③計算係: センサー記録・設備・アラートから、ダッシュボードの KPI を計算する
import type { Alert, Equipment, SensorRecord } from '@/types/domain'

export const TARGET_PER_HOUR = 120

export type Kpis = {
  produced: number
  achievementRate: number
  runningCount: number
  operatingRate: number
  defectRate: number
  unresolvedCount: number
}

export function calcKpis(
  records: SensorRecord[],
  equipmentList: Equipment[],
  alerts: Alert[],
): Kpis {
  let produced = 0
  let defects = 0
  records.forEach((r) => {
    produced += r.produced
    defects += r.defects
  })

  const target = records.length * TARGET_PER_HOUR
  const runningCount = equipmentList.filter(
    (eq) => eq.status === 'running',
  ).length
  const unresolvedCount = alerts.filter((a) => !a.resolved).length

  return {
    produced,
    achievementRate: target === 0 ? 0 : produced / target,
    runningCount,
    operatingRate:
      equipmentList.length === 0 ? 0 : runningCount / equipmentList.length,
    defectRate: produced === 0 ? 0 : defects / produced,
    unresolvedCount,
  }
}
