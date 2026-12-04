import type { SensorRecord } from '@/types/domain'
import { calcTodayProduction } from './calcTodayProduction'

function record(
  equipmentId: string,
  timestamp: string,
  produced: number,
): SensorRecord {
  return {
    equipmentId,
    timestamp,
    produced,
    defects: 0,
    temperature: 60,
    vibration: 2,
  }
}

describe('calcTodayProduction', () => {
  const now = new Date(2026, 11, 4, 15, 0)

  it('今日の分だけを設備ごとに合計する', () => {
    const records = [
      record('A-01', new Date(2026, 11, 4, 9, 0).toISOString(), 100),
      record('A-01', new Date(2026, 11, 4, 10, 0).toISOString(), 120),
      record('A-01', new Date(2026, 11, 3, 23, 0).toISOString(), 999), // 昨日 → 数えない
      record('B-01', new Date(2026, 11, 4, 9, 0).toISOString(), 50),
    ]

    const result = calcTodayProduction(records, now)

    expect(result['A-01']).toBe(220)
    expect(result['B-01']).toBe(50)
  })

  it('今日のデータが1件もないとき、結果が空のオブジェクト {} になる', () => {
    const records = [
      record('A-01', new Date(2026, 11, 3, 9, 0).toISOString(), 100),
      record('A-01', new Date(2026, 11, 3, 10, 0).toISOString(), 120),
      record('A-01', new Date(2026, 11, 3, 23, 0).toISOString(), 999),
      record('B-01', new Date(2026, 11, 5, 9, 0).toISOString(), 50),
    ]

    const result = calcTodayProduction(records, now)

    expect(result).toEqual({})
  })
})
