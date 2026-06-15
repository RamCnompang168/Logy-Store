import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { Button, EmptyState, Panel, SectionHeading, SkeletonCard } from '../components/ui'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const [loading, setLoading] = useState(true)
  const [home, setHome] = useState(null)

  useEffect(() => {
    let mounted = true

    api
      .get('/home')
      .then(({ data }) => mounted && setHome(data))
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
    }
  }, [])

  if (loading) {
    return (
      <div className="grid gap-6">
        <SkeletonCard />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    )
  }

  if (!home) {
    return <EmptyState title="Unable to load the storefront" description="Please refresh the page and try again." />
  }

  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-8 text-white shadow-2xl shadow-cyan-950/20 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Premium commerce experience
            </p>
            <h1 className="max-w-2xl text-4xl font-black tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {home.hero.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">{home.hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/catalog">
                <Button className="px-6 py-3 text-base">{home.hero.primary_cta}</Button>
              </Link>
              <Link to="/catalog">
                <Button variant="secondary" className="px-6 py-3 text-base">
                  {home.hero.secondary_cta}
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Panel className="border-white/10 bg-white/5 text-white">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Cash on delivery</p>
              <h3 className="mt-3 text-2xl font-black">No payment gateway required</h3>
              <p className="mt-2 text-sm text-slate-300">
                The checkout is ready for COD today and structured for future KHQR expansion later.
              </p>
            </Panel>
            <Panel className="border-white/10 bg-white/5 text-white">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Responsive UI</p>
              <h3 className="mt-3 text-2xl font-black">Built to feel premium on every screen</h3>
              <p className="mt-2 text-sm text-slate-300">
                Dynamic product cards, skeleton loading states, and polished shopping flows out of the box.
              </p>
            </Panel>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Shop by category"
          title="Browse curated categories"
          description="These categories give the store a clean structure and make filtering fast for customers."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {home.categories?.map((category) => (
            <Panel key={category.id} className="group overflow-hidden p-0">
              <img
                src={category.image_url}
                alt={category.name}
                className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="space-y-2 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">
                  {category.products_count} products
                </p>
                <h3 className="text-lg font-bold">{category.name}</h3>
                <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{category.description}</p>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Featured"
          title="Best-selling picks"
          description="A premium selection of items highlighted on the homepage for quick discovery."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {home.featured_products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Fresh drops"
          title="New arrivals"
          description="Latest products seeded into the catalog so the store never feels empty."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {home.new_arrivals?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
