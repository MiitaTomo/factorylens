// ③計算係: アラートを新しい順に並べ、先頭から指定した件数だけ返す（元の配列は変えない）
import type { Alert } from '@/types/domain'

export function latestAlerts(alerts: Alert[], count = 5): Alert[] {
  return [...alerts]
    .sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime(),
    )
    .slice(0, count)
}
