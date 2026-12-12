import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { api, errorMessage } from '../../services/api'
import {
  Badge,
  Button,
  Panel,
  SectionHeading,
  SelectField,
  TextAreaField,
  TextField,
} from '../../components/ui'
import { money } from '../../utils/format'
import useStoreData from './useStoreData'
import LoadFeedback from './AdminLayoutFeedback'

const blank = {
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
}

function ProductForm({ product, categories, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(
      Object.keys(blank).map((k) => [k, product?.[k] ?? blank[k]]),
    ),
  )
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
  })
  async function submit(e) {
    e.preventDefault()
    const payload = new FormData()
    for (const [key, value] of Object.entries(form)) {
      if (key === 'stock' && product) {
        if (Number(value) === product.stock) continue
        payload.append('expected_stock', product.stock)
      }
      payload.append(key, typeof value === 'boolean' ? Number(value) : value)
    }
    for (const file of e.currentTarget.elements.images.files)
      payload.append('images[]', file)
    if (product) payload.append('_method', 'PATCH')
    setBusy(true)
    setError('')
    try {
      await api.post(
        product ? '/admin/products/' + product.id : '/admin/products',
        payload,
      )
      toast.success(product ? 'Product updated' : 'Product created')
      onSave()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <Panel>
      <h2 className="mb-4 text-xl font-bold">
        {product ? 'Edit product' : 'New product'}
      </h2>
      <form className="grid gap-4" onSubmit={submit}>
        <TextField
          required
          label="Product name"
          maxLength={180}
          {...field('name')}
        />
        <SelectField required label="Category" {...field('category_id')}>
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </SelectField>
        <Link className="text-sm underline" to="/admin/categories">
          Create a category
        </Link>
        <TextField label="SKU" {...field('sku')} />
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField
            required
            type="number"
            min="0"
            step=".01"
            label="Price ($)"
            {...field('price')}
          />
          <TextField
            type="number"
            min={form.price || 0}
            step=".01"
            label="Compare at ($)"
            {...field('compare_at_price')}
          />
        </div>
        <TextField
          required
          label={product ? 'Stock on hand' : 'Opening stock'}
          type="number"
          min="0"
          {...field('stock')}
        />
        <TextField
          label="Short description"
          maxLength={255}
          {...field('short_description')}
        />
        <TextAreaField label="Description" {...field('description')} />
        <TextField
          name="images"
          label="Product photos"
          type="file"
          multiple
          accept="image/*"
          helperText="Up to 4 MB per image."
        />
        <div className="flex flex-wrap gap-4 text-sm">
          {[
            ['is_active', 'Visible'],
            ['featured', 'Store pick'],
            ['is_new_arrival', 'New arrival'],
          ].map(([key, label]) => (
            <label key={key}>
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
              />{' '}
              {label}
            </label>
          ))}
        </div>
        {error && <p role="alert">{error}</p>}
        <Button disabled={busy}>
          {busy ? 'Saving…' : product ? 'Save changes' : 'Create product'}
        </Button>
        {product && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel edit
          </Button>
        )}
      </form>
    </Panel>
  )
}

function StockRow({ product, onEdit, refresh }) {
  const [quantity, setQuantity] = useState('')
  const [busy, setBusy] = useState(false)
  async function receive(e) {
    e.preventDefault()
    setBusy(true)
    try {
      await api.post('/admin/products/' + product.id + '/restock', {
        quantity: Number(quantity),
      })
      toast.success('Stock received for ' + product.name)
      setQuantity('')
      refresh()
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <Panel>
      <div className="flex items-start justify-between gap-3">
        <div>
          <small>{product.category?.name}</small>
          <h3 className="text-lg font-bold">{product.name}</h3>
          <p>
            {money(product.price)} · {product.stock} on hand
          </p>
        </div>
        <Button variant="secondary" onClick={onEdit}>
          Edit
        </Button>
      </div>
      {product.low_stock && (
        <Badge tone={product.stock ? 'warning' : 'danger'}>
          {product.stock ? 'Low stock' : 'Out of stock'}
        </Badge>
      )}
      <form onSubmit={receive} className="mt-4 flex flex-wrap items-end gap-2">
        <TextField
          className="w-28"
          required
          type="number"
          min="1"
          step="1"
          label="Units received"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <Button disabled={busy}>Add stock</Button>
      </form>
    </Panel>
  )
}

export default function AdminProductsPage() {
  const [params, setParams] = useSearchParams()
  const low = params.get('low_stock') === '1'
  const page = Number(params.get('page')) || 1
  const catalog = useStoreData(
    '/admin/products?page=' + page + '&low_stock=' + Number(low),
  )
  const categories = useStoreData('/admin/categories')
  const [editing, setEditing] = useState(null)
  const [version, setVersion] = useState(0)
  function saved() {
    setEditing(null)
    setVersion(version + 1)
    setParams({})
    catalog.refresh()
  }
  function edit(product) {
    setEditing(product)
    document
      .getElementById('product-editor')
      ?.scrollIntoView({ block: 'start' })
  }
  return (
    <div>
      <SectionHeading title="Products & stock" />
      <div className="grid items-start gap-6 xl:grid-cols-[.9fr_1.1fr]">
        <div id="product-editor">
          {categories.data ? (
            <ProductForm
              key={editing?.id ?? 'new-' + version}
              product={editing}
              categories={categories.data.data}
              onSave={saved}
              onCancel={() => setEditing(null)}
            />
          ) : (
            <LoadFeedback error={categories.error} retry={categories.refresh} />
          )}
        </div>
        <div className="space-y-4">
          <label>
            <input
              type="checkbox"
              checked={low}
              onChange={(e) =>
                setParams(e.target.checked ? { low_stock: '1' } : {})
              }
            />{' '}
            Low stock only
          </label>
          {catalog.data ? (
            <>
              {catalog.data.data.map((product) => (
                <StockRow
                  key={product.id}
                  product={product}
                  onEdit={() => edit(product)}
                  refresh={catalog.refresh}
                />
              ))}
              {!catalog.data.data.length && (
                <Panel>
                  {low
                    ? 'No products need restocking.'
                    : 'No products on this page.'}
                </Panel>
              )}
              {catalog.data.meta.last_page > 1 && (
                <div className="flex items-center gap-3">
                  {[-1, 1].map((step) => (
                    <Button
                      key={step}
                      variant="secondary"
                      disabled={
                        page + step < 1 ||
                        page + step > catalog.data.meta.last_page
                      }
                      onClick={() =>
                        setParams({
                          page: String(page + step),
                          low_stock: String(Number(low)),
                        })
                      }
                    >
                      {step < 0 ? 'Previous' : 'Next'}
                    </Button>
                  ))}
                  <span>
                    Page {page} of {catalog.data.meta.last_page}
                  </span>
                </div>
              )}
            </>
          ) : (
            <LoadFeedback error={catalog.error} retry={catalog.refresh} />
          )}
        </div>
      </div>
    </div>
  )
}
