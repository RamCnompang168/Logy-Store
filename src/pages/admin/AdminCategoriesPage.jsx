import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { Button, Panel, SectionHeading, TextAreaField, TextField } from '../../components/ui'

const initialForm = {
  name: '',
  description: '',
  image_url: '',
  is_active: true,
  sort_order: 0,
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editing, setEditing] = useState(null)

  const load = () => api.get('/admin/categories').then(({ data }) => setCategories(data.data))

  useEffect(() => {
    load()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (editing) {
      await api.patch(`/admin/categories/${editing.id}`, form)
    } else {
      await api.post('/admin/categories', form)
    }
    setForm(initialForm)
    setEditing(null)
    await load()
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Categories" title="Manage store categories" />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel className="space-y-4">
          <h2 className="text-xl font-bold">{editing ? 'Edit category' : 'Create category'}</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <TextField label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <TextAreaField label="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            <TextField label="Image URL" value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })} />
            <TextField label="Sort order" type="number" value={form.sort_order} onChange={(event) => setForm({ ...form, sort_order: Number(event.target.value) })} />
            <Button className="w-full">{editing ? 'Update category' : 'Create category'}</Button>
          </form>
        </Panel>

        <div className="grid gap-4">
          {categories.map((category) => (
            <Panel key={category.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{category.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-300">{category.description}</p>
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
