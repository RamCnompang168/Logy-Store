import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Button, EmptyState, Panel, SectionHeading } from '../components/ui'
import { money } from '../utils/format'

export default function CartPage() {
  const { cart, updateCartItem, removeCartItem, clearCart } = useApp()
  const navigate = useNavigate()

  const items = cart?.items || []
  const subtotal = cart?.subtotal || 0

  if (!cart || items.length === 0) {
    return <EmptyState title="Your cart is empty" description="Add products from the catalog to begin checkout." action={<Link to="/catalog"><Button>Shop now</Button></Link>} />
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.4fr_0.6fr]">
      <section className="space-y-4">
        <SectionHeading eyebrow="Cart" title="Review your selected items" />
        <div className="space-y-4">
          {items.map((item) => (
            <Panel key={item.id} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={item.product?.primary_image?.url || item.product?.images?.[0]?.url}
                  alt={item.product?.name}
                  className="h-24 w-24 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="font-bold">{item.product?.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{money(item.unit_price)} each</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="secondary" onClick={() => updateCartItem(item.id, Math.max(1, item.quantity - 1))}>-</Button>
                <span className="min-w-10 text-center font-semibold">{item.quantity}</span>
                <Button variant="secondary" onClick={() => updateCartItem(item.id, item.quantity + 1)}>+</Button>
                <Button variant="danger" onClick={() => removeCartItem(item.id)}>Remove</Button>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <aside className="space-y-4">
        <Panel className="space-y-4">
          <h2 className="text-xl font-black">Order summary</h2>
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-lg font-black">
            <span>Total</span>
            <span>{money(subtotal + 3.99)}</span>
          </div>
          <Button className="w-full" onClick={() => navigate('/checkout')}>
            Proceed to checkout
          </Button>
          <Button variant="secondary" className="w-full" onClick={clearCart}>
            Clear cart
          </Button>
        </Panel>
      </aside>
    </div>
  )
}
