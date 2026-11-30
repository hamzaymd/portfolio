import { cn } from '../../lib/cn'

type DotProgressProps = {
  /** 0–100 */
  value: number
  dots?: number
  size?: 'sm' | 'md'
  label: string
  className?: string
}

const sizes = {
  sm: { dot: 4, gap: 3 },
  md: { dot: 6, gap: 4 },
}

/** A dot meter: filled LED dots against faint empty ones. */
export function DotProgress({ value, dots = 10, size = 'md', label, className }: DotProgressProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const filled = Math.round((clamped / 100) * dots)
  const config = sizes[size]

  return (
    <div
      className={cn('flex items-center', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      style={{ gap: config.gap }}
    >
      {Array.from({ length: dots }).map((_, index) => {
        const isOn = index < filled
        return (
          <span
            key={index}
            aria-hidden="true"
            className={cn(
              'block rounded-full transition-colors duration-300',
              isOn ? 'bg-accent' : 'bg-fg/10',
            )}
            style={{
              width: config.dot,
              height: config.dot,
              boxShadow: isOn ? '0 0 6px var(--accent-glow)' : undefined,
            }}
          />
        )
      })}
    </div>
  )
}
