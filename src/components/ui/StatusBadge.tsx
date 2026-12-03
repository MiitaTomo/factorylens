import type { EquipmentStatus } from '@/types/domain'

type StatusBadgeProps = {
  status: EquipmentStatus
}

// TODO: 状態ごとに色と日本語ラベルを切り替える
//   running → 稼働中（緑） / idle → 停止（灰） / error → 異常（赤） / maintenance → 保守中（黄）
//   ヒント: Record<EquipmentStatus, { label: string; className: string }> で対応表を作る
export function StatusBadge({ status }: StatusBadgeProps) {
  return <span>{status}</span>
}
