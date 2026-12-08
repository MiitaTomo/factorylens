// ③計算係: センサー記録を1時間ごとにまとめ、全設備の実績と目標を合計する（古い順）

import type { SensorRecord } from '@/types/domain'
import { formatDateTime } from '@/utils/format'
import { TARGET_PER_HOUR } from './calcKpis'

export type HourlyPoint = {
  time: string
  produced: number
  target: number
}

export function groupByHour(records: SensorRecord[]): HourlyPoint[] {
  const produced: Record<string, number> = {}
  const count: Record<string, number> = {}

  records.forEach((r) => {
    produced[r.timestamp] = (produced[r.timestamp] ?? 0) + r.produced
    count[r.timestamp] = (count[r.timestamp] ?? 0) + 1
  })

  return Object.keys(produced)
    .sort()
    .map((ts) => ({
      time: formatDateTime(ts),
      produced: produced[ts],
      target: count[ts] * TARGET_PER_HOUR,
    }))
}
