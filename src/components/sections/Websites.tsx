import { websites } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'
import { LedBadge } from '../dots/LedBadge'
import { BrowserFrame } from '../BrowserFrame'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'
import { ExternalLink } from '../icons'
import { ScreenshotGallery } from '../ScreenshotGallery'


export function Websites() {
  const { language, t } = useLanguage()

  return (
    <section id="websites" className="section" aria-label={t.websites.kicker}>
      <div className="shell">
        <SectionHeading
          index="02"
          kicker={t.websites.kicker}
          title={t.websites.title}
          description={t.websites.description}
        />

        <div className="space-y-14 xl:space-y-20">
          {websites.map((site, index) => (
            <Reveal key={site.id}>
              <article>
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-fg-3 uppercase">
                        W-{String(index + 1).padStart(2, '0')}
                      </span>
                      <LedBadge status={site.status} />
                    </div>
                    <h3 className="mt-1 font-display text-[clamp(1.35rem,2.6vw,1.8rem)] text-fg">
                      {site.title}
                    </h3>
                    {site.url && (
                      <p className="mt-1 font-mono text-[9.5px] tracking-[0.12em] text-fg-3">
                        {site.url.replace(/^https?:\/\//, '')}
                      </p>
                    )}
                  </div>
                  <ul
                    className="flex flex-wrap gap-1.5"
                    aria-label={t.a11y.techStack(site.title)}
                  >
                    {site.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-line bg-surface-1 px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-fg-2 uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {site.preview === 'screenshot' && site.screenshots?.length ? (
                  <ScreenshotGallery images={site.screenshots} title={site.title} />
                ) : (
                  <BrowserFrame site={site} />
                )}

                <div className="mt-4 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-start sm:justify-between">
                  <p className="max-w-2xl text-[12px] leading-relaxed text-fg-2">
                    {pick(site.description, language)}
                  </p>
                  {site.url && (
                    <ButtonLink
                      href={site.url}
                      target="_blank"
                      variant="outline"
                      size="sm"
                      aria-label={t.a11y.openNewTab(site.title)}
                      className="shrink-0 self-start"
                    >
                      {t.websites.visit}
                      <ExternalLink className="size-3.5" />
                    </ButtonLink>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
