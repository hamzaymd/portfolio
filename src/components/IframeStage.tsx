
import { useEffect, useState } from 'react'
import { DotLoader } from './dots/DotLoader'
import { Button, ButtonLink } from './ui/Button'
import { Alert, ExternalLink } from './icons'
import { useLanguage } from '../lib/languageContext'
import { cn } from '../lib/cn'

type IframeStageProps = {
  url: string
  title: string
  embeddable: boolean
  thumbnail?: string
  className?: string
  hint?: string
  showExternalLink?: boolean
}

type Status = 'loading' | 'loaded' | 'blocked'
type BlockReason = 'embed' | 'mixed' | 'timeout' | 'unreachable' | 'error'

const LOAD_TIMEOUT = 8000
const MAX_AUTO_RETRIES = 2
const RETRY_DELAY = 2000

function isMixedContent(url: string) {
  return typeof window !== 'undefined' &&
    window.location.protocol === 'https:' &&
    url.startsWith('http://')
}

export function IframeStage({
  url,
  title,
  embeddable,
  thumbnail,
  className,
  hint,
  showExternalLink = true,
}: IframeStageProps) {
  const { t } = useLanguage()
  const mixed = isMixedContent(url)

  const [status, setStatus] = useState<Status>(() =>
    !embeddable || mixed ? 'blocked' : 'loading',
  )

  const [reason, setReason] = useState<BlockReason>(() => {
    if (mixed) return 'mixed'
    return embeddable ? 'timeout' : 'embed'
  })

  const [attempt, setAttempt] = useState(0)
  const [retries, setRetries] = useState(0)

  // Automatic retry when the iframe takes too long to load.
  useEffect(() => {
    if (status !== 'loading') return

    const timer = window.setTimeout(() => {
      if (retries < MAX_AUTO_RETRIES) {
        window.setTimeout(() => {
          setRetries((value) => value + 1)
          setAttempt((value) => value + 1)
        }, RETRY_DELAY)
      } else {
        setReason('timeout')
        setStatus('blocked')
      }
    }, LOAD_TIMEOUT)

    return () => window.clearTimeout(timer)
  }, [status, attempt, retries])

  const retry = () => {
    setReason('timeout')
    setRetries(0)
    setAttempt((value) => value + 1)
    setStatus('loading')
  }

  const handleLoadError = () => {
    if (retries < MAX_AUTO_RETRIES) {
      setRetries((value) => value + 1)
      setAttempt((value) => value + 1)
    } else {
      setReason('error')
      setStatus('blocked')
    }
  }

  const showFrame = status === 'loading' || status === 'loaded'

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-surface-2', className)}>
      {showFrame && (
        <iframe
          key={attempt}
          src={url}
          title={`${title} — ${t.demos.preview}`}
          loading="eager"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation"
          referrerPolicy="no-referrer-when-downgrade"
          allow="fullscreen"
          onLoad={() => setStatus('loaded')}
          onError={handleLoadError}
          className={cn(
            'h-full w-full border-0 bg-white transition-opacity duration-500',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}

      {status === 'loading' && (
        <div className="absolute inset-0 grid place-items-center bg-surface-1">
          <DotLoader label={t.iframe.connecting} />
        </div>
      )}

      {status === 'blocked' && (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-5 py-8 text-center">
          {thumbnail && (
            <img
              src={thumbnail}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
            />
          )}

          <div aria-hidden="true" className="dot-fade absolute inset-0" />
          <div className="absolute inset-0 bg-surface-1/60" />

          <div className="relative z-10 flex max-w-sm flex-col items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-amber/30 bg-amber-soft px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-amber uppercase">
              <Alert className="size-3" />
              {t.iframe.blocked}
            </span>

            <p className="font-display text-lg leading-tight text-fg">
              {t.iframe.blockedTitle}
            </p>

            <p className="text-[11px] leading-relaxed text-fg-2">
              {t.iframe.reasons[reason]}
            </p>

            {hint && (
              <p className="font-mono text-[10px] tracking-[0.14em] text-fg-2/80 uppercase">
                {hint}
              </p>
            )}

            {(showExternalLink || embeddable) && (
              <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                {showExternalLink && (
                  <ButtonLink
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                    className="w-auto"
                  >
                    <ExternalLink className="size-3.5" />
                    {t.iframe.open}
                  </ButtonLink>
                )}

                {embeddable && (
                  <Button variant="outline" size="sm" onClick={retry}>
                    <i className="fas fa-redo-alt mr-1" />
                    {t.iframe.retry}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
