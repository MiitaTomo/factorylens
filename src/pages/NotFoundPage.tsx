import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">ページが見つかりません</h1>
      <Link to="/" className="text-blue-600 underline">
        ダッシュボードへ戻る
      </Link>
    </div>
  )
}
