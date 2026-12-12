import { useState } from 'react'
import { Panel, SectionHeading, SelectField } from '../../components/ui'
import { dateTime, money } from '../../utils/format'
import useStoreData from './useStoreData'
import LoadFeedback from './AdminLayoutFeedback'

export default function AdminReportsPage() {
  const [period, setPeriod] = useState('week')
  const report = useStoreData('/admin/reports?period=' + period)
  const data = report.data?.data
  return (
    <div className="space-y-6">
      <SectionHeading
        title="Store report"
        action={
          <SelectField
            label="Reporting period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="week">Past week</option>
            <option value="month">Past month</option>
            <option value="quarter">Past 3 months</option>
            <option value="year">Past year</option>
          </SelectField>
        }
      />
      {data ? (
        <>
          <p>
            {dateTime(data.from)} – {dateTime(data.to)}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ['Merchandise sales', money(data.sales)],
              ['Orders placed', data.orders],
              ['Units ordered', data.units],
              ['New customers', data.new_customers],
              ['Products added', data.products_added],
              ['Categories added', data.categories_added],
            ].map(([label, value]) => (
              <Panel key={label}>
                <small>{label}</small>
                <p className="text-3xl font-bold">{value}</p>
              </Panel>
            ))}
          </div>
          <p className="text-sm">
            Sales and units cover open and fulfilled orders. Sales exclude
            shipping charges.
          </p>
          <Panel>
            <h2 className="mb-3 text-xl font-bold">Order status</h2>
            {Object.entries(data.by_status).length ? (
              Object.entries(data.by_status).map(([label, n]) => (
                <div className="report-row" key={label}>
                  <span className="capitalize">{label}</span>
                  <b>{n}</b>
                </div>
              ))
            ) : (
              <p>No orders in this period.</p>
            )}
          </Panel>
          <Panel>
            <h2 className="mb-3 text-xl font-bold">Most ordered products</h2>
            {data.top_products.length ? (
              <table className="report-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Units</th>
                    <th>Sales</th>
                  </tr>
                </thead>
                <tbody>
                  {data.top_products.map((p) => (
                    <tr key={p.product_name}>
                      <td>{p.product_name}</td>
                      <td>{p.units}</td>
                      <td>{money(p.sales)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No product sales in this period.</p>
            )}
          </Panel>
        </>
      ) : (
        <LoadFeedback error={report.error} retry={report.refresh} />
      )}
    </div>
  )
}
