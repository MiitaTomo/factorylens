// ③計算係: 名前順・生産数順に設備を並び替える

import type { Equipment } from '@/types/domain'

export function sortEquipment(
  list: Equipment[],
  sort: string,
  todayProduction: Record<string, number>,
): Equipment[] {
  const copy = [...list]

  if (sort === 'produced') {
    return copy.sort(
      (a, b) => (todayProduction[b.id] ?? 0) - (todayProduction[a.id] ?? 0),
    )
  }

  return copy.sort((a, b) => a.name.localeCompare(b.name, 'ja'))
}
