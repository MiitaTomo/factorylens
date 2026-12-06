import type { SensorRecord } from '@/types/domain'
import { filterByPeriod } from './filterByPeriod'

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

describe('filterByPeriod', () => {
  const records = [
    record('A-01', '2026-12-05T11:00:00Z', 100),
    record('A-01', '2026-12-04T13:00:00Z', 120),
    record('A-01', '2026-12-04T06:00:00Z', 999),
  ]
  const now = new Date('2026-12-05T12:00:00Z')
  it('hours = 24 なら2件', () => {
    expect(filterByPeriod(records, 24, now)).toHaveLength(2)
  })

  it('hours = 168 なら3件', () => {
    expect(filterByPeriod(records, 168, now)).toHaveLength(3)
  })
})
