import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button } from './ui'

const adminNav = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/users', label: 'Users' },
]

export default function AdminLayout() {
  const { user, logout, theme, setTheme } = useApp()

  return (
    <div className="min-h-[calc(100vh-2rem)] rounded-[2rem] border border-white/10 bg-slate-950/80 text-slate-100 shadow-2xl shadow-cyan-950/30">
      <div className="flex flex-col lg:flex-row">
        <aside className="border-b border-white/10 p-6 lg:min-h-[calc(100vh-2rem)] lg:w-72 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Admin</p>
              <h1 className="mt-1 text-xl font-black">Logy Store</h1>
            </div>
            <Button variant="ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </Button>
          </div>
          <div className="mt-6 space-y-2">
            {adminNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Signed in as</p>
            <p className="mt-2 font-semibold">{user?.name}</p>
            <p className="text-sm text-slate-400">{user?.email}</p>
            <Button variant="secondary" className="mt-4 w-full justify-center" onClick={logout}>
              Logout
            </Button>
          </div>
        </aside>

        <section className="flex-1 p-6 lg:p-8">
          <Outlet />
        </section>
      </div>
    </div>
  )
}
