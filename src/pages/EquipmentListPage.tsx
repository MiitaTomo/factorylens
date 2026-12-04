// 画面2: 設備一覧（/equipment）
// TODO:
//  - 設備カードの一覧（名前・ライン・状態バッジ・本日の生産数）
//  - フィルタ: 状態・ライン / 名前検索 / 並び替え（名前順・生産数順）
//  - フィルタ条件は useSearchParams で URL のクエリに持たせる（?status=error&line=A）
//  - カードをクリックすると /equipment/:id へ移動

import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { useEquipmentList } from '@/features/equipment/hooks/useEquipmentList'
import { EquipmentCard } from '@/features/equipment/components/EquipmentCard'

// 部品は src/features/equipment/components/ に置く
export function EquipmentListPage() {
  const { data, isLoading, error } = useEquipmentList()

  if (isLoading) return <LoadingSpinner />
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">設備一覧</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((eq) => (
          <li key={eq.id}>
            <EquipmentCard equipment={eq} />
          </li>
        ))}
      </ul>
    </div>
  )
}
