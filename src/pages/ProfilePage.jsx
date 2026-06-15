import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { Button, EmptyState, Panel, SectionHeading, TextField } from '../components/ui'

export default function ProfilePage() {
  const { user, updateProfile, addresses, saveAddress, refreshAddresses } = useApp()
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
  })
  const [addressForm, setAddressForm] = useState({
    label: 'Home',
    full_name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'Cambodia',
    is_default: true,
  })

  useEffect(() => {
    if (user) {
      Promise.resolve().then(() => {
        setProfileForm({
          name: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          password: '',
          password_confirmation: '',
        })
        setAddressForm((current) => ({
          ...current,
          full_name: user.name || '',
          phone: user.phone || '',
        }))
      })
    }
  }, [user])

  const handleProfile = async (event) => {
    event.preventDefault()
    await updateProfile(profileForm)
  }

  const handleAddress = async (event) => {
    event.preventDefault()
    await saveAddress(addressForm)
    await refreshAddresses()
  }

  if (!user) {
    return <EmptyState title="Your profile is loading..." />
  }

  return (
    <div className="space-y-8">
      <SectionHeading eyebrow="Profile" title="Manage your account information" />

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel className="space-y-5">
          <h2 className="text-xl font-bold">Account details</h2>
          <form className="grid gap-4" onSubmit={handleProfile}>
            <TextField label="Name" value={profileForm.name} onChange={(event) => setProfileForm({ ...profileForm, name: event.target.value })} />
            <TextField label="Email" type="email" value={profileForm.email} onChange={(event) => setProfileForm({ ...profileForm, email: event.target.value })} />
            <TextField label="Phone" value={profileForm.phone} onChange={(event) => setProfileForm({ ...profileForm, phone: event.target.value })} />
            <TextField label="New password" type="password" value={profileForm.password} onChange={(event) => setProfileForm({ ...profileForm, password: event.target.value })} />
            <TextField
              label="Confirm new password"
              type="password"
              value={profileForm.password_confirmation}
              onChange={(event) => setProfileForm({ ...profileForm, password_confirmation: event.target.value })}
            />
            <Button className="w-full">Save changes</Button>
          </form>
        </Panel>

        <Panel className="space-y-5">
          <h2 className="text-xl font-bold">Saved addresses</h2>
          <form className="grid gap-4" onSubmit={handleAddress}>
            <TextField label="Label" value={addressForm.label} onChange={(event) => setAddressForm({ ...addressForm, label: event.target.value })} />
            <TextField label="Full name" value={addressForm.full_name} onChange={(event) => setAddressForm({ ...addressForm, full_name: event.target.value })} />
            <TextField label="Phone" value={addressForm.phone} onChange={(event) => setAddressForm({ ...addressForm, phone: event.target.value })} />
            <TextField label="Address line 1" value={addressForm.line1} onChange={(event) => setAddressForm({ ...addressForm, line1: event.target.value })} />
            <TextField label="Address line 2" value={addressForm.line2} onChange={(event) => setAddressForm({ ...addressForm, line2: event.target.value })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="City" value={addressForm.city} onChange={(event) => setAddressForm({ ...addressForm, city: event.target.value })} />
              <TextField label="State" value={addressForm.state} onChange={(event) => setAddressForm({ ...addressForm, state: event.target.value })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Postal code" value={addressForm.postal_code} onChange={(event) => setAddressForm({ ...addressForm, postal_code: event.target.value })} />
              <TextField label="Country" value={addressForm.country} onChange={(event) => setAddressForm({ ...addressForm, country: event.target.value })} />
            </div>
            <Button className="w-full">Save address</Button>
          </form>
        </Panel>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {addresses.map((address) => (
          <Panel key={address.id} className="space-y-2">
            <h3 className="font-bold">{address.label}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {address.full_name} - {address.phone}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ''}, {address.city}, {address.state}, {address.postal_code}
            </p>
          </Panel>
        ))}
      </div>
    </div>
  )
}
