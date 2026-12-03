// 画面1: ダッシュボード（/）
// TODO:
//  - KPIカード×4: 本日の生産数（目標比 %）/ 稼働率 / 不良率 / 未対応アラート件数
//  - 折れ線グラフ: 時間別の生産数（実績と目標）
//  - 棒グラフ: ライン別の生産数
//  - ドーナツグラフ: 設備状態の内訳
//  - 最新アラート5件（クリックで /alerts へ）
//  - 期間切り替え: 今日 / 7日間
// 部品は src/features/dashboard/components/ に、集計ロジックは hooks/ に置く
export function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">ダッシュボード</h1>
    </div>
  )
}
