// ③計算係: センサーの記録を、グラフで使う形（時刻の文字列＋数値）に変える
import type { SensorRecord } from '@/types/domain'
import { formatDateTime } from '@/utils/format'

export type ChartPoint = {
  time: string
  temperature: number
  vibration: number
  produced: number
  defects: number
}

export function toChartData(records: SensorRecord[]): ChartPoint[] {
  return records.map((r) => ({
    time: formatDateTime(r.timestamp),
    temperature: r.temperature,
    vibration: r.vibration,
    produced: r.produced,
    defects: r.defects,
  }))
}
