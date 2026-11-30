import { useLanguage } from '../../lib/languageContext'
import { cn } from '../../lib/cn'
import type { Language } from '../../i18n/types'

const options: Language[] = ['en', 'fr']

export function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={cn(
        'inline-flex h-[26px] shrink-0 items-center border border-line bg-surface-2 p-[2px]',
        className,
      )}
    >
      {options.map((option) => {
        const isActive = option === language
        const label = option === 'en' ? t.a11y.english : t.a11y.french
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            aria-label={label}
            aria-pressed={isActive}
            title={label}
            className={cn(
              'h-full px-[7px] font-mono text-[9px] font-medium tracking-[0.08em] uppercase transition-colors',
              isActive ? 'bg-accent text-accent-ink' : 'text-fg-2 hover:text-fg',
            )}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
