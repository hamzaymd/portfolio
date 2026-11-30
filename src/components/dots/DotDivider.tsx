import { cn } from '../../lib/cn'

type DotDividerProps = {
  className?: string
  /** Optional label rendered between two dot runs. */
  label?: string
}

/** A row of dots used as a section or footer divider. */
export function DotDivider({ className, label }: DotDividerProps) {
  if (!label) {
    return <div aria-hidden="true" className={cn('dot-divider', className)} />
  }

  return (
    <div className={cn('flex items-center gap-4', className)} role="separator">
      <span aria-hidden="true" className="dot-divider flex-1" />
      <span className="label shrink-0 text-fg-2">{label}</span>
      <span aria-hidden="true" className="dot-divider flex-1" />
    </div>
  )
}
