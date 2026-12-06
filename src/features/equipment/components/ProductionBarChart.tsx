// ④見せる係: 生産数・不良数の棒グラフ
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ChartPoint } from '@/features/equipment/toChartData'

type ProductionBarChartProps = {
  data: ChartPoint[]
}

export function ProductionBarChart({ data }: ProductionBarChartProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <h2 className="mb-2 font-bold">生産数・不良数</h2>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 12 }} minTickGap={40} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="produced" name="生産数" fill="#2563eb" />
          <Bar dataKey="defects" name="不良数" fill="#dc2626" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
