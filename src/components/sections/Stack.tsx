import { stackGroups } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { Panel } from '../ui/Panel'
import { SectionHeading } from '../ui/SectionHeading'
import { DotDivider } from '../dots/DotDivider'
import { DotMatrixText } from '../dots/DotMatrixText'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'

export function Stack() {
  const { language, t } = useLanguage()

  return (
    <section id="stack" className="section" aria-label={t.stack.kicker}>
      <div className="shell">
        <SectionHeading
          index="03"
          kicker={t.stack.kicker}
          title={t.stack.title}
          description={t.stack.description}
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stackGroups.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 0.04} className="h-full">
              <Panel className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg leading-none text-fg">
                      {pick(group.label, language)}
                    </h3>
                    <p className="mt-1.5 font-mono text-[9px] tracking-[0.14em] text-fg-2 uppercase">
                      {pick(group.note, language)}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] tracking-[0.16em] text-fg-3">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                </div>

                <DotDivider className="my-4" />

                <ul className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="group/tech flex items-center gap-2 border border-line bg-surface-2/60 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-fg-2 transition-colors hover:border-accent/50 hover:bg-accent-soft hover:text-fg"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-fg-3 transition-colors group-hover/tech:bg-accent group-hover/tech:shadow-[0_0_6px_var(--accent-glow)]"
                      />
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center gap-2 pt-5 font-mono text-[8.5px] tracking-[0.16em] text-fg-3 uppercase">
                  <span aria-hidden="true" className="size-1 bg-accent/80" />
                  {t.stack.technologies(group.skills.length)}
                </div>
              </Panel>
            </Reveal>
          ))}

          <Reveal delay={0.2} className="h-full">
            <Panel className="flex h-full flex-col p-5">
              <div>
                <h3 className="font-display text-lg leading-none text-fg">
                  {t.stack.approachTitle}
                </h3>
                <p className="mt-1.5 font-mono text-[9px] tracking-[0.14em] text-fg-2 uppercase">
                  {t.stack.approachNote}
                </p>
              </div>

              <DotDivider className="my-4" />

              <ul className="space-y-3.5">
                {t.stack.approach.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[12px] text-fg-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_6px_var(--accent-glow)]"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                <DotMatrixText text={t.stack.sysOk} dotPx={2.6} label="" glow={false} />
                <span className="font-mono text-[8.5px] tracking-[0.16em] text-fg-3 uppercase">
                  {t.stack.note}
                </span>
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
