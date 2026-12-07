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

export function AlertsPage() {
  const alerts = useAlerts()
  const equipment = useEquipmentList()

  if (equipment.isLoading || alerts.isLoading) return <LoadingSpinner />
  if (equipment.error) return <p className="text-red-600">{equipment.error}</p>
  if (alerts.error) return <p className="text-red-600">{alerts.error}</p>

  return (
    <div>
      <h1 className="text-2xl font-bold">アラート</h1>
      <div className="mt-4">
        <AlertTable alerts={alerts.data} equipmentList={equipment.data} />
      </div>
    </div>
  )
}
