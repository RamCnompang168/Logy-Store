import { errorMessage } from '../services/api'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, Panel, SelectField, SectionHeading, TextField, TextAreaField } from '../components/ui'
import { money } from '../utils/format'

export default function CheckoutPage() {
  const { cart, addresses, placeOrder } = useApp()
  const navigate = useNavigate()
  const subtotal = cart?.subtotal || 0
  const shippingFee = 3.99
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [useSaved, setUseSaved] = useState(Boolean(addresses.length))
  const [form, setForm] = useState({
    address_id: addresses[0]?.id || '',
    label: 'Home',
    full_name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'Cambodia',
    notes: '',
    save_address: true,
    payment_method: 'cod',
  })

  const total = useMemo(() => subtotal + shippingFee, [subtotal])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const payload = { ...form, save_address: !useSaved ? form.save_address : false }
    if (!useSaved) delete payload.address_id
    setBusy(true)
    setError('')
    try {
      const order = await placeOrder(payload)
      navigate(`/orders/${order.order_number}`)
    } catch (err) { setError(errorMessage(err)) } finally { setBusy(false) }
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_0.5fr]">
      <section className="space-y-6">
        <SectionHeading eyebrow="Checkout" title="Complete your COD order" />
        <Panel className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <Button variant={useSaved ? 'secondary' : 'primary'} onClick={() => setUseSaved(true)}>
              Use saved address
            </Button>
            <Button variant={!useSaved ? 'secondary' : 'primary'} onClick={() => setUseSaved(false)}>
              Enter new address
            </Button>
          </div>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            {useSaved ? (
              <SelectField
                required label="Saved address"
                value={form.address_id}
                onChange={(event) => setForm({ ...form, address_id: event.target.value })}
              >
                <option value="">Select address</option>
                {addresses.map((address) => (
                  <option key={address.id} value={address.id}>
                    {address.label} - {address.line1}
                  </option>
                ))}
              </SelectField>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField label="Label" value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value })} />
                  <TextField label="Full name" value={form.full_name} onChange={(event) => setForm({ ...form, full_name: event.target.value })} />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField label="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
                  <TextField label="Country" value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} />
                </div>
                <TextField label="Address line 1" value={form.line1} onChange={(event) => setForm({ ...form, line1: event.target.value })} />
                <TextField label="Address line 2" value={form.line2} onChange={(event) => setForm({ ...form, line2: event.target.value })} />
                <div className="grid gap-4 md:grid-cols-3">
                  <TextField label="City" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
                  <TextField label="State" value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} />
                  <TextField label="Postal code" value={form.postal_code} onChange={(event) => setForm({ ...form, postal_code: event.target.value })} />
                </div>
              </>
            )}

            <TextAreaField label="Notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
            <div className="rounded-2xl border border-line bg-soft p-4 text-sm text-[var(--muted)]">
              Pay in cash when your order arrives.
            </div>
            {error && <p role="alert">{error}</p>}
            <Button disabled={busy || !cart?.items?.length} className="w-full">Place order</Button>
          </form>
        </Panel>
      </section>

      <aside className="space-y-4">
        <Panel className="space-y-4">
          <h2 className="text-xl font-black">Order summary</h2>
          <div className="flex items-center justify-between text-sm text-muted">
            <span>Items subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-muted">
            <span>Shipping fee</span>
            <span>{money(shippingFee)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-lg font-black">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
        </Panel>
      </aside>
    </div>
  )
}
