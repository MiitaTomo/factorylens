// ④見せる係（まとめ役）: アラートと設備一覧を受け取り、表に渡す
// 画面4: アラート（/alerts）
// TODO:
//  - テーブル表示（発生日時・設備名・重要度バッジ・メッセージ・状態）
//  - フィルタ: 重要度 / 未対応・対応済み
//  - 「対応済みにする」ボタンで状態を更新し、localStorage に保存
//  - ロジックはカスタムフック src/features/alerts/hooks/useAlerts.ts に切り出す
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { useAlerts } from '@/features/alerts/hooks/useAlerts'
import { useEquipmentList } from '@/features/equipment/hooks/useEquipmentList'
import { AlertTable } from '@/features/alerts/components/AlertTable'
import { useSearchParams } from 'react-router'
import { filterAlerts } from '@/features/alerts/filterAlerts'
import type { AlertFilter } from '@/features/alerts/filterAlerts'
import { AlertFilters } from '@/features/alerts/components/AlertFilters'
import { useResolvedIds } from '@/features/alerts/hooks/useResolvedIds'
import { applyResolved } from '@/features/alerts/applyResolved'

export function AlertsPage() {
  const alerts = useAlerts()
  const equipment = useEquipmentList()
  const [searchParams, setSearchParams] = useSearchParams()
  const resolved = useResolvedIds()

  if (equipment.isLoading || alerts.isLoading) return <LoadingSpinner />
  if (equipment.error) return <p className="text-red-600">{equipment.error}</p>
  if (alerts.error) return <p className="text-red-600">{alerts.error}</p>

  const filter: AlertFilter = {
    severity: searchParams.get('severity') ?? 'all',
    status: searchParams.get('status') ?? 'all',
  }

  const merged = applyResolved(alerts.data, resolved.ids)
  const filtered = filterAlerts(merged, filter)

  function handleChange(key: keyof AlertFilter, value: string) {
    const next = new URLSearchParams(searchParams)
    if (value === 'all' || value === '') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">アラート</h1>

      <div className="mt-4">
        <AlertFilters filter={filter} onChange={handleChange} />
      </div>

      <p className="mb-2 text-sm text-slate-500">
        {alerts.data.length}件中 {filtered.length}件
      </p>
      {filtered.length === 0 && (
        <p className="py-8 text-center text-slate-500">アラートがありません</p>
      )}

      <div className="mt-4">
        <AlertTable
          alerts={filtered}
          equipmentList={equipment.data}
          onResolve={resolved.markResolved}
        />
      </div>
    </div>
  )
}
