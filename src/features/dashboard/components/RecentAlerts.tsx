// ④見せる係: 最新のアラートを一覧で表示し、アラート画面へのリンクを置く
import { Link } from 'react-router'
import type { Alert, Equipment } from '@/types/domain'
import { Card } from '@/components/ui/Card'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { formatDateTime } from '@/utils/format'

type RecentAlertsProps = {
  alerts: Alert[]
  equipmentList: Equipment[]
}

export function RecentAlerts({ alerts, equipmentList }: RecentAlertsProps) {
  return (
    <Card title="最新のアラート">
      {alerts.length === 0 && (
        <p className="py-8 text-center text-slate-500">アラートはありません</p>
      )}
      <ul className="divide-y divide-slate-200">
        {alerts.map((a) => {
          const equipment = equipmentList.find((eq) => eq.id === a.equipmentId)

          return (
            <li key={a.id} className="flex items-center gap-3 py-2 text-sm">
              <span className="text-slate-500">
                {formatDateTime(a.occurredAt)}
              </span>
              <SeverityBadge severity={a.severity} />
              <span className="w-32 truncate">
                {equipment?.name ?? a.equipmentId}
              </span>
              <span className="flex-1">{a.message}</span>
              <span
                className={
                  a.resolved ? 'text-slate-400' : 'font-medium text-red-600'
                }
              >
                {a.resolved ? '対応済み' : '未対応'}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="mt-2 text-right">
        <Link to="/alerts" className="text-sm text-blue-600 hover:underline">
          すべて見る→
        </Link>
      </div>
    </Card>
  )
}
