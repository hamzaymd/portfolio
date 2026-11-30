import { DotMatrixText } from '../dots/DotMatrixText'
import { cn } from '../../lib/cn'
import { profile } from '../../data/site'
import { useLanguage } from '../../lib/languageContext'

export function Logo({ className }: { className?: string }) {
  const { t } = useLanguage()
  const initial = profile.name.slice(0, 1).toUpperCase()

  return (
    <a
      href="#home"
      aria-label={t.a11y.homeLink(profile.name)}
      className={cn('group inline-flex items-center gap-2.5', className)}
    >
      <span className="grid size-8 place-items-center border border-line bg-surface-2 transition-colors group-hover:border-accent/50">
        <DotMatrixText text={initial} dotPx={3} offDots={false} label="" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] tracking-[0.16em] text-fg">
          {profile.name.toUpperCase()}<span className="text-accent">.</span>
        </span>
        <span className="mt-1 font-mono text-[8px] tracking-[0.24em] text-fg-2">
          FULL STACK
        </span>
      </span>
    </a>
  )
}
