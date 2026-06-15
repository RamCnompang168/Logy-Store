import { Navigate, Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function AdminRoute() {
  const { ready, isAuthenticated, isAdmin } = useApp()

  if (!ready) {
    return <LoadingState label="Loading admin tools..." />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

function LoadingState({ label }) {
  return (
    <div className="grid min-h-screen place-items-center">
      <div className="rounded-2xl border border-white/10 bg-white/10 px-6 py-4 text-sm backdrop-blur">{label}</div>
    </div>
  )
}
