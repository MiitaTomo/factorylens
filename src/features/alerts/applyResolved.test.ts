import type { Alert } from '@/types/domain'
import { applyResolved } from './applyResolved'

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
describe('applyResolved', () => {
  const list = [
    alert('ALT-001', 'critical', false),
    alert('ALT-002', 'critical', true),
    alert('ALT-003', 'info', false),
  ]

  const resolvedIds = ['ALT-001']

  it('渡した id のアラートが対応済みになる', () => {
    const results = applyResolved(list, resolvedIds)
    const result = results.find((r) => r.id === 'ALT-001')
    expect(result?.resolved).toBe(true)
  })

  it('元の一覧は変わらない', () => {
    applyResolved(list, resolvedIds)
    const original = list.find((r) => r.id === 'ALT-001')
    expect(original?.resolved).toBe(false)
  })
})
