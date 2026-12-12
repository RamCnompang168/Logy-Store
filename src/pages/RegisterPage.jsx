import { errorMessage } from '../services/api'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, Panel, TextField } from '../components/ui'

export default function RegisterPage() {
  const { register, isAuthenticated } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
    device_name: 'web',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      await register(form)
      navigate('/')
    } catch (err) { setError(errorMessage(err)) } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Create account</p>
        <h1 className="text-4xl font-black tracking-tight text-ink">Make yourself at home.</h1>
        <p className="max-w-xl text-sm leading-7 text-muted">
          Save your favorites, keep your delivery details handy, and follow your orders.
        </p>
      </div>

      <Panel className="space-y-6">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <TextField label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <TextField label="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          <TextField label="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          <TextField label="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          <TextField
            label="Confirm password"
            type="password"
            value={form.password_confirmation}
            onChange={(event) => setForm({ ...form, password_confirmation: event.target.value })}
          />
          {error && <p role="alert">{error}</p>}
          <Button className="w-full" disabled={submitting}>
            {submitting ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
      </Panel>
    </div>
  )
}
