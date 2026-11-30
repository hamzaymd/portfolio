import { Outlet } from '@tanstack/react-router'
import { DotGridBackground } from '../dots/DotGridBackground'
import { Navbar } from '../sections/Navbar'
import { Footer } from '../sections/Footer'
import { useLanguage } from '../../lib/languageContext'

export function RootLayout() {
  const { t } = useLanguage()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:border focus:border-accent focus:bg-bg focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:tracking-[0.14em] focus:text-accent focus:uppercase"
      >
        {t.a11y.skip}
      </a>
      <DotGridBackground />
      <Navbar />
      <main id="main" className="relative">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="label text-accent">{t.notFound.label}</p>
      <h1 className="mt-4 font-display text-4xl text-fg">{t.notFound.title}</h1>
      <p className="mt-3 max-w-sm text-sm text-fg-2">{t.notFound.description}</p>
      <a
        href="/"
        className="mt-6 border border-accent bg-accent px-5 py-3 font-mono text-[11px] tracking-[0.16em] text-accent-ink uppercase"
      >
        {t.notFound.home}
      </a>
    </section>
  )
}
