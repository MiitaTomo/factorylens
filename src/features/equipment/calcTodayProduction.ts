// ③計算係: センサー記録から、設備ごとの今日の生産数を合計する
import type { SensorRecord } from '@/types/domain'

export function calcTodayProduction(
  records: SensorRecord[],
  now: Date = new Date(),
): Record<string, number> {
  const result: Record<string, number> = {}
  const today = now.toDateString()

  records.forEach((r) => {
    if (new Date(r.timestamp).toDateString() !== today) return
    result[r.equipmentId] = (result[r.equipmentId] ?? 0) + r.produced
  })

  return result
}
