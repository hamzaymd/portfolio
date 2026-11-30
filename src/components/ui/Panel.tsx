import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

function CornerMarks() {
  const base =
    'pointer-events-none absolute z-20 h-2.5 w-2.5 border-fg/20 transition-colors duration-300 group-hover:border-accent/70 group-focus-within:border-accent/70'
  return (
    <>
      <span aria-hidden="true" className={cn(base, '-top-px -left-px border-t border-l')} />
      <span aria-hidden="true" className={cn(base, '-top-px -right-px border-t border-r')} />
      <span aria-hidden="true" className={cn(base, '-bottom-px -left-px border-b border-l')} />
      <span aria-hidden="true" className={cn(base, '-right-px -bottom-px border-r border-b')} />
    </>
  )
}

type PanelProps = HTMLAttributes<HTMLDivElement> & {
  hover?: boolean
  scanlines?: boolean
}

/** Thin-bordered surface with registration marks and a hover scanline mask. */
export function Panel({
  children,
  className,
  hover = true,
  scanlines = true,
  ...props
}: PanelProps) {
  return (
    <div
      className={cn(
        'group relative min-w-0 border border-line bg-surface-1',
        hover && 'transition-colors duration-300 hover:border-line-strong',
        className,
      )}
      {...props}
    >
      {scanlines && (
        <span aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 z-10" />
      )}
      <CornerMarks />
      {children}
    </div>
  )
}
