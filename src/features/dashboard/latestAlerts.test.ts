import type { Alert } from '@/types/domain'
import { latestAlerts } from './latestAlerts'

function alert(
  id: string,
  severity: Alert['severity'],
  resolved: boolean,
  occurredAt: string,
): Alert {
  return {
    id,
    equipmentId: 'A-01',
    severity,
    message: 'テスト',
    occurredAt,
    resolved,
  }
}

describe('latestAlerts', () => {
  const alerts = [
    alert('ALT-001', 'critical', false, '2026-12-05T10:00:00Z'),
    alert('ALT-002', 'critical', true, '2026-12-05T15:00:00Z'),
    alert('ALT-003', 'info', false, '2026-12-05T08:00:00Z'),
    alert('ALT-004', 'critical', false, '2026-12-05T12:00:00Z'),
    alert('ALT-005', 'critical', true, '2026-12-05T09:00:00Z'),
    alert('ALT-006', 'info', false, '2026-12-05T13:00:00Z'),
  ]

  it('新しい順に5件取り出す', () => {
    const result = latestAlerts(alerts, 5)
    expect(result).toHaveLength(5)
    expect(result[0].id).toBe('ALT-002')
    expect(result.find((r) => r.id === 'ALT-003')).toBeUndefined()
  })

  it('元の一覧は変わらない', () => {
    latestAlerts(alerts, 5)
    expect(alerts[0].id).toBe('ALT-001')
  })
})
