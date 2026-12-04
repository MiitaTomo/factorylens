// ③計算係: 数字や日付を、表示しやすい形に整える
// TODO 例:
//  - formatNumber(12345) → '12,345'（Intl.NumberFormat を使う）
//  - formatPercent(0.923) → '92.3%'
//  - formatDateTime('2026-12-03T09:00:00Z') → '12/03 18:00'
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ja-JP')
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('ja-JP').format(value)
}
