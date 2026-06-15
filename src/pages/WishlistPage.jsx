import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, EmptyState, Panel, SectionHeading } from '../components/ui'
import { money } from '../utils/format'

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useApp()

  if (!wishlist || wishlist.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Save products here to come back later."
        action={
          <Link to="/catalog">
            <Button>Browse catalog</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Wishlist" title="Saved products" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {wishlist.map((item) => {
          const product = item.product

          return (
            <Panel key={item.id} className="space-y-4">
              <img
                src={product?.primary_image?.url || product?.images?.[0]?.url}
                alt={product?.name}
                className="h-48 w-full rounded-2xl object-cover"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">{product?.category?.name}</p>
                <h3 className="mt-1 text-lg font-bold">{product?.name}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{money(product?.price)}</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/products/${product?.slug}`}>
                  <Button variant="secondary">View product</Button>
                </Link>
                <Button variant="danger" onClick={() => toggleWishlist(product.id, true)}>
                  Remove
                </Button>
              </div>
            </Panel>
          )
        })}
      </div>
    </div>
  )
}
