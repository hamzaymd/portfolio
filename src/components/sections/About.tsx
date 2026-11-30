import { profile, timeline } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { Panel } from '../ui/Panel'
import { SectionHeading } from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'
import { ArrowRight, GitHub } from '../icons'

export function About() {
  const { language, t } = useLanguage()

  const systemRows = [
    [t.about.keys.name, profile.name],
    [t.about.keys.role, pick(profile.role, language)],
    [t.about.keys.location, pick(profile.location, language)],
    [t.about.keys.experience, pick(profile.experience, language)],
    [t.about.keys.focus, t.about.focusValue],
    [t.about.keys.status, t.status.available],
  ]

  return (
    <section id="about" className="section" aria-label={t.about.kicker}>
      <div className="shell">
        <SectionHeading
          index="04"
          kicker={t.about.kicker}
          title={t.about.title}
          description={t.about.description}
        />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            {profile.bio[language].map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mb-4 max-w-prose text-[13px] leading-relaxed text-fg-2"
              >
                {paragraph}
              </p>
            ))}

            <ul className="mt-6 space-y-2.5">
              {t.about.principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-[12px] text-fg-2">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_6px_var(--accent-glow)]"
                  />
                  {principle}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#contact">
                {t.about.workWithMe}
                <ArrowRight className="size-4" />
              </ButtonLink>

            </div>
          </div>

          <Reveal>
            <Panel className="overflow-hidden">
              <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-3 py-2.5">
                <div aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-fg-3/60" />
                  <span className="size-2 rounded-full bg-amber/70" />
                  <span className="size-2 rounded-full bg-accent/80" />
                </div>
                <span className="ml-1 font-mono text-[9px] tracking-[0.2em] text-fg-2 uppercase">
                  {t.about.systemTitle}
                </span>
                <span className="ml-auto font-mono text-[8.5px] tracking-[0.14em] text-fg-3 uppercase">
                  {t.about.tty}
                </span>
              </div>

              <div className="dot-grid-sm bg-bg/50 p-4 sm:p-5">
                <p className="font-mono text-[11px] text-accent">{t.about.whoami}</p>
                <dl className="mt-3 space-y-2.5">
                  {systemRows.map(([key, value]) => (
                    <div
                      key={key}
                      className="grid grid-cols-[82px_1fr] gap-3 sm:grid-cols-[96px_1fr]"
                    >
                      <dt className="pt-[1px] font-mono text-[9px] tracking-[0.16em] text-fg-3 uppercase">
                        {key}
                      </dt>
                      <dd className="text-[11.5px] leading-relaxed text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 border-t border-line pt-3">
                  <p className="flex flex-wrap items-center gap-2 text-[10.5px] text-fg-2">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-accent led-pulse" />
                    {t.about.accepting}
                    <span aria-hidden="true" className="text-fg-3">·</span>
                    {t.about.reply}
                  </p>
                </div>

                <p className="mt-4 font-mono text-[11px] text-accent" aria-hidden="true">
                  $ <span className="soft-pulse inline-block">▌</span>
                </p>
              </div>
            </Panel>
          </Reveal>
        </div>

        <div className="mt-14">
          <h3 className="font-mono text-[9.5px] tracking-[0.22em] text-fg-2 uppercase">
            {t.about.timeline}
          </h3>
          <ol className="mt-6 ml-[3px] border-l border-line">
            {timeline.map((entry) => (
              <li key={entry.year} className="relative pb-7 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-[5px] -left-[5px] grid size-[9px] place-items-center rounded-full border border-accent/50 bg-bg"
                >
                  <span className="size-[3px] rounded-full bg-accent" />
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-[13px] text-accent">{entry.year}</span>
                  <span className="text-[13px] text-fg">{pick(entry.title, language)}</span>
                </div>
                <p className="mt-1 max-w-xl text-[11.5px] leading-relaxed text-fg-2">
                  {pick(entry.detail, language)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
