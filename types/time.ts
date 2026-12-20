import type { LocaleCode } from './locale'

type TimeUnit = (n: number, past?: boolean) => string
type TimeFormatter = (n: string) => string

interface ActivityMessages {
  justNow: string
  past: TimeFormatter
  future: TimeFormatter
  month: TimeUnit
  year: TimeUnit
  day: TimeUnit
  week: TimeUnit
  hour: TimeUnit
  minute: TimeUnit
  second: TimeUnit
  invalid: string
}

function createTimeUnit(singular: string, plural: string, pastSingular?: string, futureSingular?: string): TimeUnit {
  return (n: number, past = true) => {
    if (n === 1) {
      return past
        ? (pastSingular || `last ${singular}`)
        : (futureSingular || `next ${singular}`)
    }
    return `${n} ${plural}`
  }
}

function createSimpleTimeUnit(unit: string): TimeUnit {
  return (n: number) => `${n} ${unit}${n > 1
    ? 's'
    : ''}`
}

export const activityMessages: Record<LocaleCode, ActivityMessages> = {
  en: {
    justNow: 'just now',
    past: (n: string) => /\d/.test(n)
      ? `${n} ago`
      : n,
    future: (n: string) => /\d/.test(n)
      ? `in ${n}`
      : n,
    month: createTimeUnit('month', 'months'),
    year: createTimeUnit('year', 'years'),
    day: createTimeUnit('day', 'days', 'yesterday', 'tomorrow'),
    week: createTimeUnit('week', 'weeks'),
    hour: createSimpleTimeUnit('hour'),
    minute: createSimpleTimeUnit('minute'),
    second: createSimpleTimeUnit('second'),
    invalid: '',
  },
  es: {
    justNow: 'justo ahora',
    past: (n: string) => /\d/.test(n)
      ? `hace ${n}`
      : n,
    future: (n: string) => /\d/.test(n)
      ? `dentro de ${n}`
      : n,
    month: (n: number, past = true) => n === 1
      ? (past ? 'el mes pasado' : 'el próximo mes')
      : `${n} meses`,
    year: (n: number, past = true) => n === 1
      ? (past ? 'el año pasado' : 'el próximo año')
      : `${n} años`,
    day: (n: number, past = true) => n === 1
      ? (past ? 'ayer' : 'mañana')
      : `${n} días`,
    week: (n: number, past = true) => n === 1
      ? (past ? 'la semana pasada' : 'la próxima semana')
      : `${n} semanas`,
    hour: createSimpleTimeUnit('hora'),
    minute: createSimpleTimeUnit('minuto'),
    second: createSimpleTimeUnit('segundo'),
    invalid: '',
  },
  pt: {
    justNow: 'agora mesmo',
    past: (n: string) => /\d/.test(n)
      ? `há ${n}`
      : n,
    future: (n: string) => /\d/.test(n)
      ? `em ${n}`
      : n,
    month: (n: number, past = true) => n === 1
      ? (past ? 'no mês passado' : 'no próximo mês')
      : `${n} meses`,
    year: (n: number, past = true) => n === 1
      ? (past ? 'no ano passado' : 'no próximo ano')
      : `${n} anos`,
    day: (n: number, past = true) => n === 1
      ? (past ? 'ontem' : 'amanhã')
      : `${n} dias`,
    week: (n: number, past = true) => n === 1
      ? (past ? 'na semana passada' : 'na próxima semana')
      : `${n} semanas`,
    hour: createSimpleTimeUnit('hora'),
    minute: createSimpleTimeUnit('minuto'),
    second: createSimpleTimeUnit('segundo'),
    invalid: '',
  },
}
