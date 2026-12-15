/**
 * hreflang alternates for a Hebrew page that has Russian and/or English versions.
 * Used by the Hebrew page and by its /ru and /en versions, so the pairs stay reciprocal.
 */
import { enAlternateFor } from '@/config/en-pages.config'
import { ruAlternateFor } from '@/config/ru-pages.config'

const SITE = 'https://physio-plus.co.il'

export function languageAlternates(hePath: string): Record<string, string> | undefined {
  const ru = ruAlternateFor(hePath)
  const en = enAlternateFor(hePath)
  if (!ru && !en) return undefined
  const he = `${SITE}${hePath}`
  return { he, ...(ru ? { ru } : {}), ...(en ? { en } : {}), 'x-default': he }
}
