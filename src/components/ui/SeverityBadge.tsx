// ④見せる係: アラートの重大度を色付きのバッジで表示する
import type { AlertSeverity } from '@/types/domain'

type SeverityBadgeProps = {
  severity: AlertSeverity
}

const SEVERITY_STYLE: Record<
  AlertSeverity,
  { label: string; className: string }
> = {
  critical: { label: '重大', className: 'bg-red-100 text-red-800' },
  warning: { label: '警告', className: 'bg-amber-100 text-amber-800' },
  info: { label: '情報', className: 'bg-blue-100 text-blue-800' },
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const { label, className } = SEVERITY_STYLE[severity]

  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${className}`}
    >
      {label}
    </span>
  )
}
