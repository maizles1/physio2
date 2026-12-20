/**
 * Hebrew pages that have Russian and English versions at /ru/<slug> and /en/<slug>.
 * Small on purpose: the header (client bundle) uses it for the language switcher,
 * so it must not import the full page content. Keep in sync with
 * config/ru-pages.config.ts and config/en-pages.config.ts (lib/foreignPaths.test.ts checks it).
 */
export const FOREIGN_SLUG_BY_HE_PATH: Record<string, string> = {
  '/vertigo-ashdod': 'vertigo',
  '/services/back-pain-ashdod': 'back-pain',
  '/services/knee-pain-ashdod': 'knee-pain',
  '/services/shoulder-pain-ashdod': 'shoulder-pain',
  '/services/post-surgery-ashdod': 'post-surgery',
  '/services/home-visits-ashdod': 'home-visits',
}

export type SiteLang = 'he' | 'ru' | 'en'

/** Where each language version of the current page lives. */
export function languageLinks(pathname: string): { current: SiteLang; he: string; ru: string; en: string } {
  const path = pathname.replace(/\/+$/, '') || '/'
  const m = path.match(/^\/(ru|en)(?:\/([^/]+))?$/)
  if (m) {
    const current = m[1] as SiteLang
    const hePath = m[2] ? Object.keys(FOREIGN_SLUG_BY_HE_PATH).find((k) => FOREIGN_SLUG_BY_HE_PATH[k] === m[2]) : undefined
    const slug = hePath ? m[2] : undefined
    return { current, he: hePath ?? '/', ru: slug ? `/ru/${slug}` : '/ru', en: slug ? `/en/${slug}` : '/en' }
  }
  const slug = FOREIGN_SLUG_BY_HE_PATH[path]
  return { current: 'he', he: path, ru: slug ? `/ru/${slug}` : '/ru', en: slug ? `/en/${slug}` : '/en' }
}
