import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { Button, Panel, SectionHeading, SelectField, TextAreaField, TextField } from '../../components/ui'

const initialForm = {
  category_id: '',
  name: '',
  sku: '',
  description: '',
  short_description: '',
  price: '',
  compare_at_price: '',
  stock: 0,
  featured: false,
  is_new_arrival: true,
  is_active: true,
  images: [],
}

export default function AdminProductsPage() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editing, setEditing] = useState(null)

  const load = async () => {
    const [productsResponse, categoriesResponse] = await Promise.all([
      api.get('/admin/products'),
      api.get('/admin/categories'),
    ])
    setProducts(productsResponse.data.data)
    setCategories(categoriesResponse.data.data)
  }

  useEffect(() => {
    Promise.resolve().then(load)
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const payload = new FormData()
    Object.entries(form).forEach(([key, value]) => {
      if (key === 'images') {
        Array.from(value || []).forEach((file) => payload.append('images[]', file))
        return
      }
      payload.append(key, value)
    })

    if (editing) {
      payload.append('_method', 'PATCH')
      await api.post(`/admin/products/${editing.id}`, payload)
    } else {
      await api.post('/admin/products', payload)
    }

    setForm(initialForm)
    setEditing(null)
    await load()
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Products" title="Manage catalog items" />
      <div className="grid gap-6 xl:grid-cols-[1fr_1.3fr]">
        <Panel className="space-y-4">
          <h2 className="text-xl font-bold">{editing ? 'Edit product' : 'Create product'}</h2>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <SelectField label="Category" value={form.category_id} onChange={(event) => setForm({ ...form, category_id: event.target.value })}>
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </SelectField>
            <TextField label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <TextField label="SKU" value={form.sku} onChange={(event) => setForm({ ...form, sku: event.target.value })} />
            <TextAreaField label="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            <TextField label="Short description" value={form.short_description} onChange={(event) => setForm({ ...form, short_description: event.target.value })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Price" type="number" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
              <TextField label="Compare at price" type="number" value={form.compare_at_price} onChange={(event) => setForm({ ...form, compare_at_price: event.target.value })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Stock" type="number" value={form.stock} onChange={(event) => setForm({ ...form, stock: Number(event.target.value) })} />
              <TextField
                label="Product images"
                type="file"
                multiple
                onChange={(event) => setForm({ ...form, images: event.target.files })}
              />
            </div>
            <Button className="w-full">{editing ? 'Update product' : 'Create product'}</Button>
          </form>
        </Panel>

        <div className="grid gap-4">
          {products.map((product) => (
            <Panel key={product.id} className="space-y-3">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">{product.category?.name}</p>
                  <h3 className="mt-1 font-bold">{product.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-300">${product.price} | Stock {product.stock}</p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setEditing(product)
                    setForm({
                      ...initialForm,
                      category_id: product.category_id,
                      name: product.name,
                      sku: product.sku || '',
                      description: product.description || '',
                      short_description: product.short_description || '',
                      price: product.price,
                      compare_at_price: product.compare_at_price || '',
                      stock: product.stock,
                      featured: product.featured,
                      is_new_arrival: product.is_new_arrival,
                      is_active: product.is_active,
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
