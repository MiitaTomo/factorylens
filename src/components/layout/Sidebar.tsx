import { NavLink } from 'react-router'

const navItems = [
  { to: '/', label: 'ダッシュボード', end: true },
  { to: '/equipment', label: '設備一覧', end: false },
  { to: '/alerts', label: 'アラート', end: false },
]

export function Sidebar() {
  return (
    <aside className="w-56 shrink-0 bg-slate-900 p-4 text-slate-100">
      <p className="mb-6 text-lg font-bold">FactoryLens</p>
      <nav>
        <ul className="space-y-1">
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
