// ④見せる係: 設備1台分のカード
import type { Equipment } from '@/types/domain'
import { formatDate, formatNumber } from '@/utils/format'
import { StatusBadge } from '@/components/ui/StatusBadge'

type EquipmentCardProps = {
  equipment: Equipment
  todayProduced: number
}

export function EquipmentCard({
  equipment,
  todayProduced,
}: EquipmentCardProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="font-bold">{equipment.name}</div>
        <StatusBadge status={equipment.status} />
      </div>
      <div className="text-sm text-slate-500">
        {equipment.type}・{equipment.line}ライン
      </div>
      <div className="text-sm text-slate-500">
        最終保守: {formatDate(equipment.lastMaintenanceAt)}
      </div>
      <div className="text-sm text-slate-500">
        本日の生産数: {formatNumber(todayProduced)}
      </div>
    </div>
  )
}
