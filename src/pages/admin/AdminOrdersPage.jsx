import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { Badge, Button, Panel, SectionHeading, SelectField } from '../../components/ui'
import { dateTime, money } from '../../utils/format'

const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])

  const load = () => api.get('/admin/orders').then(({ data }) => setOrders(data.data))

  useEffect(() => {
    load()
  }, [])

  const updateStatus = async (orderNumber, status) => {
    await api.patch(`/admin/orders/${orderNumber}/status`, { status })
    await load()
  }

  const cancelOrder = async (orderNumber) => {
    await api.post(`/admin/orders/${orderNumber}/cancel`)
    await load()
  }

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Orders" title="Review and manage orders" />
      <div className="grid gap-4">
        {orders.map((order) => (
          <Panel key={order.id} className="space-y-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{order.order_number}</p>
                <h3 className="mt-1 font-bold">{money(order.total)} - {order.user?.name}</h3>
                <p className="text-sm text-muted">{dateTime(order.created_at)}</p>
              </div>
              <Badge tone={order.status === 'cancelled' ? 'danger' : 'info'}>{order.status}</Badge>
            </div>
            <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
              <SelectField aria-label="Order status" disabled={order.status === 'cancelled'} value={order.status} onChange={(event) => updateStatus(order.order_number, event.target.value)}>
                {order.status === 'cancelled' && <option value="cancelled">Cancelled</option>}
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </SelectField>
              <Button variant="secondary" onClick={() => load()}>
                Refresh
              </Button>
              <Button disabled={order.status === 'cancelled'} variant="danger" onClick={() => cancelOrder(order.order_number)}>
                Cancel
              </Button>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
