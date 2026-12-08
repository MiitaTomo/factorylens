// ④見せる係: 存在しない URL にアクセスしたときのページ
import { Link } from 'react-router'
import { Card } from '@/components/ui/Card'

export function NotFoundPage() {
  return (
    <Card>
      <div className="py-12 text-center">
        <p className="text-5xl font-bold text-slate-300">404</p>
        <h1 className="mt-4 text-2xl font-bold">ページが見つかりません</h1>
        <p className="mt-2 text-sm text-slate-500">
          URL が間違っているか、ページが移動した可能性があります。
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          ダッシュボードへ戻る
        </Link>
      </div>
    </Card>
  )
}
