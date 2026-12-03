import { useParams } from 'react-router'

// 画面3: 設備詳細（/equipment/:id）
// TODO:
//  - ヘッダー: 設備名・種別・ライン・状態・最終保守日
//  - 温度と振動の折れ線グラフ（しきい値を ReferenceLine で表示）
//  - 時間別の生産数・不良数の棒グラフ
//  - この設備のアラート履歴
//  - 期間切り替え: 24時間 / 7日間
//  - 存在しない id の場合は「設備が見つかりません」と表示
export function EquipmentDetailPage() {
  const { id } = useParams()

  return (
    <div>
      <h1 className="text-2xl font-bold">設備詳細</h1>
      <p className="text-slate-500">設備ID: {id}</p>
    </div>
  )
}
