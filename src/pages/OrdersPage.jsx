import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { Badge, Button, EmptyState, Panel, SectionHeading } from '../components/ui'
import { dateTime, money } from '../utils/format'

export default function OrdersPage() {
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState([])

  useEffect(() => {
    api
      .get('/orders')
      .then(({ data }) => setOrders(data.data))
      .finally(() => setLoading(false))
  }, [])

  if (!loading && orders.length === 0) {
    return <EmptyState title="No orders yet" description="Once you place an order, it will appear here." action={<Link to="/catalog"><Button>Start shopping</Button></Link>} />
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Orders" title="Your order history" />
      <div className="grid gap-4">
        {orders.map((order) => (
          <Panel key={order.id} className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">{order.order_number}</p>
                <h3 className="mt-1 text-lg font-bold">{money(order.total)}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{dateTime(order.created_at)}</p>
              </div>
              <Badge tone={order.status === 'cancelled' ? 'danger' : 'success'}>{order.status}</Badge>
            </div>
            <div className="flex gap-2">
              <Link to={`/orders/${order.order_number}`}>
                <Button variant="secondary">View details</Button>
              </Link>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
