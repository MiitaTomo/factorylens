import type { Equipment } from '@/types/domain'
import { formatDate } from '@/utils/format'
import { StatusBadge } from '@/components/ui/StatusBadge'

type EquipmentCardProps = {
  equipment: Equipment
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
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
    </div>
  )
}
