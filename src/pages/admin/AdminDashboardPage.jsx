import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { Badge, Panel, SectionHeading, SkeletonCard } from '../../components/ui'
import { dateTime, money } from '../../utils/format'

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState(null)

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then(({ data }) => setData(data.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <SkeletonCard />
  }

  const stats = [
    ['Users', data.total_users],
    ['Customers', data.total_customers],
    ['Products', data.total_products],
    ['Categories', data.total_categories],
    ['Orders', data.total_orders],
    ['Revenue', money(data.total_revenue)],
  ]

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Admin dashboard" title="Commerce overview" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value]) => (
          <Panel key={label} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">{label}</p>
            <p className="text-3xl font-black">{value}</p>
          </Panel>
        ))}
      </div>
      <Panel className="space-y-4">
        <h2 className="text-xl font-bold">Recent orders</h2>
        <div className="space-y-3">
          {data.recent_orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="font-semibold">{order.order_number}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {order.customer} - {dateTime(order.created_at)}
                </p>
              </div>
              <Badge tone="info">{order.status}</Badge>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
