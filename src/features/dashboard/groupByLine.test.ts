import type { SensorRecord, Equipment } from '@/types/domain'
import { groupByLine } from './groupByLine'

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

function equipment(
  id: string,
  status: Equipment['status'],
  line: Equipment['line'],
): Equipment {
  return {
    id: id,
    name: 'AAA',
    type: 'プレス',
    line: line,
    status: status,
    lastMaintenanceAt: '2026-12-05T12:00:00Z',
  }
}

describe('groupByLine', () => {
  const records = [
    record('A-01', '2026-12-05T11:00:00Z', 100, 2),
    record('A-02', '2026-12-04T13:00:00Z', 140, 4),
    record('B-01', '2026-12-04T13:00:00Z', 140, 4),
  ]

  const equipments = [
    equipment('A-01', 'running', 'A'),
    equipment('A-02', 'running', 'A'),
    equipment('B-01', 'running', 'B'),
  ]

  it('ラインごとに合計される', () => {
    const result = groupByLine(records, equipments)
    const producedA = result.find((r) => r.line === 'Aライン')
    expect(producedA?.produced).toBe(240)
    const producedB = result.find((r) => r.line === 'Bライン')
    expect(producedB?.produced).toBe(140)
  })

  it('記録がないラインは 0 になる', () => {
    const result = groupByLine(records, equipments)
    const producedC = result.find((r) => r.line === 'Cライン')
    expect(producedC?.produced).toBe(0)
    expect(result).toHaveLength(3) 
  })
})
