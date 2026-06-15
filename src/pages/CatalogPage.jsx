import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { Button, EmptyState, Panel, SectionHeading, SelectField, SkeletonCard, TextField } from '../components/ui'
import { api } from '../services/api'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1 })
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || 'newest',
    page: Number(searchParams.get('page') || 1),
  })

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data.data))
  }, [])

  useEffect(() => {
    let mounted = true
    const controller = new AbortController()

    Promise.resolve().then(() => mounted && setLoading(true))
    const params = new URLSearchParams()
    if (filters.search) params.set('search', filters.search)
    if (filters.category) params.set('category', filters.category)
    if (filters.sort) params.set('sort', filters.sort)
    params.set('page', String(filters.page))
    params.set('per_page', '12')

    setSearchParams(params, { replace: true })

    api
      .get(`/products?${params.toString()}`, { signal: controller.signal })
      .then(({ data }) => {
        if (!mounted) return
        setProducts(data.data)
        setMeta(data.meta)
      })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
      controller.abort()
    }
  }, [filters, setSearchParams])

  const canPrev = meta.current_page > 1
  const canNext = meta.current_page < meta.last_page

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value, page: key === 'page' ? value : 1 }))
  }

  const clearFilters = () => {
    setFilters({ search: '', category: '', sort: 'newest', page: 1 })
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Catalog"
        title="Shop the Logy Store catalog"
        description="Search, filter, and sort products with a clean shopping experience that feels fast on mobile and desktop."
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

          {!loading && products.length === 0 && (
            <EmptyState
              title="No products found"
              description="Try changing the category or search term to discover more items."
              action={<Button onClick={clearFilters}>Reset filters</Button>}
            />
          )}

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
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
