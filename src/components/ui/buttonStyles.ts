import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-accent bg-accent text-accent-ink shadow-[0_10px_34px_-18px_var(--accent-glow)] hover:-translate-y-px hover:shadow-[0_14px_40px_-14px_var(--accent-glow)]',
  outline:
    'border-line bg-transparent text-fg hover:border-accent/60 hover:text-accent',
  ghost: 'border-transparent bg-transparent text-fg-2 hover:text-accent',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[10px]',
  md: 'h-11 px-5 text-[11px]',
  lg: 'h-12 px-6 text-[11px]',
}

export function buttonStyles(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return cn(
    'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden border font-mono font-medium uppercase tracking-[0.16em] transition-[color,background-color,border-color,box-shadow,transform] duration-200 select-none disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
  )
}
