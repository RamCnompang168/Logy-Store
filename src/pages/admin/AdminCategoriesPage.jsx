import { useState } from 'react'
import { toast } from 'react-hot-toast'
import useStoreData from './useStoreData'
import LoadFeedback from './AdminLayoutFeedback'
import { api, errorMessage } from '../../services/api'
import { Button, Panel, SectionHeading, TextAreaField, TextField } from '../../components/ui'

const initialForm = {
  name: '',
  description: '',
  image_url: '',
  is_active: true,
  sort_order: 0,
}

export default function AdminCategoriesPage() {
  const result = useStoreData('/admin/categories')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState(initialForm)
  const [editing, setEditing] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (editing) await api.patch('/admin/categories/' + editing.id, form)
      else await api.post('/admin/categories', form)
      toast.success(editing ? 'Category updated' : 'Category created')
      setForm(initialForm)
      setEditing(null)
      result.refresh()
    } catch (err) { setError(errorMessage(err)) } finally { setBusy(false) }
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Categories" title="Manage store categories" />
      <div className="grid gap-6 items-start xl:grid-cols-[0.9fr_1.1fr]">
        <Panel className="space-y-4">
          <h2 className="text-xl font-bold">{editing ? 'Edit category' : 'Create category'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <TextField required maxLength={120} label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <TextAreaField label="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            <TextField label="Image URL" value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })} />
            <TextField min="0" label="Sort order" type="number" value={form.sort_order} onChange={(event) => setForm({ ...form, sort_order: Number(event.target.value) })} />
            {error && <p role="alert">{error}</p>}
            {editing && <Button type="button" variant="secondary" onClick={() => { setEditing(null); setForm(initialForm); setError('') }}>Cancel edit</Button>}
            <Button disabled={busy} className="w-full">{editing ? 'Update category' : 'Create category'}</Button>
          </form>
        </Panel>

        <div className="grid gap-4">
          {!result.data && <LoadFeedback error={result.error} retry={result.refresh}/>}
          {result.data?.data.map((category) => (
            <Panel key={category.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{category.name}</h3>
                  <p className="text-sm text-muted">{category.description}</p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEditing(category)
                    setForm({
                      name: category.name,
                      description: category.description || '',
                      image_url: category.image_url || '',
                      is_active: category.is_active,
                      sort_order: category.sort_order,
                    })
                  }}
                >
                  Edit
                </Button>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </div>
  )
}
