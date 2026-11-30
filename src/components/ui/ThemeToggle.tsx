import { useTheme } from '../../lib/themeContext'
import { cn } from '../../lib/cn'
import { useLanguage } from '../../lib/languageContext'

/** A physical switch: dark on the left, light on the right. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const { t } = useLanguage()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={t.a11y.theme}
      title={isLight ? t.a11y.themeToDark : t.a11y.themeToLight}
      onClick={toggle}
      className={cn(
        'group relative h-[26px] w-[50px] shrink-0 overflow-hidden border border-line bg-surface-2 transition-colors hover:border-line-strong',
        className,
      )}
    >
      <span aria-hidden="true" className="btn-dots absolute inset-0 text-fg-2" />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-px bg-line"
      />
      <span
        aria-hidden="true"
        className={cn(
          'switch-knob absolute top-1/2 size-[18px] -translate-y-1/2 border',
          isLight
            ? 'left-[27px] border-accent/60 bg-accent shadow-[0_0_10px_var(--accent-glow)]'
            : 'left-[3px] border-fg-2/50 bg-fg-2/60',
        )}
      />
    </button>
  )
}
