import type { LocaleCode, Localized } from '~~/types'

/** Picks the text of the active locale from `{ en, es, pt }` data, falling back to English. */
export function useLocalized() {
  const { locale } = useI18n({ useScope: 'global' })

  return (value: string | Localized) => typeof value === 'string'
    ? value
    : value[locale.value as LocaleCode] ?? value.en
}

/** Keeps one entry per slug: the active locale's version, or English. */
export function pickByLocale<T extends { slug: string, locale: string }>(entries: T[], locale: string): T[] {
  const bySlug = new Map<string, T>()

  for (const entry of entries) {
    const current = bySlug.get(entry.slug)
    if (!current || entry.locale === locale || (entry.locale === 'en' && current.locale !== locale))
      bySlug.set(entry.slug, entry)
  }

  return Array.from(bySlug.values())
}
