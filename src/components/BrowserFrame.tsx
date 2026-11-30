import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { IframeStage } from './IframeStage'
import { Expand, ExternalLink, Lock, Monitor, Smartphone, Tablet } from './icons'
import { useFullscreen } from '../lib/useFullscreen'
import { useLanguage } from '../lib/languageContext'
import { cn } from '../lib/cn'
import type { Website } from '../data/projects'

type Device = 'desktop' | 'tablet' | 'mobile'

/**
 * Dot-matrix browser chrome around a live iframe. The iframe is only mounted
 * once the frame is near the viewport; device widths are emulated by scaling a
 * fixed-width screen to the available space.
 *
 * `preview: 'screenshot'` (or a missing URL) renders a static image with no
 * network request, no device switch and no fullscreen action.
 */
export function BrowserFrame({ site }: { site: Website }) {
  const { t } = useLanguage()
  const [device, setDevice] = useState<Device>('desktop')
  const [available, setAvailable] = useState(0)
  const frameRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const inView = useInView(frameRef, { once: true, margin: '300px 0px' })
  const { isFullscreen, toggle } = useFullscreen(frameRef)

  const devices: Array<{
    id: Device
    label: string
    width: number
    icon: typeof Monitor
    displayHeight: number
  }> = [
    { id: 'desktop', label: t.websites.desktop, width: 1280, icon: Monitor, displayHeight: 500 },
    { id: 'tablet', label: t.websites.tablet, width: 768, icon: Tablet, displayHeight: 520 },
    { id: 'mobile', label: t.websites.mobile, width: 390, icon: Smartphone, displayHeight: 560 },
  ]

  const hasUrl = Boolean(site.url)
  const isLive = site.preview === 'embed' && hasUrl
  const config = devices.find((item) => item.id === device) ?? devices[0]
  const scale = available > 0 ? Math.min(1, available / config.width) : 1
  const displayHeight = isFullscreen ? 9999 : config.displayHeight

  useEffect(() => {
    const element = viewportRef.current
    if (!element) return
    const observer = new ResizeObserver((entries) => {
      setAvailable(entries[0]?.contentRect.width ?? 0)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const screenStyle: CSSProperties = {
    width: config.width,
    height: isFullscreen ? '100%' : displayHeight / scale,
    transform: `translateX(-50%) scale(${scale})`,
    transformOrigin: 'top center',
  }

  return (
    <div
      ref={frameRef}
      className="border border-line bg-surface-1 shadow-[0_24px_80px_-60px_var(--accent-glow)]"
    >
      {/* title bar */}
      <div className="flex items-center gap-3 border-b border-line px-3 py-2.5">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-fg-3/60" />
          <span className="size-2 rounded-full bg-amber/70" />
          <span className="size-2 rounded-full bg-accent/80" />
        </div>
        <span className="hidden min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-fg-2 uppercase sm:flex">
          <span aria-hidden="true" className="size-1.5 bg-accent" />
          <span className="truncate">{site.title}</span>
        </span>

        {!isLive && (
          <span className="ml-auto border border-amber/25 bg-amber-soft px-2 py-1 font-mono text-[8px] tracking-[0.16em] text-amber uppercase">
            {t.websites.screenshot}
          </span>
        )}

        {isLive && (
          <div
            className="ml-auto flex items-center gap-1"
            role="group"
            aria-label={t.websites.previewWidth}
          >
            {devices.map((item) => {
              const Icon = item.icon
              const isActive = item.id === device
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={t.websites.previewSize(item.label, item.width)}
                  aria-pressed={isActive}
                  title={`${item.label} · ${item.width}px`}
                  onClick={() => setDevice(item.id)}
                  className={cn(
                    'inline-flex size-7 items-center justify-center border transition-colors',
                    isActive
                      ? 'border-accent/50 bg-accent-soft text-accent'
                      : 'border-transparent text-fg-3 hover:text-fg',
                  )}
                >
                  <Icon className="size-3.5" />
                </button>
              )
            })}
            <span className="ml-2 hidden font-mono text-[9px] tracking-[0.16em] text-fg-3 uppercase md:inline">
              {config.width}px
            </span>
          </div>
        )}
      </div>

      {/* address bar */}
      <div className="flex items-center gap-2 border-b border-line bg-surface-2/70 px-3 py-2">
        {site.url ? (
          <Lock className="size-3 shrink-0 text-fg-3" />
        ) : (
          <Monitor className="size-3 shrink-0 text-fg-3" />
        )}
        <div
          aria-label={t.websites.address}
          className="flex h-6 min-w-0 flex-1 items-center border border-line bg-bg/70 px-2"
        >
          <span className="truncate font-mono text-[10px] text-fg-2">
            {site.url ?? t.websites.screenshotNote}
          </span>
        </div>
        {site.url && (
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.a11y.openNewTab(site.title)}
            title={t.websites.visit}
            className="inline-flex size-7 shrink-0 items-center justify-center border border-line text-fg-2 transition-colors hover:border-accent/60 hover:text-accent"
          >
            <ExternalLink className="size-3.5" />
          </a>
        )}
        {isLive && (
          <button
            type="button"
            onClick={toggle}
            aria-label={
              isFullscreen
                ? t.a11y.exitFullscreen(site.title)
                : t.a11y.fullscreen(site.title)
            }
            title={isFullscreen ? t.a11y.exitFullscreen(site.title) : t.a11y.fullscreen(site.title)}
            className="inline-flex size-7 shrink-0 items-center justify-center border border-line text-fg-2 transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Expand className="size-3.5" />
          </button>
        )}
      </div>

      {/* screen */}
      <div
        ref={viewportRef}
        className={cn(
          'relative w-full overflow-hidden bg-bg dot-grid-sm',
          isFullscreen && isLive ? 'h-[calc(100vh-92px)]' : '',
        )}
        style={isFullscreen && isLive ? undefined : { height: config.displayHeight }}
      >
        {!isLive && site.thumbnail && (
          <img
            src={site.thumbnail}
            alt={t.websites.screenshotAlt(site.title)}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        )}

        {isLive && (
          <div className="absolute top-0 left-1/2" style={screenStyle}>
            {inView ? (
              <IframeStage
                url={site.url ?? ''}
                title={site.title}
                embeddable={site.embeddable}
                thumbnail={site.thumbnail}
                showExternalLink={false}
              />
            ) : (
              <div className="relative h-full w-full overflow-hidden bg-surface-2">
                {site.thumbnail && (
                  <img
                    src={site.thumbnail}
                    alt={t.websites.screenshotAlt(site.title)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-55"
                  />
                )}
                <div className="absolute inset-0 grid place-items-center bg-bg/40">
                  <span className="label">{t.websites.previewLoads}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
