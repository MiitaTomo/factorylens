// 画面2: 設備一覧（/equipment）
// TODO:
//  - 設備カードの一覧（名前・ライン・状態バッジ・本日の生産数）
//  - フィルタ: 状態・ライン / 名前検索 / 並び替え（名前順・生産数順）
//  - フィルタ条件は useSearchParams で URL のクエリに持たせる（?status=error&line=A）
//  - カードをクリックすると /equipment/:id へ移動
// 部品は src/features/equipment/components/ に置く
export function EquipmentListPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">設備一覧</h1>
    </div>
  )
}
