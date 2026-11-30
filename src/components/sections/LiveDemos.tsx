import { useState } from 'react'
import { demos, type Demo } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { Panel } from '../ui/Panel'
import { SectionHeading } from '../ui/SectionHeading'
import { LedBadge } from '../dots/LedBadge'
import { Button } from '../ui/Button'
import { DemoPreviewModal } from '../DemoPreviewModal'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'
import { GitHub, Play, Server } from '../icons'

export function LiveDemos() {
  const [selected, setSelected] = useState<Demo | null>(null)
  const { language, t } = useLanguage()

  return (
    <section id="projects" className="section" aria-label={t.demos.kicker}>
      <div className="shell">
        <div id="demos" className="scroll-mt-24">
          <SectionHeading
            index="01"
            kicker={t.demos.kicker}
            title={t.demos.title}
            description={t.demos.description}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {demos.map((demo, index) => (
            <Reveal key={demo.id} delay={index * 0.05} className="h-full">
              <Panel className="flex h-full flex-col">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface-2">
                  {demo.thumbnail && (
                    <img
                      src={demo.thumbnail}
                      alt={`${demo.title} — ${t.demos.preview}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-1/80 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="border border-line bg-bg/70 px-2 py-1 font-mono text-[9px] tracking-[0.18em] text-fg-2 uppercase backdrop-blur-sm">
                      D-{String(index + 1).padStart(2, '0')}
                    </span>
                    <LedBadge status={demo.status} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl leading-none text-fg">{demo.title}</h3>
                    {demo.repoUrl && (
                      <a
                        href={demo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${demo.title} — ${t.demos.repo}`}
                        title={t.demos.repo}
                        className="inline-flex size-7 shrink-0 items-center justify-center border border-line text-fg-3 transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        <GitHub className="size-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3 text-[12px] leading-relaxed text-fg-2">
                    {pick(demo.description, language)}
                  </p>

                  <ul
                    className="mt-4 flex flex-wrap gap-1.5"
                    aria-label={t.a11y.techStack(demo.title)}
                  >
                    {demo.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-line bg-surface-2 px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-fg-2 uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-fg-2 uppercase">
                      <Server className="size-3.5 shrink-0" />
                      {t.demos.hosted}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelected(demo)}
                      aria-haspopup="dialog"
                      aria-label={`${t.demos.preview} ${demo.title}`}
                      className="mt-3 w-full"
                    >
                      <Play className="size-3" />
                      {t.demos.preview}
                    </Button>
                  </div>
                </div>
              </Panel>
            </Reveal>
          ))}
        </div>

        <p className="mt-7 flex items-center gap-2 font-mono text-[9.5px] tracking-[0.12em] text-fg-2 uppercase">
          <Server className="size-3.5 shrink-0" />
          {t.demos.footerNote}
        </p>
      </div>

      {selected && <DemoPreviewModal demo={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
