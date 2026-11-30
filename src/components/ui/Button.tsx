import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { buttonStyles, type ButtonSize, type ButtonVariant } from './buttonStyles'

function Contents({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="btn-dots absolute inset-0" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonStyles(variant, size), className)} {...props}>
      <Contents>{children}</Contents>
    </button>
  )
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(buttonStyles(variant, size), className)}
      target={target}
      rel={target === '_blank' ? (rel ?? 'noopener noreferrer') : rel}
      {...props}
    >
      <Contents>{children}</Contents>
    </a>
  )
}

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Required accessible name; icon buttons have no visible text. */
  label: string
  variant?: 'outline' | 'ghost'
}

export function IconButton({ label, variant = 'outline', className, children, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-9 items-center justify-center border transition-colors duration-200',
        variant === 'outline'
          ? 'border-line bg-surface-1 text-fg-2 hover:border-accent/60 hover:text-accent'
          : 'border-transparent text-fg-2 hover:text-accent',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
