import { Link } from 'react-router-dom'

export function Button({ as: Component = 'button', variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-lg shadow-cyan-500/20',
    secondary: 'bg-white/10 text-inherit hover:bg-white/15 border border-white/10',
    ghost: 'bg-transparent text-inherit hover:bg-white/10',
    danger: 'bg-rose-500 text-white hover:bg-rose-400 shadow-lg shadow-rose-500/20',
  }

  return (
    <Component
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

export function TextField({ label, className = '', helperText, ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      {label && <span className="text-sm font-medium text-slate-500 dark:text-slate-300">{label}</span>}
      <input
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
        {...props}
      />
      {helperText && <p className="text-xs text-slate-500 dark:text-slate-400">{helperText}</p>}
    </label>
  )
}

export function TextAreaField({ label, className = '', helperText, ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      {label && <span className="text-sm font-medium text-slate-500 dark:text-slate-300">{label}</span>}
      <textarea
        className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
        {...props}
      />
      {helperText && <p className="text-xs text-slate-500 dark:text-slate-400">{helperText}</p>}
    </label>
  )
}

export function SelectField({ label, className = '', children, ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      {label && <span className="text-sm font-medium text-slate-500 dark:text-slate-300">{label}</span>}
      <select
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
        {...props}
      >
        {children}
      </select>
    </label>
  )
}

export function Panel({ className = '', children }) {
  return (
    <div className={`rounded-[1.5rem] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur dark:border-white/10 dark:bg-white/5 ${className}`}>
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">{eyebrow}</p>}
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
    success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200',
    danger: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200',
    info: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-200',
  }

  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>{children}</span>
}

export function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-2xl bg-slate-200/80 dark:bg-white/10 ${className}`} />
}

export function SkeletonCard() {
  return (
    <Panel className="space-y-4">
      <SkeletonBlock className="h-56" />
      <SkeletonBlock className="h-4 w-2/3" />
      <SkeletonBlock className="h-4 w-1/2" />
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-8 w-24" />
        <SkeletonBlock className="h-10 w-20" />
      </div>
    </Panel>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <Panel className="grid place-items-center py-16 text-center">
      <div className="max-w-md">
        <h3 className="text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
        {description && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>}
        {action && <div className="mt-6">{action}</div>}
      </div>
    </Panel>
  )
}

export function NavLinkButton({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10 ${className}`}
    >
      {children}
    </Link>
  )
}
