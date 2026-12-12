import { Link } from 'react-router-dom'
import { Badge, Panel, SectionHeading } from '../../components/ui'
import { dateTime, money } from '../../utils/format'
import useStoreData from './useStoreData'
import LoadFeedback from './AdminLayoutFeedback'

export default function AdminDashboardPage() {
  const result = useStoreData('/admin/dashboard', 30000)
  const data = result.data?.data
  if (!data) return <LoadFeedback error={result.error} retry={result.refresh} />
  return (
    <div className="space-y-6">
      <SectionHeading
        title="Store overview"
        action={
          <Link className="underline" to="/admin/reports">
            View reports →
          </Link>
        }
      />
      <Link
        className={'stock-alert ' + (data.low_stock_count ? 'needs-stock' : '')}
        to="/admin/products?low_stock=1"
      >
        <strong aria-live="polite">
          {data.low_stock_count
            ? data.low_stock_count +
              (data.low_stock_count === 1
                ? ' product needs restocking'
                : ' products need restocking')
            : 'Stock levels look good'}
        </strong>
        <span>
          Review items with {data.low_stock_threshold} units or fewer →
        </span>
      </Link>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ['Customers', data.total_customers],
          ['Products', data.total_products],
          ['Orders', data.total_orders],
          ['Order value incl. shipping', money(data.total_revenue)],
        ].map(([label, n]) => (
          <Panel key={label}>
            <small>{label}</small>
            <p className="text-3xl font-bold">{n}</p>
          </Panel>
        ))}
      </div>
      <Panel>
        <h2 className="mb-3 text-xl font-bold">Recent orders</h2>
        {data.recent_orders.map((order) => (
          <div className="report-row" key={order.id}>
            <div>
              <strong>{order.order_number}</strong>
              <p className="text-sm">
                {order.customer} · {dateTime(order.created_at)}
              </p>
            </div>
            <Badge tone="info">{order.status}</Badge>
          </div>
        ))}
        {!data.recent_orders.length && <p>No orders yet.</p>}
      </Panel>
    </div>
  )
}
