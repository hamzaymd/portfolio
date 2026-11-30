import { useEffect, useState } from 'react'
import { profile } from '../../data/site'
import { formatDisplayDate, timezoneOffset } from '../../lib/format'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'
import { DotMatrixText, DotTicker } from '../dots/DotMatrixText'
import { DotMatrixClock } from '../dots/DotMatrixClock'
import { LedBadge } from '../dots/LedBadge'
import { Panel } from '../ui/Panel'
import { ButtonLink } from '../ui/Button'
import { ArrowRight, Clock, Play, Server } from '../icons'

export function Hero() {
  const showSeconds = useMediaQuery('(min-width: 640px)')
  const { language, t } = useLanguage()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden pt-10 pb-14 sm:pt-14 lg:pt-20 lg:pb-20"
    >
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <LedBadge status="production" label={t.status.available} />
          <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-fg-2 uppercase sm:flex">
            <span aria-hidden="true" className="size-1.5 bg-accent" />
            {t.hero.portfolio}
          </span>
        </div>

        <div className="mt-10 grid items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="label">{t.hero.greeting}</p>
            <h1 className="mt-4">
              <span className="sr-only">
                {profile.name} — {pick(profile.role, language)}
              </span>
              <DotMatrixText
                text={profile.name.toUpperCase()}
                animate="boot"
                label=""
                width="100%"
                className="max-w-[36rem]"
              />
            </h1>
            <h2 className="mt-6 font-display text-[clamp(1.65rem,4.2vw,2.6rem)] leading-[1.1] text-fg">
              {t.hero.roleHeadline}
            </h2>
            <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-fg-2 sm:text-sm">
              {pick(profile.tagline, language)}
            </p>

            <div className="mt-8 flex items-center gap-4 border-y border-line py-3.5">
              <span className="label shrink-0 text-accent">{t.hero.now}</span>
              <span aria-hidden="true" className="h-3 w-px shrink-0 bg-line" />
              <DotTicker
                text={t.hero.ticker}
                dotPx={3.1}
                duration={30}
                className="min-w-0 flex-1"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#demos" size="lg">
                <Play className="size-3.5" />
                {t.hero.viewDemos}
              </ButtonLink>
              <ButtonLink href="#contact" variant="outline" size="lg">
                {t.hero.contact}
                <ArrowRight className="size-4" />
              </ButtonLink>
            </div>

          </div>

          <div className="min-w-0">
            <Panel className="bg-surface-1/85 p-4 backdrop-blur-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[9.5px] tracking-[0.2em] text-fg-2 uppercase">
                  <Clock className="size-3.5" />
                  {t.hero.localTime}
                </span>
                <LedBadge status="production" label={t.status.online} />
              </div>

              <div className="mt-4 border border-line bg-bg/60 p-3 dot-grid-sm sm:p-4">
                <DotMatrixClock
                  format="24h"
                  showSeconds={showSeconds}
                  maxCell={22}
                  label={t.hero.localTime}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[9px] tracking-[0.12em] text-fg-2 uppercase">
                <span>{formatDisplayDate(now, language)}</span>
                <span>{timezoneOffset(now)}</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-px border border-line bg-line">
                <div className="bg-surface-1 p-3">
                  <span className="font-mono text-[8.5px] tracking-[0.18em] text-fg-3 uppercase">
                    {t.hero.status}
                  </span>
                  <p className="mt-1 flex items-center gap-2 text-[11px] text-fg">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent led-pulse" />
                    {t.hero.available}
                  </p>
                </div>
                <div className="bg-surface-1 p-3">
                  <span className="font-mono text-[8.5px] tracking-[0.18em] text-fg-3 uppercase">
                    {t.hero.hosting}
                  </span>
                  <p className="mt-1 flex items-center gap-2 text-[11px] text-fg">
                    <Server className="size-3" />
                    {t.hero.vpsDocker}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[8.5px] tracking-[0.16em] text-fg-3 uppercase">
                <span>{t.hero.displayUnit}</span>
                <span>{t.hero.dotMatrix}</span>
              </div>
            </Panel>

            <p className="mt-4 flex items-center gap-2 font-mono text-[9.5px] tracking-[0.14em] text-fg-3 uppercase">
              <DotMatrixText text="•" dotPx={2.5} label="" glow={false} color="var(--accent)" />
              {t.hero.clockNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
