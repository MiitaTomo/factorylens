// 画面4: アラート（/alerts）
// TODO:
//  - テーブル表示（発生日時・設備名・重要度バッジ・メッセージ・状態）
//  - フィルタ: 重要度 / 未対応・対応済み
//  - 「対応済みにする」ボタンで状態を更新し、localStorage に保存
//  - ロジックはカスタムフック src/features/alerts/hooks/useAlerts.ts に切り出す
export function AlertsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">アラート</h1>
    </div>
  )
}
