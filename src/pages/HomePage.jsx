import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Cable,
  Headphones,
  House,
  Laptop,
  LayoutGrid,
  Shirt,
  Smartphone,
} from 'lucide-react'
import { api } from '../services/api'
import { EmptyState, SkeletonCard } from '../components/ui'
import ProductCard from '../components/ProductCard'

const icons = {
  Smartphones: Smartphone,
  Laptops: Laptop,
  Audio: Headphones,
  Fashion: Shirt,
  'Home & Living': House,
  Accessories: Cable,
}

function Collection({ title, products }) {
  if (!products?.length) return null
  return (
    <section className="reveal">
      <div className="section-line">
        <h2>{title}</h2>
        <Link to="/catalog">
          Shop all <ArrowRight size={16} />
        </Link>
      </div>
      <div className="merch-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default function HomePage() {
  const [home, setHome] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    api
      .get('/home')
      .then(({ data }) => {
        if (active) setHome(data)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [attempt])
  const audio = home?.categories.find(
    (category) => category.name.toLowerCase() === 'audio',
  )
  return (
    <div className="home-sections">
      <section className="audio-hero">
        <div className="hero-copy">
          <span className="kicker">
            <span className="sound-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>{' '}
            The listening room
          </span>
          <h1>
            Sound for
            <br />
            <em>slow mornings.</em>
          </h1>
          <p>
            Put the kettle on. Pick a record. Find the headphones and everyday
            gear that go with your first cup.
          </p>
          <Link
            className="hero-cta"
            to={
              audio
                ? '/catalog?category=' + encodeURIComponent(audio.slug)
                : '/catalog'
            }
          >
            {audio ? 'Shop audio' : 'Explore the shop'}{' '}
            <ArrowRight size={18} />
          </Link>
        </div>
        <img
          className="hero-photo"
          src="/audio-studio-ivory.webp"
          alt="Ivory headphones resting on stone in warm morning light"
          fetchPriority="high"
        />
      </section>
      {failed ? (
        <EmptyState
          title="The shop couldn’t load"
          action={
            <button
              onClick={() => {
                setFailed(false)
                setAttempt(attempt + 1)
              }}
            >
              Try again
            </button>
          }
        />
      ) : !home ? (
        <SkeletonCard />
      ) : (
        <>
          {home.categories.length > 0 && (
            <section className="reveal">
              <div className="section-line">
                <h2>Shop by category</h2>
              </div>
              <div className="category-grid">
                {home.categories.map((category) => {
                  const Icon = icons[category.name] || LayoutGrid
                  return (
                    <Link
                      className="category-item"
                      key={category.id}
                      to={
                        '/catalog?category=' +
                        encodeURIComponent(category.slug)
                      }
                    >
                      <Icon size={26} strokeWidth={1.5} />
                      <span>{category.name}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
          <Collection title="Store picks" products={home.featured_products} />
          <Collection title="Just in" products={home.new_arrivals} />
          {!home.featured_products.length && !home.new_arrivals.length && (
            <Link className="hero-cta" to="/catalog">
              Browse all products <ArrowRight size={16} />
            </Link>
          )}
        </>
      )}
    </div>
  )
}
