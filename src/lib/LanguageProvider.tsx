import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dictionaries } from '../i18n/dictionaries'
import type { Language } from '../i18n/types'
import {
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  type LanguageContextValue,
} from './languageContext'

function initialLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (stored === 'en' || stored === 'fr') return stored
  } catch {
    /* storage can be unavailable in private modes */
  }
  const browser = (navigator.language || 'en').toLowerCase()
  return browser.startsWith('fr') ? 'fr' : 'en'
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  document
    .querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
    ?.setAttribute('content', content)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage)

  useEffect(() => {
    const dictionary = dictionaries[language]
    document.documentElement.lang = language
    document.title = dictionary.meta.title
    setMeta('name', 'description', dictionary.meta.description)
    setMeta('property', 'og:title', dictionary.meta.ogTitle)
    setMeta('property', 'og:description', dictionary.meta.ogDescription)
    setMeta('property', 'og:image:alt', dictionary.meta.ogAlt)
    setMeta('property', 'og:locale', language === 'fr' ? 'fr_FR' : 'en_US')
    setMeta('property', 'og:locale:alternate', language === 'fr' ? 'en_US' : 'fr_FR')
    setMeta('name', 'twitter:title', dictionary.meta.ogTitle)
    setMeta('name', 'twitter:description', dictionary.meta.ogDescription)
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      /* ignore write failures */
    }
  }, [language])

  const setLanguage = useCallback((next: Language) => setLanguageState(next), [])
  const toggle = useCallback(() => {
    setLanguageState((current) => (current === 'en' ? 'fr' : 'en'))
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, toggle, t: dictionaries[language] }),
    [language, setLanguage, toggle],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
