import { Badge } from './ui'

export default function OrderTimeline({ timeline = [] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {timeline.map((step) => (
        <div key={step.status} className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-semibold capitalize">{step.label}</h4>
            <Badge tone={step.completed ? 'success' : 'default'}>{step.completed ? 'Done' : 'Pending'}</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            {step.completed ? 'This stage is complete.' : 'Waiting for the order to reach this stage.'}
          </p>
        </div>
      ))}
    </div>
  )
}
