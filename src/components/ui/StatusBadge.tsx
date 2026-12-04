// ④見せる係: 設備の状態を色付きのバッジで表示する
import type { EquipmentStatus } from '@/types/domain'

type StatusBadgeProps = {
  status: EquipmentStatus
}

const STATUS_STYLE: Record<
  EquipmentStatus,
  { label: string; className: string }
> = {
  running: { label: '稼働中', className: 'bg-green-100 text-green-800' },
  idle: { label: '停止', className: 'bg-gray-100 text-gray-800' },
  error: { label: '異常', className: 'bg-red-100 text-red-800' },
  maintenance: { label: '保守中', className: 'bg-yellow-100 text-yellow-800' },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = STATUS_STYLE[status]

  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  )
}
