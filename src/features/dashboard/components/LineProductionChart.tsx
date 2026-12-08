// ④見せる係: ライン別の生産数の棒グラフ
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import type { LinePoint } from '../groupByLine'

type LineProductionChartProps = {
  data: LinePoint[]
}

export function LineProductionChart({ data }: LineProductionChartProps) {
  return (
    <Card title="ライン別の生産数">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray={'3 3'} />
          <XAxis dataKey={'line'} tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar
            dataKey="produced"
            name="生産数"
            fill="#2563eb"
            maxBarSize={60}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
