// ④見せる係: ページを移動するメニュー（スマホ: 上に横並び / PC: 左に縦並び）
import { NavLink } from 'react-router'

const navItems = [
  { to: '/', label: 'ダッシュボード', end: true },
  { to: '/equipment', label: '設備一覧', end: false },
  { to: '/alerts', label: 'アラート', end: false },
]

export function Sidebar() {
  return (
    <aside className="w-full shrink-0 bg-slate-900 p-4 text-slate-100 md:w-56">
      <p className="mb-3 text-lg font-bold md:mb-6">FactoryLens</p>
      <nav>
        <ul className="flex gap-1 md:block md:space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block rounded px-3 py-2 text-sm ${
                    isActive
                      ? 'bg-slate-700 font-semibold'
                      : 'hover:bg-slate-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
