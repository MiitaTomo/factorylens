// ③計算係: 条件（状態・ライン・名前）に合う設備だけを選ぶ
import type { Equipment } from '@/types/domain'

export type EquipmentFilter = {
  status: string
  line: string
  keyword: string
  sort: string
}

export function filterEquipment(
  list: Equipment[],
  filter: EquipmentFilter,
): Equipment[] {
  return list.filter((eq) => {
    if (filter.status !== 'all' && eq.status !== filter.status) return false
    if (filter.line !== 'all' && eq.line !== filter.line) return false
    if (filter.keyword !== '' && !eq.name.includes(filter.keyword)) return false
    return true
  })
}
