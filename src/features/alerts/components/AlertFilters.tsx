// ④見せる係: 重大度と対応状況の選択欄（選ばれたら親に onChange で知らせる）
import type { AlertFilter } from '@/features/alerts/filterAlerts'

type AlertFiltersProps = {
  filter: AlertFilter
  onChange: (key: keyof AlertFilter, value: string) => void
}

export function AlertFilters({ filter, onChange }: AlertFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <select
        value={filter.severity}
        onChange={(e) => onChange('severity', e.target.value)}
        className="rounded border border-slate-300 bg-white px-2 py-1"
      >
        <option value="all">すべての重大度</option>
        <option value="critical">重大</option>
        <option value="warning">警告</option>
        <option value="info">情報</option>
      </select>

      <select
        value={filter.status}
        onChange={(e) => onChange('status', e.target.value)}
        className="rounded border border-slate-300 bg-white px-2 py-1"
      >
        <option value="all">すべての状態</option>
        <option value="unresolved">未対応</option>
        <option value="resolved">対応済み</option>
      </select>
    </div>
  )
}
