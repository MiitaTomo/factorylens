// ③計算係: 対応済みにした id のアラートを、resolved: true にして返す（元の配列は変えない）
import type { Alert } from '@/types/domain'

export function applyResolved(alerts: Alert[], resolvedIds: string[]): Alert[] {
  return alerts.map((a) =>
    resolvedIds.includes(a.id) ? { ...a, resolved: true } : a,
  )
}
