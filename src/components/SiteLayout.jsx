import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  ArrowUpRight,
  Heart,
  Menu,
  Moon,
  ShoppingBag,
  Sun,
  UserRound,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import RouteContent from './RouteContent'

export default function SiteLayout() {
  const { cart, logout, theme, setTheme, canManage, isAuthenticated } = useApp()
  const [open, setOpen] = useState(false)
  const links = [
    ['/', 'Home'],
    ['/catalog', 'Shop all'],
    ['/orders', 'Orders'],
  ]
  if (canManage) links.push(['/admin', 'Dashboard'])

  return (
    <div className="store">
      <header className="store-header">
        <div className="store-width header-inner">
          <Link to="/" aria-label="Logy Store home" className="wordmark">
            logy<span>.</span>
          </Link>
          <nav aria-label="Main navigation" className="desktop-links">
            {links.map(([to, label]) => (
              <NavLink key={to} end to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-link theme-toggle"
              aria-label="Switch color theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun /> : <Moon />}
            </button>
            <Link className="icon-link" aria-label="Wishlist" to="/wishlist">
              <Heart />
            </Link>
            <Link
              className="icon-link"
              aria-label={isAuthenticated ? 'My account' : 'Sign in'}
              to={isAuthenticated ? '/profile' : '/login'}
            >
              <UserRound />
            </Link>
            <Link
              className="bag-link"
              to="/cart"
              aria-label={`Cart, ${cart?.items_count || 0} items`}
            >
              <ShoppingBag />
              <span>{cart?.items_count || 0}</span>
            </Link>
            <button
              className="icon-link mobile-toggle"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            className="mobile-links"
            aria-label="Mobile navigation"
            onClick={() => setOpen(false)}
          >
            {links.map(([to, label]) => (
              <Link to={to} key={to}>
                {label}
              </Link>
            ))}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              Switch color theme
            </button>
            {isAuthenticated ? (
              <button onClick={logout}>Sign out</button>
            ) : (
              <Link to="/register">Create account</Link>
            )}
          </nav>
        )}
      </header>
      <RouteContent className="store-width store-main" />
      <footer className="store-footer">
        <div className="store-width footer-inner">
          <Link to="/" aria-label="Logy Store home" className="wordmark">
            logy<span>.</span>
          </Link>
          <nav aria-label="Footer navigation">
            <Link to="/catalog">Shop all</Link>
            <Link to="/orders">Orders</Link>
            {isAuthenticated ? (
              <button onClick={logout}>Sign out</button>
            ) : (
              <Link to="/register">Create account</Link>
            )}
            {canManage && (
              <Link to="/admin">
                Dashboard <ArrowUpRight size={14} />
              </Link>
            )}
          </nav>
        </div>
      </footer>
    </div>
  )
}
