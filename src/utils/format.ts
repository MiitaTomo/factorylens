// 表示用のフォーマット関数を置く場所
// TODO 例:
//  - formatNumber(12345) → '12,345'（Intl.NumberFormat を使う）
//  - formatPercent(0.923) → '92.3%'
//  - formatDateTime('2026-12-03T09:00:00Z') → '12/03 18:00'
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ja-JP')
}
