import { createContext, useContext } from 'react'
import type { Language } from '../i18n/types'
import type { Dictionary } from '../i18n/dictionaries'

export const LANGUAGE_STORAGE_KEY = 'portfolio-language'

export type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  toggle: () => void
  t: Dictionary
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return context
}
