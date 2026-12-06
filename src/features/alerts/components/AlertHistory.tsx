// ④見せる係: アラートの一覧（日時・重大度・内容・対応状況）
import type { Alert } from '@/types/domain'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { formatDateTime } from '@/utils/format'

type AlertHistoryProps = {
  alerts: Alert[]
}

export function AlertHistory({ alerts }: AlertHistoryProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <h2 className="mb-2 font-bold">アラート履歴</h2>
      {alerts.length === 0 && (
        <p className="py-8 text-center text-slate-500">アラートはありません</p>
      )}

      <ul className="divide-y divide-slate-200">
        {alerts.map((a) => (
          <li key={a.id} className="flex items-center gap-3 py-2 text-sm">
            <span className="text-slate-500">
              {formatDateTime(a.occurredAt)}
            </span>
            <SeverityBadge severity={a.severity} />
            <span className="flex-1">{a.message}</span>
            <span
              className={
                a.resolved ? 'text-slate-400' : 'font-medium text-red-600'
              }
            >
              {a.resolved ? '対応済み' : '未対応'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
