/** "2026-11-30 14:02 UTC" — stable, monospace-friendly. */
export function formatUtcStamp(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(
    date.getUTCHours(),
  )}:${pad(date.getUTCMinutes())} UTC`
}

import type { Language } from '../i18n/types'

/** "MON 30 NOV 2026" / "LUN 30 NOV 2026" for the hero panel. */
export function formatDisplayDate(date: Date, language: Language = 'en'): string {
  const days =
    language === 'fr'
      ? ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM']
      : ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const months =
    language === 'fr'
      ? ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']
      : ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  return `${days[date.getDay()]} ${String(date.getDate()).padStart(2, '0')} ${
    months[date.getMonth()]
  } ${date.getFullYear()}`
}

export function timezoneOffset(date: Date): string {
  const offset = -date.getTimezoneOffset()
  const sign = offset >= 0 ? '+' : '-'
  const hours = Math.floor(Math.abs(offset) / 60)
  const minutes = Math.abs(offset) % 60
  return `UTC${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}
