import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Badge, Button, Panel } from './ui'

export default function ProductCard({ product }) {
  const { wishlist, addToCart, toggleWishlist } = useApp()
  const wishlisted = wishlist?.some((item) => item.product?.id === product.id)
  const image =
    product.primary_image?.url ||
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'

  return (
    <Panel className="group overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
      <div className="relative overflow-hidden">
        <img src={image} alt={product.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex gap-2">
          {product.featured && <Badge tone="info">Featured</Badge>}
          {product.is_new_arrival && <Badge tone="success">New</Badge>}
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">{product.category?.name}</p>
          <Link to={`/products/${product.slug}`}>
            <h3 className="mt-2 text-lg font-bold text-slate-950 transition group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
            {product.short_description || product.description}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xl font-black text-slate-950 dark:text-white">${Number(product.price).toFixed(2)}</p>
            {product.compare_at_price && (
              <p className="text-xs text-slate-500 line-through dark:text-slate-400">
                ${Number(product.compare_at_price).toFixed(2)}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="rounded-full px-3 py-2 text-xs" onClick={() => toggleWishlist(product.id, wishlisted)}>
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </Button>
            <Button className="rounded-full px-3 py-2 text-xs" onClick={() => addToCart(product.id, 1)} disabled={product.stock <= 0}>
              {product.stock > 0 ? 'Add' : 'Sold out'}
            </Button>
          </div>
        </div>
      </div>
    </Panel>
  )
}
