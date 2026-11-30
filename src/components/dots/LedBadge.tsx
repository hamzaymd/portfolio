import { cn } from '../../lib/cn'
import { useLanguage } from '../../lib/languageContext'
import type { ProjectStatus } from '../../data/projects'

type LedBadgeProps = {
  status: ProjectStatus
  label?: string
  className?: string
}

const statusConfig: Record<
  ProjectStatus,
  { dot: string; pill: string; animate: string }
> = {
  production: {
    dot: 'bg-accent shadow-[0_0_8px_var(--accent-glow)]',
    pill: 'border-accent/25 bg-accent-soft text-accent',
    animate: 'led-pulse',
  },
  development: {
    dot: 'bg-amber shadow-[0_0_8px_var(--amber-soft)]',
    pill: 'border-amber/25 bg-amber-soft text-amber',
    animate: 'led-pulse',
  },
  offline: {
    dot: 'bg-fg-3',
    pill: 'border-line bg-surface-2 text-fg-2',
    animate: '',
  },
  testing: {
  dot: 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.45)]',
  pill: 'border-sky-400/25 bg-sky-400/10 text-sky-400',
  animate: 'led-pulse',
},
}

/** Small status pill with a glowing LED. */
export function LedBadge({ status, label, className }: LedBadgeProps) {
  const { t } = useLanguage()
  const config = statusConfig[status]
  return (
    <span
      data-status={status}
      className={cn(
        'inline-flex items-center gap-2 border px-2.5 py-1 text-[10px] leading-none font-medium tracking-[0.14em] uppercase',
        config.pill,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('block size-1.5 rounded-full', config.dot, config.animate)}
      />
      {label ?? t.status[status]}
    </span>
  )
}
