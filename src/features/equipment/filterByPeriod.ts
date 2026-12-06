// ③計算係: 直近○時間のセンサー記録だけを残す
import type { SensorRecord } from '@/types/domain'

export function filterByPeriod(
  records: SensorRecord[],
  hours: number,
  now: Date = new Date(),
): SensorRecord[] {
  const from = now.getTime() - hours * 60 * 60 * 1000
  return records.filter((r) => new Date(r.timestamp).getTime() >= from)
}
