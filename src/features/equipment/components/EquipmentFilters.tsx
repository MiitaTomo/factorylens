// ④見せる係: 絞り込みの選択欄と検索欄（選ばれたら親に onChange で知らせる）
import type { EquipmentFilter } from '../filterEquipment'

type EquipmentFiltersProps = {
  filter: EquipmentFilter
  onChange: (key: keyof EquipmentFilter, value: string) => void
}

export function EquipmentFilters({ filter, onChange }: EquipmentFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <select
        value={filter.status}
        onChange={(e) => onChange('status', e.target.value)}
        className="rounded border border-slate-300 bg-white px-2 py-1"
      >
        <option value="all">すべての状態</option>
        <option value="running">稼働中</option>
        <option value="idle">停止</option>
        <option value="error">異常</option>
        <option value="maintenance">保守中</option>
      </select>

      <select
        value={filter.line}
        onChange={(e) => onChange('line', e.target.value)}
        className="rounded border border-slate-300 bg-white px-2 py-1"
      >
        <option value="all">すべてのライン</option>
        <option value="A">Aライン</option>
        <option value="B">Bライン</option>
        <option value="C">Cライン</option>
      </select>

      <input
        type="search"
        placeholder="設備名で検索"
        value={filter.keyword}
        onChange={(e) => onChange('keyword', e.target.value)}
        className="rounded border border-slate-300 bg-white px-2 py-1"
      />

      <select
        value={filter.sort}
        onChange={(e) => onChange('sort', e.target.value)}
        className="rounded border border-slate-300 bg-white px-2 py-1"
      >
        <option value="name">名前順</option>
        <option value="produced">生産量順</option>
      </select>
    </div>
  )
}
