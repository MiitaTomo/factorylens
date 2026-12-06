// ④見せる係: センサー値の折れ線グラフ1枚（しきい値の線つき）
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ChartPoint } from '@/features/equipment/toChartData'

type SensorLineChartProps = {
  title: string
  data: ChartPoint[]
  dataKey: 'temperature' | 'vibration'
  threshold: number
}

export function SensorLineChart({
  title,
  data,
  dataKey,
  threshold,
}: SensorLineChartProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <h2 className="mb-2 font-bold">{title}</h2>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 12 }} minTickGap={40} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Line dataKey={dataKey} stroke="#2563eb" dot={false} />
          <ReferenceLine y={threshold} stroke="#dc2626" strokeDasharray="4 4" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
