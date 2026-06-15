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
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">Create account</p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">Join Logy Store and get your shopping flow ready.</h1>
        <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Registration immediately gives access to the cart, wishlist, addresses, and order history.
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
          <Button className="w-full" disabled={submitting}>
            {submitting ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
      </Panel>
    </div>
  )
}
