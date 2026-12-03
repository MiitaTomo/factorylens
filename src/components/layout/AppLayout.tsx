import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

// 全ページ共通のレイアウト: 左にサイドバー、上にヘッダー、中央にページ本体
export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
