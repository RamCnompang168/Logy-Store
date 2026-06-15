import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { Badge, Button, EmptyState, Panel, SectionHeading, SkeletonCard } from '../components/ui'
import { useApp } from '../context/AppContext'
import { api } from '../services/api'
import { money } from '../utils/format'

export default function ProductPage() {
  const { slug } = useParams()
  const { wishlist, addToCart, toggleWishlist } = useApp()
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])

  useEffect(() => {
    let mounted = true

    Promise.resolve().then(() => mounted && setLoading(true))
    api.get(`/products/${slug}`).then(async ({ data }) => {
      if (!mounted) return
      setProduct(data.data)

      if (data.data.category?.slug) {
        const relatedResponse = await api.get(`/products?category=${data.data.category.slug}&per_page=4`)
        if (mounted) {
          setRelated(relatedResponse.data.data.filter((item) => item.slug !== slug))
        }
      }

      setLoading(false)
    })

    return () => {
      mounted = false
    }
  }, [slug])

  if (loading) {
    return <SkeletonCard />
  }

  if (!product) {
    return <EmptyState title="Product not found" description="The requested product is unavailable." />
  }

  const wishlisted = wishlist?.some((item) => item.product?.id === product.id)
  const images = product.images?.length ? product.images : [product.primary_image].filter(Boolean)
  const mainImage = images[0]?.url || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'

  return (
    <div className="space-y-10">
      <Panel className="p-0">
        <div className="grid gap-0 lg:grid-cols-2">
          <div className="border-b border-white/10 lg:border-b-0 lg:border-r">
            <img src={mainImage} alt={product.name} className="h-[380px] w-full object-cover lg:h-full" />
          </div>
          <div className="space-y-5 p-6 lg:p-8">
            <div className="flex flex-wrap gap-2">
              <Badge tone="info">{product.category?.name}</Badge>
              {product.featured && <Badge tone="success">Featured</Badge>}
              {product.is_new_arrival && <Badge tone="warning">New arrival</Badge>}
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">{product.name}</h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">{product.description}</p>
            <div className="flex items-end gap-4">
              <p className="text-4xl font-black text-slate-950 dark:text-white">{money(product.price)}</p>
              {product.compare_at_price && (
                <p className="pb-1 text-sm text-slate-500 line-through dark:text-slate-400">
                  {money(product.compare_at_price)}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => addToCart(product.id, 1)} disabled={product.stock <= 0}>
                {product.stock > 0 ? 'Add to cart' : 'Out of stock'}
              </Button>
              <Button variant="secondary" onClick={() => toggleWishlist(product.id, wishlisted)}>
                {wishlisted ? 'Remove wishlist' : 'Add wishlist'}
              </Button>
              <Link to="/catalog">
                <Button variant="ghost">Continue shopping</Button>
              </Link>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-cyan-300">Stock available</p>
              <p className="mt-1 text-slate-200">{product.stock} units ready for order</p>
            </div>
          </div>
        </div>
      </Panel>

      {images.length > 1 && (
        <section>
          <SectionHeading eyebrow="Gallery" title="More product images" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {images.map((image) => (
              <img key={image.id || image.url} src={image.url} alt={product.name} className="h-52 w-full rounded-3xl object-cover" />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <SectionHeading eyebrow="Related" title="Products in the same category" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
