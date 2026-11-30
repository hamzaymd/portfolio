import { cn } from '../../lib/cn'

type SectionHeadingProps = {
  index: string
  kicker: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ index, kicker, title, description, className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between sm:gap-10',
        className,
      )}
    >
      <div>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-7 bg-accent/70" />
          <span className="label text-fg-2">
            <span className="text-accent">{index}</span>
            <span className="px-2 text-fg-3">/</span>
            {kicker}
          </span>
        </div>
        <h2 className="mt-4 text-[clamp(1.75rem,4.4vw,2.75rem)] text-fg">{title}</h2>
      </div>
      {description && (
        <p className="max-w-sm text-[13px] leading-relaxed text-fg-2">{description}</p>
      )}
    </div>
  )
}
