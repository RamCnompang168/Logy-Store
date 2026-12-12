import { Navigate, Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function AdminRoute({ adminOnly = false }) {
  const { ready, isAuthenticated, isAdmin, canManage } = useApp()
  if (!ready) return <p role="status">Loading dashboard…</p>
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!canManage) return <Navigate to="/" replace />
  if (adminOnly && !isAdmin) return <Navigate to="/admin" replace />
  return <Outlet />
}
