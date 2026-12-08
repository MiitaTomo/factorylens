// ④見せる係（まとめ役）: 全体のデータを受け取り、KPI やグラフに渡す
// 画面1: ダッシュボード（/）

import { useAlerts } from '@/features/alerts/hooks/useAlerts'
import { useResolvedIds } from '@/features/alerts/hooks/useResolvedIds'
import { useEquipmentList } from '@/features/equipment/hooks/useEquipmentList'
import { useSensorRecords } from '@/features/equipment/hooks/useSensorRecords'
import { useState } from 'react'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { filterByPeriod } from '@/features/equipment/filterByPeriod'
import { applyResolved } from '@/features/alerts/applyResolved'
import { calcKpis } from '@/features/dashboard/calcKpis'
import { PeriodToggle } from '@/features/equipment/components/PeriodToggle'
import { KpiCard } from '@/features/dashboard/components/KpiCard'
import { formatNumber, formatPercent } from '@/utils/format'
import { groupByHour } from '@/features/dashboard/groupByHour'
import { ProductionTrendChart } from '@/features/dashboard/components/ProductionTrendChart'
import { groupByLine } from '@/features/dashboard/groupByLine'
import { countByStatus } from '@/features/dashboard/countByStatus'
import { LineProductionChart } from '@/features/dashboard/components/LineProductionChart'
import { StatusDonutChart } from '@/features/dashboard/components/StatusDonutChart'
import { latestAlerts } from '@/features/dashboard/latestAlerts'
import { RecentAlerts } from '@/features/dashboard/components/RecentAlerts'

// 部品は src/features/dashboard/components/ に、計算は src/features/dashboard/ に置く

export function DashboardPage() {
  const sensor = useSensorRecords()
  const equipment = useEquipmentList()
  const alerts = useAlerts()
  const resolved = useResolvedIds()
  const [period, setPeriod] = useState(24)

  if (equipment.isLoading || alerts.isLoading || sensor.isLoading)
    return <LoadingSpinner />
  if (equipment.error) return <p className="text-red-600">{equipment.error}</p>
  if (alerts.error) return <p className="text-red-600">{alerts.error}</p>
  if (sensor.error) return <p className="text-red-600">{sensor.error}</p>

  const records = filterByPeriod(sensor.data, period)
  const mergedAlerts = applyResolved(alerts.data, resolved.ids)
  const kpis = calcKpis(records, equipment.data, mergedAlerts)
  const hourly = groupByHour(records)
  const byLine = groupByLine(records, equipment.data)
  const byStatus = countByStatus(equipment.data)
  const recent = latestAlerts(mergedAlerts)

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">ダッシュボード</h1>
        <PeriodToggle value={period} onChange={setPeriod} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="生産数"
          value={formatNumber(kpis.produced)}
          sub={`目標比 ${formatPercent(kpis.achievementRate)}`}
        />

        <KpiCard
          label="稼働率"
          value={formatPercent(kpis.operatingRate)}
          sub={`${equipment.data.length}台中 ${kpis.runningCount}台稼働`}
        />

        <KpiCard label="不良率" value={formatPercent(kpis.defectRate)} />

        <KpiCard label="未対応アラート" value={`${kpis.unresolvedCount}件`} />
      </div>
      <div className="mt-4">
        <ProductionTrendChart data={hourly} />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineProductionChart data={byLine} />
        <StatusDonutChart data={byStatus} />
      </div>
      <div className="mt-4">
        <RecentAlerts alerts={recent} equipmentList={equipment.data} />
      </div>
    </div>
  )
}
