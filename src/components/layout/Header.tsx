// ④見せる係: 画面上部に工場名と最終更新時刻を表示する
import { lastUpdatedAt } from '@/api/client'
import { formatTime } from '@/utils/format'

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-6">
      <p className="text-sm text-slate-600">第1工場</p>
      <p className="text-xs text-slate-500">
        最終更新 {formatTime(lastUpdatedAt)}
      </p>
    </header>
  )
}
