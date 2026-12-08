import type { SensorRecord } from '@/types/domain'
import { groupByHour } from './groupByHour'

function record(
  equipmentId: string,
  timestamp: string,
  produced: number,
  defects: number,
): SensorRecord {
  return {
    equipmentId,
    timestamp,
    produced,
    defects,
    temperature: 60,
    vibration: 2,
  }
}

describe('groupByHour', () => {
  const records = [
    record('A-01', '2026-12-05T10:00:00Z', 100, 2),
    record('A-01', '2026-12-05T09:00:00Z', 120, 4),
    record('A-02', '2026-12-05T10:00:00Z', 110, 4),
  ]

  it('時刻ごとにまとまる', () => {
    const result = groupByHour(records)
    expect(result).toHaveLength(2)
  })

  it('古い順に並び、合計と目標が正しい', () => {
    const result = groupByHour(records)

    expect(result[0].produced).toBe(120)
    expect(result[0].target).toBe(120)

    expect(result[1].produced).toBe(210)
    expect(result[1].target).toBe(240)
  })
})
