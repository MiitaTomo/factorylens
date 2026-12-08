// ④見せる係（まとめ役）: URL の id で設備とセンサーデータを受け取り、詳細を表示する
import { Link, useParams } from 'react-router'
import { useEquipment } from '@/features/equipment/hooks/useEquipment'
import { useSensorRecords } from '@/features/equipment/hooks/useSensorRecords'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { formatDate } from '@/utils/format'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { toChartData } from '@/features/equipment/toChartData'
import { SensorLineChart } from '@/features/equipment/components/SensorLineChart'
import { TEMPERATURE_THRESHOLD, VIBRATION_THRESHOLD } from '@/mocks/generators'
import { useState } from 'react'
import { filterByPeriod } from '@/features/equipment/filterByPeriod'
import { ProductionBarChart } from '@/features/equipment/components/ProductionBarChart'
import { PeriodToggle } from '@/features/equipment/components/PeriodToggle'
import { useAlerts } from '@/features/alerts/hooks/useAlerts'
import { AlertHistory } from '@/features/alerts/components/AlertHistory'
import { useResolvedIds } from '@/features/alerts/hooks/useResolvedIds'
import { applyResolved } from '@/features/alerts/applyResolved'

// 画面3: 設備詳細（/equipment/:id）
// TODO:
//  - ヘッダー: 設備名・種別・ライン・状態・最終保守日
//  - 温度と振動の折れ線グラフ（しきい値を ReferenceLine で表示）
//  - 時間別の生産数・不良数の棒グラフ
//  - この設備のアラート履歴
//  - 期間切り替え: 24時間 / 7日間
//  - 存在しない id の場合は「設備が見つかりません」と表示

export function EquipmentDetailPage() {
  const id = useParams().id ?? ''
  const equipment = useEquipment(id)
  const sensor = useSensorRecords(id)
  const alerts = useAlerts(id)
  const [period, setPeriod] = useState(24)
  const resolved = useResolvedIds()

  if (equipment.isLoading || sensor.isLoading || alerts.isLoading)
    return <LoadingSpinner />
  if (equipment.error) return <p className="text-red-600">{equipment.error}</p>
  if (sensor.error) return <p className="text-red-600">{sensor.error}</p>
  if (alerts.error) return <p className="text-red-600">{alerts.error}</p>

  if (!equipment.data)
    return (
      <div>
        <p>設備が見つかりません</p>
        <Link to="/equipment" className="text-sm text-blue-600 hover:underline">
          ← 設備一覧へ戻る
        </Link>
      </div>
    )
  const eq = equipment.data
  const chartData = toChartData(filterByPeriod(sensor.data, period))
  const mergedAlerts = applyResolved(alerts.data, resolved.ids)

  return (
    <div>
      <Link to="/equipment" className="text-sm text-blue-600 hover:underline">
        ← 設備一覧へ戻る
      </Link>
      <div>
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">{eq.name}</div>
          <StatusBadge status={eq.status} />
        </div>
        <div className="text-sm text-slate-500">
          {eq.type}・{eq.line}ライン
        </div>
        <div className="text-sm text-slate-500">
          最終保守: {formatDate(eq.lastMaintenanceAt)}
        </div>
        <div className="mt-4">
          <PeriodToggle value={period} onChange={setPeriod} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SensorLineChart
          title="温度（℃）"
          data={chartData}
          dataKey="temperature"
          threshold={TEMPERATURE_THRESHOLD}
        />
        <SensorLineChart
          title="振動（mm/s）"
          data={chartData}
          dataKey="vibration"
          threshold={VIBRATION_THRESHOLD}
        />
      </div>
      <div className="mt-4">
        <ProductionBarChart data={chartData} />
      </div>
      <div className="mt-4">
        <AlertHistory alerts={mergedAlerts} />
      </div>
    </div>
  )
}
