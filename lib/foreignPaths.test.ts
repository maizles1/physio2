import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FOREIGN_SLUG_BY_HE_PATH, languageLinks } from './foreignPaths.ts'
import { EN_SERVICE_PATHS, RU_SERVICE_PATHS } from './sitemap.ts'

test('switcher slugs match the Russian and English pages in the sitemap', () => {
  const slugs = Object.values(FOREIGN_SLUG_BY_HE_PATH).sort()
  assert.deepEqual(RU_SERVICE_PATHS.map((p) => p.replace('/ru/', '')).sort(), slugs)
  assert.deepEqual(EN_SERVICE_PATHS.map((p) => p.replace('/en/', '')).sort(), slugs)
})

test('Hebrew page with translations links to the matching pages', () => {
  assert.deepEqual(languageLinks('/services/back-pain-ashdod'), {
    current: 'he',
    he: '/services/back-pain-ashdod',
    ru: '/ru/back-pain',
    en: '/en/back-pain',
  })
})

test('Hebrew page without translations links to the language home pages', () => {
  assert.deepEqual(languageLinks('/blog/some-post'), { current: 'he', he: '/blog/some-post', ru: '/ru', en: '/en' })
})

test('Russian and English pages link back to their Hebrew page', () => {
  assert.deepEqual(languageLinks('/ru/vertigo'), { current: 'ru', he: '/vertigo-ashdod', ru: '/ru/vertigo', en: '/en/vertigo' })
  assert.deepEqual(languageLinks('/en'), { current: 'en', he: '/', ru: '/ru', en: '/en' })
  assert.deepEqual(languageLinks('/en/unknown'), { current: 'en', he: '/', ru: '/ru', en: '/en' })
})
