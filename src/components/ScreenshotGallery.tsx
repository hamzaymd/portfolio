type Props = {
  images: string[]
  title: string
}

export function ScreenshotGallery({ images, title }: Props) {
  if (!images.length) return null

  const [hero, ...rest] = images
  const stacked = rest.slice(0, 2)   // two smaller ones on the right
  const extra = rest.slice(2)        // optional 4th+, full-width below

  return (
    <div className="border border-line bg-surface-1">
      {/* Fake browser bar to match BrowserFrame's look */}
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-fg-3/40" />
        <span className="size-2 rounded-full bg-fg-3/40" />
        <span className="size-2 rounded-full bg-fg-3/40" />
        <span className="ml-3 truncate font-mono text-[9px] tracking-[0.12em] text-fg-3 uppercase">
          {title}
        </span>
      </div>

      <div className="p-2">
        {/* Hero (left) + 2 stacked (right) */}
        <div className="flex flex-col gap-2 md:flex-row">
          {/* Left: large */}
          <div className="aspect-[16/10] overflow-hidden border border-line bg-surface-2 md:w-3/5">
            <img
              src={hero}
              alt={`${title} — screenshot 1 of ${images.length}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Right: two smaller, stacked, same total height as the hero */}
          <div className="flex flex-col gap-2 md:w-2/5">
            {stacked.map((src, i) => (
              <div
                key={src}
                className="flex-1 overflow-hidden border border-line bg-surface-2"
              >
                <img
                  src={src}
                  alt={`${title} — screenshot ${i + 2} of ${images.length}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Optional 4th (or more) — full width below */}
        {extra.map((src, i) => (
          <div
            key={src}
            className="mt-2 aspect-[16/9] overflow-hidden border border-line bg-surface-2"
          >
            <img
              src={src}
              alt={`${title} — screenshot ${i + 4} of ${images.length}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  )
}