import type { LocaleCode } from '~~/types'
import { LOCALES } from '~~/types'

export function useLanguage() {
  const { locale, setLocale } = useI18n({ useScope: 'global' })

  async function changeLocale(newLocale: string) {
    if (!LOCALES.includes(newLocale as LocaleCode))
      return
    await setLocale(newLocale as LocaleCode)
  }

  function nextLocale() {
    const index = LOCALES.indexOf(locale.value as LocaleCode)
    return changeLocale(LOCALES[(index + 1) % LOCALES.length]!)
  }

  return {
    changeLocale,
    nextLocale,
  }
}
