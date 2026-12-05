// ④見せる係（まとめ役）: ②でデータを受け取り、③で計算し、④の部品に渡す
// 画面2: 設備一覧（/equipment）
// TODO:
//  - 設備カードの一覧（名前・ライン・状態バッジ・本日の生産数）
//  - フィルタ: 状態・ライン / 名前検索 / 並び替え（名前順・生産数順）
//  - フィルタ条件は useSearchParams で URL のクエリに持たせる（?status=error&line=A）
//  - カードをクリックすると /equipment/:id へ移動

import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { useEquipmentList } from '@/features/equipment/hooks/useEquipmentList'
import { useSensorRecords } from '@/features/equipment/hooks/useSensorRecords'
import { EquipmentCard } from '@/features/equipment/components/EquipmentCard'
import { useSearchParams } from 'react-router'
import { EquipmentFilters } from '@/features/equipment/components/EquipmentFilters'
import { Link } from 'react-router'
import {
  filterEquipment,
  type EquipmentFilter,
} from '@/features/equipment/filterEquipment'
import { calcTodayProduction } from '@/features/equipment/calcTodayProduction'
import { sortEquipment } from '@/features/equipment/sortEquipment'

// 部品は src/features/equipment/components/ に置く
export function EquipmentListPage() {
  const { data, isLoading, error } = useEquipmentList()
  const [searchParams, setSearchParams] = useSearchParams()
  const sensor = useSensorRecords()

  const filter: EquipmentFilter = {
    status: searchParams.get('status') ?? 'all',
    line: searchParams.get('line') ?? 'all',
    keyword: searchParams.get('q') ?? '',
    sort: searchParams.get('sort') ?? 'name',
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

  if (isLoading || sensor.isLoading) return <LoadingSpinner />
  if (error) return <p className="text-red-600">{error}</p>
  if (sensor.error) return <p className="text-red-600">{sensor.error}</p>

  const filtered = filterEquipment(data, filter)
  const todayProduction = calcTodayProduction(sensor.data)
  const sorted = sortEquipment(filtered, filter.sort, todayProduction)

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
        {sorted.map((eq) => (
          <li key={eq.id}>
            <Link
              to={`/equipment/${eq.id}`}
              className="block rounded-lg transition hover:ring-2 hover:ring-slate-300"
            >
              <EquipmentCard
                equipment={eq}
                todayProduced={todayProduction[eq.id] ?? 0}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
