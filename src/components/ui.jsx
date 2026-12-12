import { Link } from 'react-router-dom'

export function Button({ as: Component = 'button', variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-[var(--ink)] text-[var(--paper)] hover:opacity-85',
    secondary: 'bg-[var(--soft)] text-[var(--ink)] hover:opacity-85 border border-[var(--line)]',
    ghost: 'bg-transparent text-inherit hover:bg-soft',
    danger: 'bg-accent text-paper hover:bg-ink',
  }

  return (
    <Component
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

export function TextField({ label, className = '', helperText, ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      {label && <span className="text-sm font-medium text-muted">{label}</span>}
      <input
        className="w-full rounded-lg border border-line bg-card px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25"
        {...props}
      />
      {helperText && <p className="text-xs text-muted">{helperText}</p>}
    </label>
  )
}

export function TextAreaField({ label, className = '', helperText, ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      {label && <span className="text-sm font-medium text-muted">{label}</span>}
      <textarea
        className="min-h-28 w-full rounded-lg border border-line bg-card px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25"
        {...props}
      />
      {helperText && <p className="text-xs text-muted">{helperText}</p>}
    </label>
  )
}

export function SelectField({ label, className = '', children, ...props }) {
  return (
    <label className={`block space-y-2 ${className}`}>
      {label && <span className="text-sm font-medium text-muted">{label}</span>}
      <select
        aria-label={label}
        className="w-full rounded-lg border border-line bg-card px-4 py-3 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
        {...props}
      >
        {children}
      </select>
    </label>
  )
}

export function Panel({ className = '', children }) {
  return (
    <div className={`panel ${className}`}>
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">{eyebrow}</p>}
        <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'bg-soft text-muted',
    success: 'bg-ink text-paper',
    warning: 'bg-soft text-accent ring-1 ring-accent/40',
    danger: 'bg-accent text-paper',
    info: 'bg-card text-ink ring-1 ring-line',
  }

  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>{children}</span>
}

export function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-line/80 ${className}`} />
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
        <h3 className="text-xl font-bold text-ink">{title}</h3>
        {description && <p className="mt-2 text-sm text-muted">{description}</p>}
        {action && <div className="mt-6">{action}</div>}
      </div>
    </Panel>
  )
}

export function NavLinkButton({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:bg-soft ${className}`}
    >
      {children}
    </Link>
  )
}
