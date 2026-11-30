import { cn } from '../../lib/cn'

type DotLoaderProps = {
  label?: string
  className?: string
  dotSize?: number
}

/** Three-by-three dot grid with a wave, used while iframes load. */
export function DotLoader({ label = 'Loading', className, dotSize = 6 }: DotLoaderProps) {
  return (
    <div
      className={cn('flex flex-col items-center justify-center gap-3', className)}
      role="status"
      aria-live="polite"
    >
      <div className="grid grid-cols-3" style={{ gap: dotSize * 0.7 }} aria-hidden="true">
        {Array.from({ length: 9 }).map((_, index) => {
          const row = Math.floor(index / 3)
          const column = index % 3
          return (
            <span
              key={index}
              className="loader-dot block rounded-full bg-accent"
              style={{
                width: dotSize,
                height: dotSize,
                animationDelay: `${(column + row) * 90}ms`,
                boxShadow: '0 0 8px var(--accent-glow)',
              }}
            />
          )
        })}
      </div>
      <span className="label">{label}</span>
    </div>
  )
}
