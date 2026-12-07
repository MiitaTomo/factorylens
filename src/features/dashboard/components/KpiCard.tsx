// ④見せる係: KPI を1つ表示するカード（名前・大きな数字・補足）
import { Card } from '@/components/ui/Card'

type KpiCardProps = {
  label: string
  value: string
  sub?: string
}

export function KpiCard({ label, value, sub }: KpiCardProps) {
  return (
    <Card>
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
      {sub && <div className="mt-1 text-sm text-slate-500">{sub}</div>}
    </Card>
  )
}
