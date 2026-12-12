import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { Button, EmptyState, Panel, SectionHeading, SelectField, SkeletonCard, TextField } from '../components/ui'
import { api, errorMessage } from '../services/api'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1 })
  const [error, setError] = useState(null)
  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || 'newest',
    page: Number(searchParams.get('page') || 1),
  }

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data.data)).catch(err => setError(errorMessage(err)))
  }, [])

  useEffect(() => {
    let mounted = true
    const controller = new AbortController()

    Promise.resolve().then(() => mounted && setLoading(true))
    const params = new URLSearchParams(searchParams)
    params.set('per_page', '12')

    api
      .get(`/products?${params.toString()}`, { signal: controller.signal })
      .then(({ data }) => {
        if (!mounted) return
        setError(null)
        setProducts(data.data)
        setMeta(data.meta)
      })
      .catch(err => { if (mounted) setError(errorMessage(err)) })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
      controller.abort()
    }
  }, [searchParams])

  const canPrev = meta.current_page > 1
  const canNext = meta.current_page < meta.last_page

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.delete('page')
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => {
    setSearchParams({})
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        title={categories.find(c => c.slug === filters.category)?.name || "Shop all"}
      />

      <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
        <Panel className="h-fit space-y-5">
          <TextField
            label="Search products"
            placeholder="Search by name or SKU"
            value={filters.search}
            onChange={(event) => updateFilter('search', event.target.value)}
          />
          <SelectField
            label="Category"
            value={filters.category}
            onChange={(event) => updateFilter('category', event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </SelectField>
          <SelectField
            label="Sort by"
            value={filters.sort}
            onChange={(event) => updateFilter('sort', event.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="oldest">Oldest</option>
          </SelectField>
          <Button variant="secondary" className="w-full" onClick={clearFilters}>
            Clear filters
          </Button>
        </Panel>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
              : products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>

          {error && <p role="alert">{error}</p>}
          {!error && !loading && products.length === 0 && (
            <EmptyState
              title="No products found"
              description="Try changing the category or search term to discover more items."
              action={<Button onClick={clearFilters}>Reset filters</Button>}
            />
          )}

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted">
              Page {meta.current_page} of {meta.last_page}
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" disabled={!canPrev} onClick={() => updateFilter('page', meta.current_page - 1)}>
                Previous
              </Button>
              <Button variant="secondary" disabled={!canNext} onClick={() => updateFilter('page', meta.current_page + 1)}>
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
