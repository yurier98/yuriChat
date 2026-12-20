export const LOCALES = ['en', 'es', 'pt'] as const

export type LocaleCode = typeof LOCALES[number]

export type Localized = Record<LocaleCode, string>
