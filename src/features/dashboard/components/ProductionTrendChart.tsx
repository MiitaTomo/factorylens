// ④見せる係: 時間別の生産数（実績と目標）の折れ線グラフ
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import type { HourlyPoint } from '@/features/dashboard/groupByHour'

type ProductionTrendChartProps = {
  data: HourlyPoint[]
}

export function ProductionTrendChart({ data }: ProductionTrendChartProps) {
  return (
    <Card title="時間別の生産数">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 12 }} minTickGap={40} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line dataKey="produced" name="実績" stroke="#2563eb" dot={false} />
          <Line
            dataKey="target"
            name="目標"
            stroke="#94a3b8"
            strokeDasharray="4 4"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
