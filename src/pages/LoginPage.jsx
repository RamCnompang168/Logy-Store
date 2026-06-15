import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, Panel, TextField } from '../components/ui'

export default function LoginPage() {
  const { login, isAuthenticated } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'admin@logystore.test', password: 'password', device_name: 'web' })
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      await login(form)
      navigate('/')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">Welcome back</p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">Sign in to manage your cart, wishlist, and orders.</h1>
        <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Use the seeded admin account to explore the dashboard or log in as a customer to complete the shopping flow.
        </p>
        <Panel className="space-y-3">
          <p className="font-semibold">Demo accounts</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">Admin: admin@logystore.test / password</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">Customer: test@example.com / password</p>
        </Panel>
      </div>

      <Panel className="space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <TextField
            type="email"
            label="Email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
          <TextField
            type="password"
            label="Password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
          <Button className="w-full" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
      </Panel>
    </div>
  )
}
