const ruDatePattern = /^(\d{2})\.(\d{2})\.(\d{2}|\d{4})$/

const normalizeYear = (yearPart: string): number => Number(yearPart.length === 2 ? `20${yearPart}` : yearPart)

const toIsoTwoDigits = (value: number): string => String(value).padStart(2, '0')

export const parseRuDateLocal = (value: string): Date | undefined => {
  const normalized = value.trim()
  const match = ruDatePattern.exec(normalized)
  if (!match) {
    return undefined
  }

  const [, dayPart, monthPart, yearPart] = match
  if (!dayPart || !monthPart || !yearPart) {
    return undefined
  }

  const day = Number(dayPart)
  const month = Number(monthPart)
  const year = normalizeYear(yearPart)
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return undefined
  }

  const parsed = new Date(year, month - 1, day)
  if (Number.isNaN(parsed.getTime())) {
    return undefined
  }

  if (parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
    return undefined
  }

  return parsed
}

export const formatRuDateLocal = (date: Date): string =>
  `${toIsoTwoDigits(date.getDate())}.${toIsoTwoDigits(date.getMonth() + 1)}.${date.getFullYear()}`

export const getTodayIsoDateLocal = (): string => {
  const today = new Date()
  return `${today.getFullYear()}-${toIsoTwoDigits(today.getMonth() + 1)}-${toIsoTwoDigits(today.getDate())}`
}
