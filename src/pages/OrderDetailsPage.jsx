import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../services/api'
import { Badge, EmptyState, Panel, SectionHeading, SkeletonCard } from '../components/ui'
import OrderTimeline from '../components/OrderTimeline'
import { dateTime, money } from '../utils/format'

export default function OrderDetailsPage() {
  const { orderNumber } = useParams()
  const [loading, setLoading] = useState(true)
  const [order, setOrder] = useState(null)

  useEffect(() => {
    api
      .get(`/orders/${orderNumber}`)
      .then(({ data }) => setOrder(data.data))
      .finally(() => setLoading(false))
  }, [orderNumber])

  if (loading) {
    return <SkeletonCard />
  }

  if (!order) {
    return <EmptyState title="Order not found" />
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Order details" title={order.order_number} />

      <Panel className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Placed on {dateTime(order.placed_at || order.created_at)}</p>
            <p className="mt-1 text-2xl font-black">{money(order.total)}</p>
          </div>
          <Badge tone={order.status === 'cancelled' ? 'danger' : 'success'}>{order.status}</Badge>
        </div>
        <OrderTimeline timeline={order.timeline} />
      </Panel>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.5fr]">
        <Panel className="space-y-4">
          <h2 className="text-xl font-bold">Items</h2>
          <div className="space-y-3">
            {order.items?.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="font-semibold">{item.product_name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-300">
                    {item.quantity} x {money(item.unit_price)}
                  </p>
                </div>
                <p className="font-bold">{money(item.line_total)}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="space-y-4">
          <h2 className="text-xl font-bold">Shipping</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">{order.shipping_address.full_name}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{order.shipping_address.line1}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {order.shipping_address.city}, {order.shipping_address.state}, {order.shipping_address.postal_code}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{order.shipping_address.country}</p>
        </Panel>
      </div>
    </div>
  )
}
