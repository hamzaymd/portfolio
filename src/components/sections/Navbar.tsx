import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { navItems, sectionIds, socials, type SocialId } from '../../data/site'
import { useScrollSpy, scrollToSection } from '../../lib/useScrollSpy'
import { useLockBodyScroll } from '../../lib/useLockBodyScroll'
import { useFocusTrap } from '../../lib/useFocusTrap'
import { useLanguage } from '../../lib/languageContext'
import { cn } from '../../lib/cn'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'
import { LanguageToggle } from '../ui/LanguageToggle'
import { DotMatrixClock } from '../dots/DotMatrixClock'
import { DotMatrixText } from '../dots/DotMatrixText'
import { IconButton } from '../ui/Button'
import { ChevronRight, Close, GitHub, LinkedIn, Mail, Menu } from '../icons'

const socialIcons: Record<SocialId, typeof GitHub> = {
  github: GitHub,
  linkedin: LinkedIn,
  email: Mail,
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(sectionIds)
  const reducedMotion = useReducedMotion()
  const { t } = useLanguage()
  const menuRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(open)
  useFocusTrap(menuRef, open)

  /* Deep links such as /#contact should land in the right place. */
  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    if (!id) return
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const go = (event: MouseEvent<HTMLAnchorElement>, section: string) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(section)
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/65">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav aria-label={t.a11y.primaryNav} className="hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-6">
              {navItems.map((item) => {
                const section = item.target ?? item.id
                const isActive = item.id === active || item.match?.includes(active)
                return (
                  <li key={item.id}>
                    <a
                      href={`#${section}`}
                      onClick={(event) => go(event, section)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative inline-block py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors xl:tracking-[0.18em]',
                        isActive ? 'text-accent' : 'text-fg-2 hover:text-fg',
                      )}
                    >
                      {t.nav[item.id]}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -bottom-0.5 left-0 h-px w-full bg-accent transition-opacity duration-200',
                          isActive ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2.5 border border-line bg-surface-1/70 px-2.5 py-1.5 xl:flex">
              <span className="font-mono text-[8px] tracking-[0.2em] text-fg-3 uppercase">
                {t.hero.localShort}
              </span>
              <DotMatrixClock
                cell={3}
                format="24h"
                showSeconds={false}
                label={t.hero.localTime}
                className="w-[87px]"
              />
            </div>

            <LanguageToggle />
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.a11y.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-9 items-center justify-center border border-line text-fg-2 transition-colors hover:border-accent/60 hover:text-accent lg:hidden"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label={t.a11y.menu}
              className="fixed inset-0 z-[70] flex flex-col bg-bg lg:hidden"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid-bg opacity-50" />

              <div className="shell relative flex h-16 shrink-0 items-center justify-between border-b border-line">
                <Logo />
                <IconButton
                  label={t.a11y.closeMenu}
                  onClick={() => setOpen(false)}
                  autoFocus
                  data-autofocus
                >
                  <Close className="size-4" />
                </IconButton>
              </div>

              <nav
                aria-label={t.a11y.mobileNav}
                className="shell relative min-h-0 flex-1 overflow-y-auto py-8"
              >
                <ul className="flex flex-col">
                  {navItems.map((item, index) => {
                    const section = item.target ?? item.id
                    return (
                      <li key={item.id} className="border-b border-line/70">
                        <a
                          href={`#${section}`}
                          onClick={(event) => go(event, section)}
                          className="group flex items-center justify-between gap-4 py-4"
                        >
                          <span className="flex items-center gap-4">
                            <span aria-hidden="true" className="label w-5 text-fg-3">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="text-fg transition-colors group-hover:text-accent">
                              <span className="sr-only">{t.nav[item.id]}</span>
                              <DotMatrixText
                                text={t.nav[item.id].toUpperCase()}
                                dotPx={4}
                                color="currentColor"
                                label=""
                              />
                            </span>
                          </span>
                          <ChevronRight className="size-4 shrink-0 text-fg-3 transition-colors group-hover:text-accent" />
                        </a>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {socials.map((social) => {
                      const Icon = socialIcons[social.id]
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target={social.href.startsWith('http') ? '_blank' : undefined}
                          rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          aria-label={t.social[social.id]}
                          className="inline-flex size-9 items-center justify-center border border-line text-fg-2 transition-colors hover:border-accent/60 hover:text-accent"
                        >
                          <Icon className="size-4" />
                        </a>
                      )
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <LanguageToggle />
                    <ThemeToggle />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="label">{t.status.available}</span>
                  <div className="text-fg-3">
                    <DotMatrixText text={t.hero.openToWork} dotPx={3.2} label="" glow={false} />
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
