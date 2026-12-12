import { Link } from 'react-router-dom'
import { Heart, Image as ImageIcon, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { money } from '../utils/format'

export default function ProductCard({ product }) {
  const { wishlist, addToCart, toggleWishlist } = useApp()
  const saved = wishlist.some((item) => item.product?.id === product.id)
  const url = product.primary_image?.url || product.images?.[0]?.url
  const detail = '/products/' + product.slug
  return (
    <article className="product-tile">
      <div className="tile-media">
        <Link to={detail} aria-label={product.name}>
          {url ? (
            <img src={url} loading="lazy" alt={product.name} />
          ) : (
            <ImageIcon aria-label="Photo unavailable" />
          )}
        </Link>
        {product.is_new_arrival && <span className="new-tag">New</span>}
        <button
          className="save-product"
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.id, saved)}
        >
          <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="tile-details">
        <small>{product.category?.name}</small>
        <Link to={detail}>
          <h3>{product.name}</h3>
        </Link>
        <div className="tile-buy">
          <span>
            {money(product.price)}{' '}
            {product.compare_at_price > product.price && (
              <del>{money(product.compare_at_price)}</del>
            )}
          </span>
          <button
            aria-label={'Add ' + product.name + ' to cart'}
            disabled={!product.stock}
            onClick={() => addToCart(product.id, 1)}
          >
            {product.stock ? <Plus size={18} /> : 'Sold out'}
          </button>
        </div>
      </div>
    </article>
  )
}
