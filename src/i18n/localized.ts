import type { Language, LocalizedList, LocalizedText } from './types'

export function pick(value: LocalizedText, language: Language): string {
  return value[language]
}

export function pickList(value: LocalizedList, language: Language): string[] {
  return value[language]
}
