// ③計算係: 条件（重大度・対応状況）に合うアラートだけを選ぶ
import type { Alert } from '@/types/domain'

export type AlertFilter = {
  severity: string
  status: string
}

export function filterAlerts(list: Alert[], filter: AlertFilter): Alert[] {
  return list.filter((a) => {
    if (filter.severity !== 'all' && a.severity !== filter.severity)
      return false
    if (filter.status === 'unresolved' && a.resolved) return false
    if (filter.status === 'resolved' && !a.resolved) return false
    return true
  })
}
