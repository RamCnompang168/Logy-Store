import { Link, NavLink } from 'react-router-dom'
import RouteContent from './RouteContent'
import { useApp } from '../context/AppContext'
import { Button } from './ui'

export default function AdminLayout() {
  const { user, isAdmin, logout } = useApp()
  const nav = [
    ['/admin', 'Overview'],
    ['/admin/products', 'Products & stock'],
    ['/admin/categories', 'Categories'],
    ['/admin/reports', 'Reports'],
  ]
  if (isAdmin) nav.push(['/admin/orders', 'Orders'], ['/admin/users', 'Users'])
  return (
    <div className="workspace">
      <aside>
        <Link className="wordmark" to="/">
          logy<span>.</span>
        </Link>
        <p className="workspace-role">
          {isAdmin ? 'Admin' : 'Staff'} dashboard
        </p>
        <nav aria-label="Store management">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} end>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="workspace-user">
          <p>{user?.name}</p>
          <Link to="/">View storefront ↗</Link>
          <Button variant="secondary" onClick={logout}>
            Sign out
          </Button>
        </div>
      </aside>
      <RouteContent />
    </div>
  )
}
