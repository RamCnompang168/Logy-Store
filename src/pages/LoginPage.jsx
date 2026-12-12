import { errorMessage } from '../services/api'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, Panel, TextField } from '../components/ui'

export default function LoginPage() {
  const { login, isAuthenticated, canManage } = useApp()
  const [error, setError] = useState('')
  const [form, setForm] = useState({ email: '', password: '', device_name: 'web' })
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={canManage ? "/admin" : "/"} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      await login(form)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Welcome back</p>
        <h1 className="text-4xl font-black tracking-tight text-ink">Sign in to your account.</h1>
        <Link className="underline" to="/register">Create an account</Link>
      </div>

      <Panel className="space-y-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <TextField
            required autoComplete="email" type="email"
            label="Email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
          <TextField
            required autoComplete="current-password" type="password"
            label="Password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
          {error && <p role="alert">{error}</p>}
          <Button className="w-full" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
      </Panel>
    </div>
  )
}
