// ④見せる係: データ取得中に表示する、くるくる回るローディング表示

export function LoadingSpinner() {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 py-16 text-slate-500"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
      <span className="text-sm">読み込み中...</span>
    </div>
  )
}
