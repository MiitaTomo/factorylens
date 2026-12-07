import type { Equipment, SensorRecord, Alert } from '@/types/domain'
import { calcKpis } from './calcKpis'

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

function alert(
  id: string,
  severity: Alert['severity'],
  resolved: boolean,
): Alert {
  return {
    id,
    equipmentId: 'A-01',
    severity,
    message: 'テスト',
    occurredAt: '2026-12-05T12:00:00Z',
    resolved,
  }
}

function equipment(id: string, status: Equipment['status']): Equipment {
  return {
    id: id,
    name: 'AAA',
    type: 'プレス',
    line: 'A',
    status: status,
    lastMaintenanceAt: '2026-12-05T12:00:00Z',
  }
}
describe('calcKips', () => {
  const records = [
    record('A-01', '2026-12-05T11:00:00Z', 100, 2),
    record('A-01', '2026-12-04T13:00:00Z', 140, 4),
  ]

  const equipments = [
    equipment('A-01', 'running'),
    equipment('A-02', 'running'),
    equipment('A-03', 'running'),
    equipment('A-04', 'error'),
  ]

  const alerts = [
    alert('A-01', 'critical', false),
    alert('A-02', 'critical', true),
    alert('A-03', 'critical', false),
  ]

  it('各値のテスト', () => {
    const result = calcKpis(records, equipments, alerts)

    expect(result.produced).toBe(240)
    expect(result.achievementRate).toBe(1)
    expect(result.runningCount).toBe(3)
    expect(result.operatingRate).toBe(0.75)
    expect(result.defectRate).toBeCloseTo(0.025)
    expect(result.unresolvedCount).toBe(2)
  })

  it('データが空の時のテスト', () => {
    const result = calcKpis([], [], [])

    expect(result.produced).toBe(0)
    expect(result.achievementRate).toBe(0)
    expect(result.runningCount).toBe(0)
    expect(result.operatingRate).toBe(0)
    expect(result.defectRate).toBe(0)
    expect(result.unresolvedCount).toBe(0)
  })
})
