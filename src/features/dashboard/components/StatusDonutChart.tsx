// ④見せる係: 設備状態の内訳をドーナツグラフで表示する
import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Card } from '@/components/ui/Card'
import type { EquipmentStatus } from '@/types/domain'
import type { StatusCount } from '../countByStatus'

const STATUS_CHART: Record<EquipmentStatus, { label: string; color: string }> =
  {
    running: { label: '稼働中', color: '#16a34a' },
    idle: { label: '停止', color: '#94a3b8' },
    maintenance: { label: '保守中', color: '#eab308' },
    error: { label: '異常', color: '#dc2626' },
  }

type StatusDonutProps = {
  data: StatusCount[]
}

export function StatusDonutChart({ data }: StatusDonutProps) {
  const chartData = data.map((d) => ({
    label: STATUS_CHART[d.status].label,
    fill: STATUS_CHART[d.status].color,
    count: d.count,
  }))

  return (
    <Card title="設備の状態">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="label"
            innerRadius={60}
            outerRadius={90}
          />
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
