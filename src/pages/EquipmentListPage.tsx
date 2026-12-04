// 画面2: 設備一覧（/equipment）
// TODO:
//  - 設備カードの一覧（名前・ライン・状態バッジ・本日の生産数）
//  - フィルタ: 状態・ライン / 名前検索 / 並び替え（名前順・生産数順）
//  - フィルタ条件は useSearchParams で URL のクエリに持たせる（?status=error&line=A）
//  - カードをクリックすると /equipment/:id へ移動

import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { useEquipmentList } from '@/features/equipment/hooks/useEquipmentList'
import { EquipmentCard } from '@/features/equipment/components/EquipmentCard'
import { useSearchParams } from 'react-router'
import { EquipmentFilters } from '@/features/equipment/components/EquipmentFilters'
import {
  filterEquipment,
  type EquipmentFilter,
} from '@/features/equipment/filterEquipment'

// 部品は src/features/equipment/components/ に置く
export function EquipmentListPage() {
  const { data, isLoading, error } = useEquipmentList()
  const [searchParams, setSearchParams] = useSearchParams()

  const filter: EquipmentFilter = {
    status: searchParams.get('status') ?? 'all',
    line: searchParams.get('line') ?? 'all',
    keyword: searchParams.get('q') ?? '',
  }

  function handleChange(key: keyof EquipmentFilter, value: string) {
    const paramName = key === `keyword` ? `q` : key
    const next = new URLSearchParams(searchParams)
    if (value === 'all' || value === '') {
      next.delete(paramName)
    } else {
      next.set(paramName, value)
    }
    setSearchParams(next)
  }

  if (isLoading) return <LoadingSpinner />
  if (error) return <p className="text-red-600">{error}</p>

  const filtered = filterEquipment(data, filter)

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">設備一覧</h1>

      <EquipmentFilters filter={filter} onChange={handleChange} />

      <p className="mb-2 text-sm text-slate-500">
        {data.length}件中 {filtered.length}件
      </p>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-slate-500">
          条件に一致する設備がありません
        </p>
      )}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((eq) => (
          <li key={eq.id}>
            <EquipmentCard equipment={eq} />
          </li>
        ))}
      </ul>
    </div>
  )
}
