import type { Alert } from '@/types/domain'
import { filterAlerts } from './filterAlerts'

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

describe('filterAlerts', () => {
  const list = [
    alert('ALT-001', 'critical', false),
    alert('ALT-002', 'critical', true),
    alert('ALT-003', 'info', false),
  ]

  it('どちらも all なら全件', () => {
    const result = filterAlerts(list, {
      severity: 'all',
      status: 'all',
    })
    expect(result).toHaveLength(3)
  })

  it('critical だけ', () => {
    const result = filterAlerts(list, {
      severity: 'critical',
      status: 'all',
    })
    expect(result).toHaveLength(2)
  })

  it('未対応 だけ', () => {
    const result = filterAlerts(list, {
      severity: 'all',
      status: 'unresolved',
    })
    expect(result).toHaveLength(2)
  })

  it('critical かつ 対応済み', () => {
    const result = filterAlerts(list, {
      severity: 'critical',
      status: 'resolved',
    })
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('ALT-002') 
  })
})
