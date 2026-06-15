import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, NavLinkButton } from './ui'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/catalog', label: 'Catalog' },
  { to: '/orders', label: 'Orders' },
  { to: '/wishlist', label: 'Wishlist' },
]

export default function SiteLayout() {
  const { cart, logout, theme, setTheme, isAdmin, isAuthenticated } = useApp()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const itemsCount = cart?.items_count || 0

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-amber-300 text-lg font-black text-slate-950 shadow-lg shadow-cyan-500/20">
              L
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Logy Store</p>
              <p className="text-xs text-slate-400">Modern commerce for stylish customers</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLinkButton to="/admin" className="bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20">
                Admin
              </NavLinkButton>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden rounded-full px-4 py-2 text-sm text-slate-200 sm:inline-flex" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </Button>
            {isAuthenticated ? (
              <>
                <NavLinkButton to="/cart" className="relative bg-white/5 text-white hover:bg-white/10">
                  Cart
                  <span className="ml-2 rounded-full bg-cyan-500 px-2 py-0.5 text-xs font-black text-slate-950">
                    {itemsCount}
                  </span>
                </NavLinkButton>
                <Button variant="secondary" className="hidden sm:inline-flex" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <NavLinkButton to="/login" className="hidden text-slate-300 hover:text-white sm:inline-flex">
                  Login
                </NavLinkButton>
                <NavLinkButton to="/register" className="bg-white text-slate-950 hover:bg-cyan-100">
                  Register
                </NavLinkButton>
              </>
            )}
            <Button variant="ghost" className="lg:hidden" onClick={() => setOpen((value) => !value)}>
              Menu
            </Button>
          </div>
        </div>

        {open && (
          <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Button variant="secondary" className="justify-start" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                Toggle {theme === 'dark' ? 'Light' : 'Dark'} Mode
              </Button>
              {isAuthenticated ? (
                <Button variant="secondary" className="justify-start" onClick={logout}>
                  Logout
                </Button>
              ) : (
                <div className="flex gap-2">
                  <NavLinkButton to="/login">Login</NavLinkButton>
                  <NavLinkButton to="/register">Register</NavLinkButton>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {location.pathname === '/' ? <div className="absolute right-0 top-16 -z-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" /> : null}
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div>
            <h3 className="text-lg font-black text-white">Logy Store</h3>
            <p className="mt-2 text-sm text-slate-400">
              A polished full-stack e-commerce experience powered by React, Laravel 12, and Sanctum.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Pages</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
              <Link to="/catalog">Catalog</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/orders">Orders</Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Account</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
              <Link to="/profile">Profile</Link>
              <Link to="/wishlist">Wishlist</Link>
              {isAdmin && <Link to="/admin">Admin</Link>}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
