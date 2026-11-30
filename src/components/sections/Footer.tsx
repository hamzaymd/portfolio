import { profile, socials, type SocialId } from '../../data/site'
import { formatUtcStamp } from '../../lib/format'
import { scrollToSection } from '../../lib/useScrollSpy'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'
import { DotDivider } from '../dots/DotDivider'
import { ArrowUp, GitHub, LinkedIn, Mail } from '../icons'
import { cn } from '../../lib/cn'

const socialIcons: Record<SocialId, typeof GitHub> = {
  github: GitHub,
  linkedin: LinkedIn,
  email: Mail,
}

export function Footer() {
  const { language, t } = useLanguage()
  const buildTime =
    typeof __BUILD_TIME__ === 'string' ? __BUILD_TIME__ : new Date().toISOString()

  return (
    <footer className="border-t border-line bg-bg/60">
      <div className="shell py-10">
        <DotDivider label={t.footer.eof} />

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-lg text-fg">
              {profile.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-1 text-[11px] text-fg-2">
              © {new Date().getFullYear()} {profile.name}. {t.footer.builtWith}
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <div className="flex items-center gap-2">
              {socials.map((social) => {
                const Icon = socialIcons[social.id]
                const external = social.href.startsWith('http')
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={t.social[social.id]}
                    title={t.social[social.id]}
                    className="inline-flex size-8 items-center justify-center border border-line text-fg-2 transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Icon className="size-3.5" />
                  </a>
                )
              })}
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="group ml-1 inline-flex h-8 items-center gap-2 border border-line px-2.5 font-mono text-[9px] tracking-[0.16em] text-fg-2 uppercase transition-colors hover:border-accent/60 hover:text-accent"
              >
                {t.a11y.backToTop}
                <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
              </button>
            </div>

            <p
              className={cn(
                'font-mono text-[8.5px] tracking-[0.16em] text-fg-3 uppercase',
                'md:text-right',
              )}
            >
              {t.footer.lastDeployed} {formatUtcStamp(buildTime)}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <p className="font-mono text-[8.5px] tracking-[0.16em] text-fg-3 uppercase">
            {pick(profile.location, language)} · {pick(profile.role, language)}
          </p>
          <p className="font-mono text-[8.5px] tracking-[0.16em] text-fg-3 uppercase">
            {t.footer.version}
          </p>
        </div>
      </div>
    </footer>
  )
}
