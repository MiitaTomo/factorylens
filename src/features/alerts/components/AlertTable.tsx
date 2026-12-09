// ④見せる係: アラートを表で表示する（日時・設備・重大度・内容・状態）
import type { Alert, Equipment } from '@/types/domain'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { formatDateTime } from '@/utils/format'

type AlertTableProps = {
  alerts: Alert[]
  equipmentList: Equipment[]
  onResolve: (id: string) => void
}

export function AlertTable({
  alerts,
  equipmentList,
  onResolve,
}: AlertTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead
          className="border-b border-slate-200 bg-slate-50 text-slate-500"
          whitespace-nowrap
        >
          <tr>
            <th className="px-4 py-2">発生日時</th>
            <th className="px-4 py-2">設備</th>
            <th className="px-4 py-2">重大度</th>
            <th className="px-4 py-2">内容</th>
            <th className="px-4 py-2">状態</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {alerts.map((a) => {
            const equipment = equipmentList.find(
              (eq) => eq.id === a.equipmentId,
            )

            return (
              <tr key={a.id}>
                <td className="px-4 py-2 whitespace-nowrap text-slate-500">
                  {formatDateTime(a.occurredAt)}
                </td>
                <td className="px-4 py-2">
                  {equipment?.name ?? a.equipmentId}
                </td>
                <td className="px-4 py-2">
                  <SeverityBadge severity={a.severity} />
                </td>
                <td className="px-4 py-2">{a.message}</td>
                <td className="px-4 py-2">
                  <span
                    className={
                      a.resolved ? 'text-slate-400' : 'font-medium text-red-600'
                    }
                  >
                    {a.resolved ? '対応済み' : '未対応'}
                  </span>
                  {!a.resolved && (
                    <button
                      type="button"
                      onClick={() => onResolve(a.id)}
                      className="ml-2 rounded border border-slate-300 px-2 py-0.5 text-xs whitespace-nowrap hover:bg-slate-100"
                    >
                      対応済みにする
                    </button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
